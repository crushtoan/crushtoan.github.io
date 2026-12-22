import { cors } from './_cors.js';
import { loiDanKienThuc } from './_kien-thuc.js';
// Chatbot "Crush": nhận hội thoại từ trình duyệt, gọi Cloudflare Workers AI ở phía máy chủ.
// Khoá CLOUDFLARE_API_TOKEN chỉ nằm trong biến môi trường của Vercel, không bao giờ gửi xuống trình duyệt.
// Không dùng Gemini API: điều khoản của Gemini cấm ứng dụng mà người dưới 18 tuổi có thể dùng.

// Cả hai mẫu đọc được ảnh và nằm trong 10.000 "neuron" miễn phí mỗi ngày của Cloudflare.
// Gemma 4 rẻ lượt nhất nên đứng đầu; Mistral Small tốn lượt hơn, chỉ để dự phòng khi Gemma bận hoặc chậm.
const MODELS = (process.env.CLOUDFLARE_MODEL || '@cf/google/gemma-4-26b-a4b-it,@cf/mistralai/mistral-small-3.1-24b-instruct')
  .split(',').map(s => s.trim()).filter(Boolean);
const MAX_TURNS = 30;        // số lượt tối đa trong một cuộc trò chuyện
const MAX_CHARS = 8000;      // độ dài tối đa của một lượt
const PER_MIN = 8;           // số câu hỏi tối đa mỗi phút cho một người (giữ hạn mức miễn phí)
const TIMEOUT_MS = 38000;    // chờ mỗi mẫu AI tối đa 38 giây rồi thử mẫu khác (đo 22/12/2026: lời giải thường mất 12-17 giây)
const TOTAL_MS = 56000;      // tổng thời gian chờ tối đa cho một câu trả lời
const MIN_TRY_MS = 8000;     // còn ít hơn chừng này thì không thử thêm mẫu nào nữa
export const config = { maxDuration: 60 }; // giây, thời gian chạy tối đa trên Vercel
const MAX_SYSTEM = 12000;    // độ dài tối đa của lời dặn hệ thống
const MAX_IMAGES = 3;        // số ảnh tối đa gửi kèm trong một lần hỏi (trình duyệt chỉ gửi lại vài ảnh gần nhất)
const MAX_IMAGE_B64 = 1_400_000; // mỗi ảnh tối đa ~1 MB (trình duyệt đã thu nhỏ trước; Vercel nhận tối đa 4,5 MB mỗi lần gửi)
const IMG_RE = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/;

const hits = new Map();      // đếm lượt theo người dùng (chỉ trong bộ nhớ của máy chủ đang chạy)
function tooMany(id) {
  const now = Date.now();
  const arr = (hits.get(id) || []).filter(t => now - t < 60_000);
  arr.push(now); hits.set(id, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > PER_MIN;
}

async function whoIs(req) {
  // Nếu đã cấu hình Supabase thì chỉ người đã đăng nhập mới dùng được AI (tránh người lạ xài hết lượt miễn phí).
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return { id: 'ip:' + (req.headers['x-forwarded-for'] || '').split(',')[0] };
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) return null;
  try {
    const r = await fetch(url.replace(/\/$/, '') + '/auth/v1/user', { headers: { apikey: key, Authorization: auth } });
    if (!r.ok) return null;
    const u = await r.json();
    return u && u.id ? { id: u.id } : null;
  } catch { return null; }
}

export default async function handler(req, res) {
  if (cors(req, res)) return;
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  const account = (process.env.CLOUDFLARE_ACCOUNT_ID || '').trim(), token = (process.env.CLOUDFLARE_API_TOKEN || '').trim();
  if (!account || !token) return res.status(503).json({ error: 'not_configured' });

  const user = await whoIs(req);
  if (!user) return res.status(401).json({ error: 'login_required' });
  if (tooMany(user.id)) return res.status(429).json({ error: 'rate_limited' });

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = null; } }
  const msgs = body && Array.isArray(body.messages) ? body.messages : null;
  if (!msgs || !msgs.length || msgs.length > MAX_TURNS * 2 ||
      msgs.some(m => !m || typeof m.content !== 'string' || m.content.length > MAX_CHARS || !['user', 'assistant'].includes(m.role) ||
        (m.image != null && (m.role !== 'user' || typeof m.image !== 'string' || m.image.length > MAX_IMAGE_B64 || !IMG_RE.test(m.image)))) ||
      msgs.filter(m => m.image).length > MAX_IMAGES) {
    return res.status(400).json({ error: 'bad_request' });
  }
  // Thêm mức kiến thức theo khối, kì (tính theo ngày hỏi) và thẻ phương pháp hợp với câu hỏi.
  const system = [typeof body.system === 'string' ? body.system.slice(0, MAX_SYSTEM) : '', loiDanKienThuc(body.hoc, msgs)].filter(Boolean).join('\n\n');
  // Ảnh học sinh chụp đề bài được gửi kèm dưới dạng data URL.
  const messages = msgs.map(m => {
    const text = m.content || 'Giải giúp tớ bài trong ảnh này.';
    return { role: m.role, content: m.image ? [{ type: 'text', text }, { type: 'image_url', image_url: { url: m.image } }] : text };
  });
  messages.unshift({ role: 'system', content: system });

  function ask(model, ms) {
    const payload = { model, messages, max_completion_tokens: 4096, temperature: 0.4 };
    // Tắt phần "nghĩ thầm" của Gemma để trả lời nhanh và đỡ tốn lượt miễn phí; lời giải vẫn đi từng bước.
    if (model.includes('gemma-4')) payload.chat_template_kwargs = { enable_thinking: false };
    return fetch(`https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(account)}/ai/v1/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(ms),
    });
  }

  const errs = [];
  const t0 = Date.now();
  const tries = [...MODELS, MODELS[0]];   // cuối cùng thử lại mẫu đầu một lần, phòng khi nó chỉ bận trong chốc lát
  for (let i = 0; i < tries.length; i++) {
    const model = tries[i];
    if (i === tries.length - 1) await new Promise(r => setTimeout(r, 1000));
    const left = TOTAL_MS - (Date.now() - t0);
    if (left < MIN_TRY_MS) break;
    try {
      const r = await ask(model, Math.min(TIMEOUT_MS, left));
      if (!r.ok) {
        const t = (await r.text()).slice(0, 500);
        console.error('Workers AI', model, r.status, t);
        errs.push(model + ' ' + r.status);
        // Mã 3036: hết lượt miễn phí trong ngày, tính chung mọi mẫu nên không thử tiếp. (429 mã 3040 chỉ là đang bận.)
        if (r.status === 429 && /\b3036\b|daily free allocation/i.test(t)) return res.status(429).json({ error: 'quota', detail: errs });
        if (r.status === 401) break;      // khoá sai: mẫu khác cũng sẽ bị từ chối
        continue;
      }
      const data = await r.json();
      const choice = data.choices?.[0];
      const text = (choice?.message?.content || '').trim();
      if (text) return res.status(200).json({ text, model });
      errs.push(model + ' empty ' + (choice?.finish_reason || ''));
    } catch (e) { console.error('Workers AI', model, e.message); errs.push(model + ' ' + e.name); }
  }
  return res.status(502).json({ error: 'upstream', detail: errs });
}
