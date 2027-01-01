// Cho phép trang ở crushtoan.web.app và GitHub Pages (crushtoan.github.io) gọi máy chủ trên Vercel.
// Thêm địa chỉ khác bằng biến môi trường ALLOWED_ORIGINS (cách nhau bởi dấu phẩy).
const ALLOWED = ['https://crushtoan.web.app', 'https://crushtoan.github.io', ...(process.env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean)];
// Trang web lạ gọi sang thì bị từ chối ngay, để không tốn lượt AI miễn phí. Không có Origin (máy chủ, công cụ thử) thì vẫn qua.
export function cors(req, res) {
  const o = req.headers.origin;
  if (o && !ALLOWED.includes(o) && o !== 'https://' + req.headers.host && o !== 'http://' + req.headers.host) { res.status(403).json({ error: 'origin' }); return true; }
  if (o && ALLOWED.includes(o)) {
    res.setHeader('Access-Control-Allow-Origin', o);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Access-Control-Max-Age', '86400');
  }
  if (req.method === 'OPTIONS') { res.status(204).end(); return true; }
  return false;
}
