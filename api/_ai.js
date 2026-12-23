import { supabase } from './_supabase.js';
// Phần dùng chung của Crush (api/chat.js) và chấm bài tự luận (api/cham.js): gọi Cloudflare Workers AI, nhận ra người dùng, chặn gửi quá nhanh.

// Cả hai mẫu đọc được ảnh và nằm trong 10.000 "neuron" miễn phí mỗi ngày của Cloudflare.
// Gemma 4 rẻ lượt nhất nên đứng đầu; Mistral Small tốn lượt hơn, chỉ để dự phòng khi Gemma bận hoặc chậm.
const MODELS = (process.env.CLOUDFLARE_MODEL || '@cf/google/gemma-4-26b-a4b-it,@cf/mistralai/mistral-small-3.1-24b-instruct')
  .split(',').map(s => s.trim()).filter(Boolean);
const TIMEOUT_MS = 38000;    // chờ mỗi mẫu AI tối đa 38 giây rồi thử mẫu khác (đo 22/12/2026: lời giải thường mất 12-17 giây)
const TOTAL_MS = 56000;      // tổng thời gian chờ tối đa cho một câu trả lời
const MIN_TRY_MS = 8000;     // còn ít hơn chừng này thì không thử thêm mẫu nào nữa
export const MAX_IMAGES = 3; // số ảnh tối đa gửi kèm trong một lần hỏi (trình duyệt chỉ gửi lại vài ảnh gần nhất)
const MAX_IMAGE_B64 = 1_400_000; // mỗi ảnh tối đa ~1 MB (trình duyệt đã thu nhỏ trước; Vercel nhận tối đa 4,5 MB mỗi lần gửi)
const IMG_RE = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/;
export const anhDung = s => typeof s === 'string' && s.length <= MAX_IMAGE_B64 && IMG_RE.test(s);

const account = () => (process.env.CLOUDFLARE_ACCOUNT_ID || '').trim(), token = () => (process.env.CLOUDFLARE_API_TOKEN || '').trim();
export const coAI = () => Boolean(account() && token());

const hits = new Map();      // đếm lượt theo người dùng (chỉ trong bộ nhớ của máy chủ đang chạy)
export function tooMany(id, perMin) {
  const now = Date.now();
  const arr = (hits.get(id) || []).filter(t => now - t < 60_000);
  arr.push(now); hits.set(id, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > perMin;
}

export async function whoIs(req) {
  // Đã đăng nhập thì đếm lượt theo tài khoản (cả lớp chung wifi không giành lượt của nhau); khách thì đếm theo địa chỉ mạng.
  const guest = { id: 'ip:' + (req.headers['x-forwarded-for'] || '').split(',')[0] };
  const auth = req.headers.authorization || '';
  if (!supabase.url || !supabase.key || !auth.startsWith('Bearer ')) return guest;
  try {
    const r = await fetch(supabase.url + '/auth/v1/user', { headers: { apikey: supabase.key, Authorization: auth }, signal: AbortSignal.timeout(4000) });
    const u = r.ok ? await r.json() : null;
    return u && u.id ? { id: u.id } : guest;
  } catch { return guest; }
}

function ask(model, messages, opt, ms) {
  const payload = { model, messages, max_completion_tokens: 4096, temperature: opt.temperature ?? 0.4 };
  // Tắt phần "nghĩ thầm" của Gemma để trả lời nhanh và đỡ tốn lượt miễn phí; lời giải vẫn đi từng bước.
  if (model.includes('gemma-4')) payload.chat_template_kwargs = { enable_thinking: false };
  return fetch(`https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(account())}/ai/v1/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(ms),
  });
}

// Trả về { text, model } khi được, { status, error, detail } khi không. opt.doc: hàm đọc câu trả lời, trả null nếu câu trả lời không dùng được (sẽ thử mẫu khác).
export async function hoiAI(messages, opt = {}) {
  const errs = [];
  let khongDung = 0;         // số câu trả lời không đúng khuôn; hai lần thì dừng để đỡ tốn lượt
  const t0 = Date.now();
  const tries = [...MODELS, MODELS[0]];   // cuối cùng thử lại mẫu đầu một lần, phòng khi nó chỉ bận trong chốc lát
  for (let i = 0; i < tries.length; i++) {
    const model = tries[i];
    if (i === tries.length - 1) await new Promise(r => setTimeout(r, 1000));
    const left = TOTAL_MS - (Date.now() - t0);
    if (left < MIN_TRY_MS) break;
    try {
      const r = await ask(model, messages, opt, Math.min(TIMEOUT_MS, left));
      if (!r.ok) {
        const t = (await r.text()).slice(0, 500);
        console.error('Workers AI', model, r.status, t);
        errs.push(model + ' ' + r.status);
        // Mã 3036: hết lượt miễn phí trong ngày, tính chung mọi mẫu nên không thử tiếp. (429 mã 3040 chỉ là đang bận.)
        if (r.status === 429 && /\b3036\b|daily free allocation/i.test(t)) return { status: 429, error: 'quota', detail: errs };
        if (r.status === 401) break;      // khoá sai: mẫu khác cũng sẽ bị từ chối
        continue;
      }
      const data = await r.json();
      const choice = data.choices?.[0];
      const text = (choice?.message?.content || '').trim();
      const doc = text && (opt.doc ? opt.doc(text) : true);
      if (doc) return { text, model, doc };
      if (text && ++khongDung === 2) return { status: 422, error: 'unreadable', detail: errs };
      errs.push(model + (text ? ' unreadable ' : ' empty ') + (choice?.finish_reason || ''));
    } catch (e) { console.error('Workers AI', model, e.message); errs.push(model + ' ' + e.name); }
  }
  return { status: 502, error: 'upstream', detail: errs };
}
