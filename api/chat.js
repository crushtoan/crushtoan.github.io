import { cors } from './_cors.js';
import { loiDanKienThuc } from './_kien-thuc.js';
import { MAU_THU, MAX_IMAGES, anhDung, chuanCongThuc, coChat, coGroq, hoiAI, tooMany, whoIs } from './_ai.js';
// Chatbot "Crush": nhận hội thoại từ trình duyệt, gọi AI miễn phí (Cloudflare, và Groq nếu có khoá) ở phía máy chủ.
// Các khoá chỉ nằm trong biến môi trường của Vercel, không bao giờ gửi xuống trình duyệt.
// Không dùng Gemini API: điều khoản của Gemini cấm ứng dụng mà người dưới 18 tuổi có thể dùng.

const MAX_TURNS = 30;        // số lượt tối đa trong một cuộc trò chuyện
const MAX_CHARS = 8000;      // độ dài tối đa của một lượt
const PER_MIN = 8;           // số câu hỏi tối đa mỗi phút cho một người (giữ hạn mức miễn phí)
export const config = { maxDuration: 150 }; // giây, thời gian chạy tối đa trên Vercel
const MAX_SYSTEM = 12000;    // độ dài tối đa của lời dặn hệ thống
const GUI_LAI = 8;           // chỉ gửi cho AI chừng này lượt gần nhất, để cuộc trò chuyện dài không tốn lượt miễn phí

// Tin nhắn cần tính toán thì cho AI suy nghĩ kĩ; cảm ơn, xin gợi ý, hỏi mẹo thì trả lời nhanh.
const RE_TINH = /\d|[=<>√∫^+]|(?<!\p{L})(?:giải(?! thích| lao| trí)|tính(?! chất)|tìm(?! hiểu)|chứng minh|cmr|bao nhiêu|khảo sát|rút gọn|xác định|so sánh|biện luận|tương tự|đáp số|kết quả|kiểm tra)(?!\p{L})/iu;
// Hỏi vặn tiếp về bài vừa giải ("sao kì vậy", "cái nào lớn hơn") cũng phải tính lại cho chắc.
const RE_VAN = /(?<!\p{L})(?:sao|vậy|thế nào|lớn hơn|nhỏ hơn|đúng|sai|phải không|nếu|còn)(?!\p{L})/iu;
const laTinh = m => Boolean(m && (m.image || RE_TINH.test(m.content)));
export const canNghi = (m, truoc = []) => laTinh(m) || Boolean(m && RE_VAN.test(m.content) && truoc.some(x => x.role === 'user' && laTinh(x)));
// Bài tính toán hỏi Qwen trước. Qwen hết lượt thì gpt-oss (ở Groq, rồi ở Cloudflare) giải nháp, rồi Gemma đọc nháp và giảng lại (gpt-oss giảng khô, Gemma tự tính hay sai).
const DAN_NHAP = 'Bạn giải Toán THPT Việt Nam, viết nháp cho một gia sư dùng. Giải thật chính xác điều học sinh hỏi ở tin nhắn cuối (học sinh đưa bài làm hoặc đáp số thì kiểm tra xem đúng hay sai, sai ở đâu; xin bài tương tự thì ra một bài kèm đáp số). Tự kiểm tra lại đáp số. Chỉ ghi các bước, phép tính và đáp số, ngắn gọn, không chào hỏi.';
const dungNhap = nhap => `LỜI GIẢI NHÁP (đáp số đã được kiểm tra; học sinh không nhìn thấy)
${nhap}
HẾT NHÁP. Dựa vào các bước và số liệu của nháp, giữ đúng đáp số, nhưng viết lại hoàn toàn bằng giọng của cậu: đi từng bước, nói rõ vì sao làm bước đó, bỏ phần rườm rà. KHÔNG kết luận điều gì trái với nháp. Nháp có bài tương tự kèm đáp số thì chỉ đưa đề. Không nhắc tới bản nháp.`;

export function ganDay(msgs) {
  let ds = msgs.slice(-GUI_LAI);
  while (ds.length > 1 && ds[0].role !== 'user') ds = ds.slice(1);
  return ds;
}

