import { cors } from './_cors.js';
import { coChat } from './_ai.js';
import { keys } from './_push.js';
import { supabase } from './_supabase.js';
// Trả cho trình duyệt các thông tin CÔNG KHAI (không có khoá bí mật).
// Khoá "anon/publishable" của Supabase được thiết kế để công khai; dữ liệu được bảo vệ bằng RLS (xem supabase-setup.sql).
export default function handler(req, res) {
  if (cors(req, res)) return;
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    supabaseUrl: supabase.url || null,
    supabaseKey: supabase.key || null,
    chat: coChat(),
    push: keys && keys.publicKey, // khoá công khai để bật nhắc ôn bài
  });
}
