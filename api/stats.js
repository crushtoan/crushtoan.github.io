import { cors } from './_cors.js';
// Đếm lượt truy cập trang (miễn phí, không cần tài khoản): số đếm lưu ở dịch vụ Abacus (abacus.jasoncameron.dev).
// POST /api/stats  {n:1 nếu người mới, d:1 nếu lần đầu trong ngày}  → cộng 1 lượt xem (+ người mới/người trong ngày).
// GET  /api/stats?days=14 → xem số liệu: tổng lượt xem, tổng người, từng ngày (giờ Việt Nam).
const NS = 'crushtoan-thidiemcao';
const BASE = 'https://abacus.jasoncameron.dev';

function vnDay(offset = 0) {
  const d = new Date(Date.now() + 7 * 3600e3 - offset * 86400e3);
  return d.toISOString().slice(0, 10).replace(/-/g, '');
}
async function call(op, key) {
  try {
    const r = await fetch(`${BASE}/${op}/${NS}/${key}`, { signal: AbortSignal.timeout(8000) });
    if (r.status === 404) return 0;
    if (!r.ok) return null;
    const j = await r.json();
    return typeof j.value === 'number' ? j.value : null;
  } catch (e) { return null; }
}

export default async function handler(req, res) {
  if (cors(req, res)) return;
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'POST') {
    let b = req.body || {};
    if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
    const ua = String(req.headers['user-agent'] || '');
    if (/bot|crawl|spider|preview|headless/i.test(ua)) { res.status(204).end(); return; }
    const today = vnDay();
    const jobs = [call('hit', 'views'), call('hit', 'v-' + today)];
    if (b.n) jobs.push(call('hit', 'visitors'));
    if (b.d || b.n) jobs.push(call('hit', 'u-' + today));
    await Promise.all(jobs);
    res.status(204).end();
    return;
  }
  const days = Math.min(Math.max(parseInt(req.query?.days, 10) || 14, 1), 60);
  const keys = [];
  for (let i = 0; i < days; i++) keys.push(vnDay(i));
  const [views, visitors, ...per] = await Promise.all([
    call('get', 'views'), call('get', 'visitors'),
    ...keys.flatMap(k => [call('get', 'v-' + k), call('get', 'u-' + k)]),
  ]);
  const byDay = keys.map((k, i) => ({
    ngay: `${k.slice(6, 8)}/${k.slice(4, 6)}/${k.slice(0, 4)}`,
    luot_xem: per[2 * i], nguoi: per[2 * i + 1],
  }));
  res.status(200).json({
    tong_luot_xem: views, tong_nguoi_truy_cap: visitors,
    theo_ngay: byDay, mui_gio: 'Giờ Việt Nam (UTC+7)', cap_nhat: new Date().toISOString(),
  });
}
