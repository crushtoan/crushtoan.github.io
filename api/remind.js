import { Schedules, SchedulesApiError } from '@vercel/schedules';
import { cors } from './_cors.js';
import { TOPIC, NAMESPACE, keys, nameOf, vnDate, cleanSub, push } from './_push.js';
// Bật, đổi giờ, tắt nhắc ôn bài. Mỗi máy là một lịch hẹn hằng ngày trên Vercel Schedules, nên không cần cơ sở dữ liệu.
// POST {sub, time:"19:30", done}  → bật hoặc đổi giờ; done = hôm nay đã làm đề rồi, khỏi nhắc nữa.
// POST {off: endpoint}            → tắt.
// GET                             → số máy đang bật nhắc.

// Gói Hobby cho 5.000 lần chạy lịch mỗi tháng cho cả tài khoản; vượt là Vercel ngừng MỌI lịch tới tháng sau.
// 150 máy x 31 ngày = 4.650 lần, vẫn nằm trong hạn mức.
const MAX_DEVICES = 150;
const PER_MIN = 10;

const hits = new Map();
function tooMany(id) {
  const now = Date.now();
  const arr = (hits.get(id) || []).filter(t => now - t < 60_000);
  arr.push(now); hits.set(id, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > PER_MIN;
}
const is = (e, code) => e instanceof SchedulesApiError && e.code === code;

async function countDevices() {
  let n = 0, cursor;
  do {
    const page = await Schedules.list({ namespace: NAMESPACE, limit: 100, cursor });
    n += page.data.length;
    cursor = page.cursor ?? undefined;
  } while (cursor);
  return n;
}

export default async function handler(req, res) {
  if (cors(req, res)) return;
  res.setHeader('Cache-Control', 'no-store');
  if (!keys) return res.status(503).json({ error: 'not_configured' });
  if (tooMany((req.headers['x-forwarded-for'] || '').split(',')[0])) return res.status(429).json({ error: 'rate_limited' });
  try {
    if (req.method === 'GET') return res.status(200).json({ so_may_bat_nhac: await countDevices(), toi_da: MAX_DEVICES });
    if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
    let b = req.body;
    if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = null; } }
    b = b || {};

    if (typeof b.off === 'string') {
      try { await Schedules.delete({ namespace: NAMESPACE, name: nameOf(b.off) }); }
      catch (e) { if (!is(e, 'not_found')) throw e; }
      return res.status(200).json({ ok: true });
    }

    const sub = cleanSub(b.sub);
    const t = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(b.time);
    if (!sub || !t) return res.status(400).json({ error: 'bad_request' });
    const plan = {
      namespace: NAMESPACE, name: nameOf(sub.endpoint),
      expression: { type: 'cron', cron: `${+t[2]} ${+t[1]} * * *` },
      timezone: 'Asia/Ho_Chi_Minh',
      payload: { sub, key: keys.publicKey, done: b.done ? vnDate(Date.now()) : null },
    };
    try {
      await Schedules.update(plan);
      return res.status(200).json({ ok: true });
    } catch (e) { if (!is(e, 'not_found')) throw e; }

    // Máy mới: gửi thử một thông báo trước, máy không nhận được thì không tạo lịch.
    if (await countDevices() >= MAX_DEVICES) return res.status(409).json({ error: 'full' });
    const ok = await push(sub, { title: 'Đã bật nhắc ôn bài', body: `Mỗi ngày khoảng ${b.time} tớ sẽ nhắc cậu nhé.` }, 600);
    if (!ok) return res.status(410).json({ error: 'gone' });
    try { await Schedules.create({ ...plan, target: { topic: TOPIC } }); }
    catch (e) { if (!is(e, 'schedule_already_exists')) throw e; }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('remind', e.code || '', e.statusCode || e.status || '', e.message);
    if (is(e, 'feature_blocked') || is(e, 'schedule_limit_exceeded')) return res.status(409).json({ error: 'full' });
    return res.status(502).json({ error: 'upstream' });
  }
}
