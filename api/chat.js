import { cors } from './_cors.js';
import { loiDanKienThuc } from './_kien-thuc.js';
import { MAX_IMAGES, anhDung, coAI, hoiAI, tooMany, whoIs } from './_ai.js';
// Chatbot "Crush": nhận hội thoại từ trình duyệt, gọi Cloudflare Workers AI ở phía máy chủ.
// Khoá CLOUDFLARE_API_TOKEN chỉ nằm trong biến môi trường của Vercel, không bao giờ gửi xuống trình duyệt.
// Không dùng Gemini API: điều khoản của Gemini cấm ứng dụng mà người dưới 18 tuổi có thể dùng.

const MAX_TURNS = 30;        // số lượt tối đa trong một cuộc trò chuyện
const MAX_CHARS = 8000;      // độ dài tối đa của một lượt
const PER_MIN = 8;           // số câu hỏi tối đa mỗi phút cho một người (giữ hạn mức miễn phí)
export const config = { maxDuration: 60 }; // giây, thời gian chạy tối đa trên Vercel
const MAX_SYSTEM = 12000;    // độ dài tối đa của lời dặn hệ thống

export default async function handler(req, res) {
  if (cors(req, res)) return;
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!coAI()) return res.status(503).json({ error: 'not_configured' });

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
  const system = [typeof body.system === 'string' ? body.system.slice(0, MAX_SYSTEM) : '', loiDanKienThuc(body.hoc, msgs)].filter(Boolean).join('\n\n');
  // Ảnh học sinh chụp đề bài được gửi kèm dưới dạng data URL.
  const messages = msgs.map(m => {
    const text = m.content || 'Giải giúp tớ bài trong ảnh này.';
    return { role: m.role, content: m.image ? [{ type: 'text', text }, { type: 'image_url', image_url: { url: m.image } }] : text };
  });
  messages.unshift({ role: 'system', content: system });

  const r = await hoiAI(messages);
  if (r.error) return res.status(r.status).json({ error: r.error, detail: r.detail });
  return res.status(200).json({ text: r.text, model: r.model });
}
