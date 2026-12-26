import { cors } from './_cors.js';
import { tooMany } from './_ai.js';
import { supabase } from './_supabase.js';
// Học sinh báo lỗi đề: lưu vào kho (hàm gui_bao_loi trong supabase-setup.sql) và gửi thư cho thầy qua Resend. Không cần đăng nhập.
// Địa chỉ thư của thầy CHỈ nằm trong biến MAIL_BAO_LOI trên Vercel: không ghi vào mã, không trả về trình duyệt, không ghi ra nhật kí.
// Thư không ghi tên học sinh; thầy xem tên trên web.

const PER_MIN = 20;       // tính theo mạng, cả lớp có thể chung một wifi
const THU_MOI_NGAY = 80;  // Resend miễn phí 100 thư mỗi ngày; quá mức này thì chỉ lưu vào kho
const WEB = 'https://crushtoan.web.app';
export const LOAI = { dapan: 'Đáp án sai', de: 'Đề gõ sai', loigiai: 'Lời giải sai', hinh: 'Hình vẽ sai', khac: 'Lỗi khác' };

const chu = (s, n) => (typeof s === 'string' ? s.trim().slice(0, n) : '');
export function docBao(b) {
  if (!b || typeof b !== 'object' || !Object.hasOwn(LOAI, b.loai)) return null;
  if (!/^[a-z0-9-]{1,40}$/.test(b.de) || !/^((tl)?[1-9][0-9]?)?$/.test(b.cau ?? '')) return null;
  return { de: b.de, cau: b.cau || '', loai: b.loai, noi_dung: chu(b.noi_dung, 1000), boi_canh: chu(b.boi_canh, 300) };
}
const tenCau = c => (!c ? 'cả đề' : c.startsWith('tl') ? `câu ${c.slice(2)} tự luận` : `câu ${c}`);

// Trả về: số lần báo trong ngày nếu đã lưu, 'nhieu' nếu quá hạn mức, null nếu kho hỏng hoặc chưa chạy đoạn SQL mới.
async function luu(ma, bao, auth) {
  if (!supabase.url || !supabase.key) return null;
  const goi = a => fetch(supabase.url + '/rest/v1/rpc/gui_bao_loi', {
    method: 'POST', headers: { apikey: supabase.key, 'Content-Type': 'application/json', ...(a ? { Authorization: a } : {}) },
    body: JSON.stringify({ ma, b: bao }), signal: AbortSignal.timeout(8000),
  });
  try {
    let r = await goi(auth);
    if (r.status === 401 && auth) r = await goi('');   // phiên đăng nhập hết hạn thì gửi như khách
    const j = await r.json().catch(() => null);
    if (r.ok) return Number(j) || 1;
    console.error('bao-loi kho', r.status, j && j.code);
    return j && j.message === 'qua_nhieu' ? 'nhieu' : null;
  } catch (e) { console.error('bao-loi kho', e.name); return null; }
}

async function guiThu(bao, tenDe) {
  const key = (process.env.RESEND_API_KEY || '').trim(), toi = (process.env.MAIL_BAO_LOI || '').trim();
  if (!key || !toi) return false;
  const text = [
    `Đề: ${tenDe} (${bao.de})`, `Chỗ sai: ${tenCau(bao.cau)}`, `Loại lỗi: ${LOAI[bao.loai]}`,
    ...(bao.boi_canh ? [bao.boi_canh] : []), '', 'Học sinh ghi:', bao.noi_dung || '(không ghi gì thêm)', '',
    `Xem câu này và đánh dấu đã xử lí: ${WEB}/?muc=bao-loi`,
  ].join('\n');
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: 'Thi Điểm Cao <onboarding@resend.dev>', to: [toi], subject: `Báo lỗi đề: ${tenDe}, ${tenCau(bao.cau)}`, text }),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) console.error('bao-loi thư', r.status);   // không ghi nội dung lỗi vì trong đó có địa chỉ thư
    return r.ok;
  } catch (e) { console.error('bao-loi thư', e.name); return false; }
}

export default async function handler(req, res) {
  if (cors(req, res)) return;
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = null; } }
  const bao = docBao(b);
  if (!bao) return res.status(400).json({ error: 'bad_request' });
  if (tooMany('bao:' + (req.headers['x-forwarded-for'] || '').split(',')[0], PER_MIN)) return res.status(429).json({ error: 'rate_limited' });
  const auth = /^Bearer [\w.-]+$/.test(req.headers.authorization || '') ? req.headers.authorization : '';
  const ma = /^[0-9a-f]{32}$/.test(b.may) ? b.may : crypto.randomUUID();
  const so = await luu(ma, bao, auth);
  if (so === 'nhieu') return res.status(429).json({ error: 'rate_limited' });
  const thu = (so === null || so <= THU_MOI_NGAY) && await guiThu(bao, chu(b.ten, 120).replace(/\s+/g, ' ') || bao.de);
  if (so === null && !thu) return res.status(503).json({ error: 'not_saved' });
  return res.status(200).json({ ok: true });
}
