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

// Nguồn miễn phí thứ hai (không bắt buộc): Groq, bật khi có biến GROQ_API_KEY. Mỗi mẫu có hạn mức ngày riêng nên dùng lần lượt.
// Chỉ dùng cho chat, không dùng để chấm bài. Groq không huấn luyện bằng nội dung hỏi.
const GROQ_CHU = ['openai/gpt-oss-120b', 'qwen/qwen3.8-27b', 'openai/gpt-oss-20b'];
const GROQ_NHAP = ['openai/gpt-oss-120b', 'openai/gpt-oss-20b'];   // tính giỏi nhưng giảng khô: chỉ cho giải nháp
const CF_NHAP = '@cf/openai/gpt-oss-120b';     // cùng mẫu gpt-oss nhưng chạy ở Cloudflare: chậm hơn (18-36 giây), dùng khi Groq hết lượt
const GROQ_ANH = ['qwen/qwen3.8-27b'];   // đọc được ảnh, vừa tính giỏi vừa giảng tự nhiên
const GROQ_TOKEN_PHUT = 7500;            // gói miễn phí cho 8.000 token mỗi phút, tính cả câu hỏi lẫn phần trả lời
const CHO_IT_NHAT = 1500;                // phần trả lời ngắn hơn chừng này token thì dễ bị cắt giữa chừng
const GROQ_MS = 30000;
const groqKey = () => (process.env.GROQ_API_KEY || '').trim();
export const coGroq = () => Boolean(groqKey());
export const coChat = () => coAI() || Boolean(groqKey());

const NGHI_MS = 75000;       // chờ Gemma suy nghĩ tối đa chừng này, quá thì hỏi lại ở chế độ trả lời nhanh
const TOTAL_NGHI_MS = 135000;

const coAnh = messages => messages.some(m => Array.isArray(m.content) && m.content.some(p => p.type === 'image_url'));
// Ước lượng số token của câu hỏi: khoảng 2,5 kí tự tiếng Việt một token, mỗi ảnh 2.048 token.
const uocToken = messages => messages.reduce((n, m) => n + (typeof m.content === 'string' ? m.content.length / 2.5
  : m.content.reduce((k, p) => k + (p.type === 'text' ? p.text.length / 2.5 : 2048), 0)), 0);