export default async function handler(req, res) {
  if (cors(req, res)) return;
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!coChat()) return res.status(503).json({ error: 'not_configured' });

  const user = await whoIs(req);
  if (tooMany(user.id, PER_MIN)) return res.status(429).json({ error: 'rate_limited' });

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = null; } }
  const msgs = body && Array.isArray(body.messages) ? body.messages : null;
  if (!msgs || !msgs.length || msgs.length > MAX_TURNS * 2 ||
      msgs.some(m => !m || typeof m.content !== 'string' || m.content.length > MAX_CHARS || !['user', 'assistant'].includes(m.role) ||
        (m.image != null && (m.role !== 'user' || !anhDung(m.image)))) ||
      msgs.filter(m => m.image).length > MAX_IMAGES) {
    return res.status(400).json({ error: 'bad_request' });
  }
  // Thêm mức kiến thức theo khối, kì (tính theo ngày hỏi) và thẻ phương pháp hợp với câu hỏi.
  // Viết lại câu tả hình 3D (dung-hinh) và tư vấn tuyển sinh thì lời dặn của trang đã đủ số liệu: không thêm kiến thức Toán, không nháp lời giải.
  const tuVan = (body.viec === 'tuyen-sinh' || body.viec === 'dung-hinh'), kienThuc = tuVan ? '' : loiDanKienThuc(body.hoc, msgs);
  let system = [typeof body.system === 'string' ? body.system.slice(0, MAX_SYSTEM) : '', kienThuc].filter(Boolean).join('\n\n');
  // Ảnh học sinh chụp đề bài được gửi kèm dưới dạng data URL.
  const messages = ganDay(msgs).map(m => {
    const text = m.content || 'Giải giúp tớ bài trong ảnh này.';
    return { role: m.role, content: m.image ? [{ type: 'text', text }, { type: 'image_url', image_url: { url: m.image } }] : text };
  });
  const chung = { chat: true, han: Date.now() + 140000, tatGroq: body.thu === 'khong-groq' };
  const opt = { ...chung, nghi: !tuVan && canNghi(msgs[msgs.length - 1], ganDay(msgs).slice(0, -1)) }, detail = [];
  // Thử một mẫu AI mới trên máy chủ thật: trả lời bằng đúng mẫu đó, kèm thời gian và số token.
  if (typeof body.thu === 'string' && Object.hasOwn(MAU_THU, body.thu)) {
    const t0 = Date.now();
    const t = await hoiAI([{ role: 'system', content: system }, ...messages], { chat: true, nghi: true, thu: body.thu, oidc: req.headers['x-vercel-oidc-token'] });
    return res.status(t.error ? t.status : 200).json({ text: t.text && chuanCongThuc(t.text), error: t.error, model: t.model, detail: t.detail, usage: t.usage, ms: Date.now() - t0 });
  }
  // Bài có ảnh thì hoiAI tự hỏi Qwen trước. Không xin được nháp thì để Gemma tự suy nghĩ.
  if (opt.nghi && coGroq() && !messages.some(m => typeof m.content !== 'string')) {
    const q = await hoiAI([{ role: 'system', content: system }, ...messages], { ...chung, qwen: true });
    if (q.text) return res.status(200).json({ text: chuanCongThuc(q.text), model: q.model, detail: q.detail });
    detail.push(...(q.detail || []));
    // Đang xem lại một câu trong đề thì nháp cần cả đề và đáp án nằm trong lời dặn của trang.
    const n = await hoiAI([{ role: 'system', content: DAN_NHAP + '\n\n' + (body.hoc?.de ? system : kienThuc) }, ...messages], { ...chung, nhap: true, temperature: 0.2 });
    detail.push(...(n.detail || []));
    if (n.text) { system += '\n\n' + dungNhap(chuanCongThuc(n.text)); opt.nghi = false; opt.temperature = 0.2; detail.push('nháp ' + n.model); }
    else opt.boGroq = true;
  }
  messages.unshift({ role: 'system', content: system });

  const r = await hoiAI(messages, opt);
  if (r.error) return res.status(r.status).json({ error: r.error, detail: r.detail });
  // detail: các mẫu AI đã thử mà không được (chỉ có tên mẫu và mã lỗi), để biết vì sao chậm.
  return res.status(200).json({ text: chuanCongThuc(r.text), model: r.model, detail: [...detail, ...(r.detail || [])] });
}
