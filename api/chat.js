import { cors } from './_cors.js';
// Chatbot "Crush": nhận hội thoại từ trình duyệt, gọi Google Gemini ở phía máy chủ.
// Khoá GEMINI_API_KEY chỉ nằm trong biến môi trường của Vercel, không bao giờ gửi xuống trình duyệt.

// Thử lần lượt (đo ngày 16/12/2026 trên gói miễn phí): Gemini 3 Flash nhanh và giỏi Toán nhất; các mẫu khác để dự phòng khi bận (503) hoặc hết lượt (429).
const MODELS = (process.env.GEMINI_MODEL || 'gemini-3-flash-preview,gemini-3.8-flash,gemini-3.1-flash-lite,gemini-flash-lite-latest')
  .split(',').map(s => s.trim()).filter(Boolean);
const MAX_TURNS = 30;        // số lượt tối đa trong một cuộc trò chuyện
const MAX_CHARS = 8000;      // độ dài tối đa của một lượt
const PER_MIN = 8;           // số câu hỏi tối đa mỗi phút cho một người (giữ hạn mức miễn phí)
const TIMEOUT_MS = 20000;    // chờ mỗi mẫu AI tối đa 20 giây rồi thử mẫu khác
const TOTAL_MS = 50000;      // tổng thời gian chờ tối đa cho một câu trả lời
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
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(503).json({ error: 'not_configured' });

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
  const system = body && typeof body.system === 'string' ? body.system.slice(0, MAX_SYSTEM) : '';
  // Ảnh học sinh chụp đề bài được gửi kèm cho Gemini dưới dạng inlineData (Gemini đọc được ảnh).
  const contents = msgs.map(m => {
    const parts = [];
    if (m.image) { const [, mimeType, data] = m.image.match(IMG_RE); parts.push({ inlineData: { mimeType, data } }); }
    parts.push({ text: m.content || 'Giải giúp tớ bài trong ảnh này.' });
    return { role: m.role === 'assistant' ? 'model' : 'user', parts };
  });

  async function ask(model, thinking) {
    const gen = { maxOutputTokens: 4096, temperature: 0.4 };
    if (thinking === 'level') gen.thinkingConfig = { thinkingLevel: 'low' };      // Gemini 3 trở lên
    if (thinking === 'budget') gen.thinkingConfig = { thinkingBudget: 1024 };     // Gemini 2.5
    const payload = { contents, generationConfig: gen };
    if (system) payload.systemInstruction = { parts: [{ text: system }] };
    return fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  }

  let quota = false; const errs = [];
  const t0 = Date.now();
  const tries = [...MODELS, MODELS[0]];   // thử lại mẫu đầu một lần vì Gemini hay báo bận (503) trong chốc lát
  for (let i = 0; i < tries.length; i++) {
    const model = tries[i];
    if (Date.now() - t0 > TOTAL_MS - TIMEOUT_MS) break;
    if (i === tries.length - 1) await new Promise(r => setTimeout(r, 1000));
    try {
      let r = await ask(model, 'level');
      if (r.status === 400) r = await ask(model, 'budget');   // mẫu không hiểu kiểu cấu hình suy nghĩ này
      if (r.status === 400) r = await ask(model, null);
      if (r.status === 429) { quota = true; errs.push(model + ' 429'); continue; }
      if (!r.ok) { const t = (await r.text()).slice(0, 300); console.error('Gemini', model, r.status, t); errs.push(model + ' ' + r.status); continue; }
      const data = await r.json();
      const text = (data.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('').trim();
      if (text) return res.status(200).json({ text, model });
      errs.push(model + ' empty ' + (data.candidates?.[0]?.finishReason || ''));
    } catch (e) { console.error('Gemini', model, e.message); errs.push(model + ' ' + e.name); }
  }
  return res.status(quota ? 429 : 502).json({ error: quota ? 'quota' : 'upstream', detail: errs });
}