function askCF(b, messages, opt, ms) {
  const payload = { model: b.model, messages, max_completion_tokens: b.nghi ? 8192 : 4096, temperature: opt.temperature ?? 0.4 };
  // Gemma "nghĩ thầm" thì giải đúng hơn nhưng chậm và tốn lượt hơn, nên chỉ bật khi thật sự phải tính toán.
  if (b.model.includes('gemma-4')) payload.chat_template_kwargs = { enable_thinking: Boolean(b.nghi) };
  return fetch(`https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(account())}/ai/v1/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(ms),
  });
}

// Các mẫu của Groq hay quên cách xưng hô và kiểu viết công thức của web nên nhắc lại ở cuối lời dặn.
const NHAC_GROQ = '\n\nNHẮC LẠI: xưng "tớ", gọi học sinh là "cậu", mở đầu bằng một câu thân thiện, giọng bạn bè. Công thức nào cũng đặt trong $...$ trên một dòng, KHÔNG dùng \\( \\), \\[ \\], $$, tiêu đề #, bảng, đường kẻ ---. Viết gọn, chỉ giữ các bước cần thiết.';
function askGroq(b, messages, opt, ms) {
  if (!opt.nhap) messages = messages.map(m => m.role === 'system' ? { ...m, content: m.content + NHAC_GROQ } : m);
  const payload = { model: b.model, messages, max_completion_tokens: b.cho, temperature: opt.temperature ?? 0.4, reasoning_effort: 'medium' };
  if (b.model.startsWith('openai/')) payload.include_reasoning = false; else payload.reasoning_format = 'hidden';
  return fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + groqKey() },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(ms),
  });
}

// Các mẫu đang được thử nghiệm (xem mục "Thử mẫu AI mới" trong HUONG-DAN.md): chỉ chạy khi câu hỏi gửi kèm đúng tên, học sinh không gặp.
// cong: gọi qua Vercel AI Gateway, dùng tiền tặng miễn phí hằng tháng, xác nhận bằng mã OIDC mà Vercel tự gửi kèm mỗi lần chạy.
export const MAU_THU = {
  'cf-gemma': { model: '@cf/google/gemma-4-26b-a4b-it', ms: 100000, nghi: true },
  'cf-oss': { model: CF_NHAP, ms: 60000, nghi: true },
  'cong-qwen4': { cong: true, model: 'alibaba/qwen4-35b-a3b', ms: 100000, nghi: true },
  'cong-deepseek': { cong: true, model: 'deepseek/deepseek-v4.1-flash', ms: 100000, nghi: true },
};
function askCong(b, messages, opt, ms) {
  return fetch('https://ai-gateway.vercel.sh/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (opt.oidc || '') },
    body: JSON.stringify({ model: b.model, messages, max_tokens: 8192, temperature: opt.temperature ?? 0.4, providerOptions: { gateway: { disallowPromptTraining: true } } }),
    signal: AbortSignal.timeout(ms),
  });
}

// Thứ tự thử các mẫu AI.
function cacBuoc(messages, opt) {
  if (opt.thu) return [{ ...MAU_THU[opt.thu] }];
  const cf = coAI() ? [...MODELS, MODELS[0]].map((model, i, ds) => ({ model, ms: TIMEOUT_MS, doi: i === ds.length - 1 })) : [];
  if (!opt.chat) return cf;
  let groq = [];
  if (groqKey() && !opt.tatGroq) {
    const cho = Math.min(4500, Math.floor(GROQ_TOKEN_PHUT - uocToken(messages)));
    if (cho >= CHO_IT_NHAT) groq = (opt.nhap ? GROQ_NHAP : opt.qwen || coAnh(messages) ? GROQ_ANH : GROQ_CHU).map(model => ({ groq: true, model, ms: GROQ_MS, cho }));
  }
  if (opt.nhap && coAI()) return [...groq, { model: CF_NHAP, ms: 45000, nghi: true }];
  if (opt.nhap || opt.qwen) return groq;    // chỉ hỏi Groq, không được thì để api/chat.js chọn cách khác
  if (!opt.nghi) return [...cf, ...groq];   // trò chuyện, gợi ý: Gemma trả lời nhanh là đủ, để dành Groq cho bài toán
  const nghi = cf.length && MODELS[0].includes('gemma-4') ? [{ model: MODELS[0], ms: NGHI_MS, nghi: true }] : [];
  return [...(opt.boGroq ? [] : groq), ...nghi, ...cf];
}

// Bỏ phần nghĩ thầm nếu nó lọt vào câu trả lời.
export const boNghi = s => s.replace(/<think>[\s\S]*?<\/think>/g, '').replace(/<\|channel>[\s\S]*?<channel\|>/g, '').trim();
// Đưa công thức về $...$ trên một dòng, vì trang web chỉ nhận kiểu đó. Bỏ dấu > đầu dòng và đường kẻ ---.
// Bảng thì đổi thành gạch đầu dòng, vì khung chat không vẽ được bảng.
function boBang(s) {
  const o = d => (d.trim().replace(/^\||\|$/g, '').match(/(?:\$[^$]*\$|[^|$])+/g) || []).map(x => x.trim());
  return s.replace(/^[ \t]*\|.*\|[ \t]*\n[ \t]*\|[ \t:|-]+\|[ \t]*\n(?:[ \t]*\|.*\|[ \t]*(?:\n|$))+/gm, bang => {
    const [dau, , ...hang] = bang.trim().split('\n'), ten = o(dau);
    return hang.map(h => '- ' + o(h).map((c, k) => (ten[k] ? ten[k] + ': ' : '') + c).join('; ')).join('\n') + '\n';
  });
}
export function chuanCongThuc(s) {
  const gon = (ct, lon) => { const t = ct.replace(/\s+/g, ' ').trim(); return t && '$' + (lon ? '\\displaystyle ' : '') + t + '$'; };
  return boBang(s
    .replace(/(?<!\\)\\\[([\s\S]*?)(?<!\\)\\\]/g, (_, c) => gon(c, true))
    .replace(/\$\$([\s\S]*?)\$\$/g, (_, c) => gon(c, true))
    .replace(/(?<!\\)\\\(([\s\S]*?)(?<!\\)\\\)/g, (_, c) => gon(c)))
    .replace(/^[ \t]*(?:-{3,}|\*{3,}|_{3,})[ \t]*$/gm, '').replace(/^[ \t]*>[ \t]?/gm, '')
    .replace(/\n[ \t]*\n(?:[ \t]*\n)+/g, '\n\n').trim();
}
const nghiDoDang = s => /<think>|<\|channel>/.test(s);

// Trả về { text, model } khi được, { status, error, detail } khi không.
// opt.chat: câu hỏi của Crush, được dùng cả Groq; opt.nghi: bài cần tính toán, cho AI suy nghĩ kĩ trước.
// opt.han: phải trả lời trước lúc này; opt.tatGroq: thử xem Crush ra sao khi Groq hết lượt.
// opt.doc: hàm đọc câu trả lời, trả null nếu câu trả lời không dùng được (sẽ thử mẫu khác).
export async function hoiAI(messages, opt = {}) {
  const errs = [];
  let khongDung = 0;         // số câu trả lời không đúng khuôn; hai lần thì dừng để đỡ tốn lượt
  let hetCF = false, saiCF = false, saiGroq = false, groqBan = false;
  const t0 = Date.now(), tong = Math.min(opt.nghi ? TOTAL_NGHI_MS : TOTAL_MS, (opt.han || Infinity) - t0);
  const buoc = cacBuoc(messages, opt);
  for (const b of buoc) {
    if (b.groq ? saiGroq : hetCF || saiCF) continue;
    if (b.doi) await new Promise(r => setTimeout(r, 1000));   // thử lại mẫu đầu một lần, phòng khi nó chỉ bận trong chốc lát
    const left = tong - (Date.now() - t0);
    if (left < MIN_TRY_MS) break;
    const ten = b.model + (b.nghi ? ' (nghĩ)' : '');
    try {
      const r = await (b.cong ? askCong : b.groq ? askGroq : askCF)(b, messages, opt, Math.min(b.ms, left));
      if (!r.ok) {
        const t = (await r.text()).slice(0, 500);
        console.error('AI', ten, r.status, t);
        const ma = /"code"\s*:\s*"?([\w-]{1,40})/.exec(t) || /"type"\s*:\s*"([\w-]{1,40})/.exec(t);
        errs.push(ten + ' ' + r.status + (ma ? ' ' + ma[1] : ''));
        if (b.groq) {
          // Groq tính cả phần trả lời xin trước vào hạn mức phút. Xin quá phần còn lại thì xin ít đi rồi hỏi lại ngay (lần bị từ chối không tốn lượt).
          const so = /Limit (\d+)(?:, Used (\d+))?, Requested (\d+)/i.exec(t);
          if (so) errs[errs.length - 1] += ` ${so[1]}/${so[2] || 0}/${so[3]}`;
          const bot = so && /per minute|\bTPM\b/i.test(t) ? b.cho + Number(so[1]) - Number(so[2] || 0) - Number(so[3]) - 50 : 0;
          if (bot >= CHO_IT_NHAT && !b.lai) { buoc.splice(buoc.indexOf(b) + 1, 0, { ...b, cho: bot, lai: true }); continue; }
          if (r.status === 401) saiGroq = true;
          if (r.status === 429 && !/per day|\b(?:TPD|RPD)\b/i.test(t)) groqBan = true;   // chỉ quá nhanh trong phút này, chưa hết lượt ngày
          continue;
        }
        // Mã 3036: hết lượt miễn phí trong ngày của Cloudflare, tính chung mọi mẫu của họ. (429 mã 3040 chỉ là đang bận.)
        if (r.status === 429 && /\b3036\b|daily free allocation/i.test(t)) hetCF = true;
        if (r.status === 401) saiCF = true;   // khoá sai: mẫu khác cũng sẽ bị từ chối
        continue;
      }
      const data = await r.json();
      const choice = data.choices?.[0], suyNghi = b.nghi || b.groq;
      const text = boNghi(choice?.message?.content || '');
      // Suy nghĩ quá dài nên lời giải bị cắt giữa chừng: bỏ, hỏi mẫu khác.
      if (suyNghi && text && (choice?.finish_reason === 'length' || nghiDoDang(text))) { errs.push(ten + ' cut'); continue; }
      const doc = text && (opt.doc ? opt.doc(text) : true);
      if (doc) return { text, model: b.model, doc, detail: errs, usage: data.usage };
      if (text && ++khongDung === 2) return { status: 422, error: 'unreadable', detail: errs };
      errs.push(ten + (text ? ' unreadable ' : ' empty ') + (choice?.finish_reason || ''));
    } catch (e) { console.error('AI', ten, e.message); errs.push(ten + ' ' + e.name); }
  }
  if (hetCF) return groqBan ? { status: 429, error: 'rate_limited', detail: errs } : { status: 429, error: 'quota', detail: errs };
  return { status: 502, error: 'upstream', detail: errs };
}
