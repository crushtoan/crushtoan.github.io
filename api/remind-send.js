import { handleCallback } from '@vercel/queue';
import { Schedules, SchedulesApiError } from '@vercel/schedules';
import { NAMESPACE, keys, vnDate, push } from './_push.js';
// Chạy khi đến giờ nhắc của một máy. Vercel tự gọi (xem vercel.json), người ngoài không gọi được.

const LATE_MS = 2 * 3600e3; // trễ quá 2 tiếng thì thôi, không nhắc nữa
const TEXTS = [
  'Làm một đề ngắn với tớ để giữ chuỗi ngày học nào.',
  'Hôm nay cậu chưa làm đề nào. Dành ít phút với tớ nhé.',
  'Mỗi ngày một ít là giỏi hơn hôm qua. Vào làm đề thôi.',
  'Xem lại một câu hay sai rồi thử sức với một đề nhé.',
];

export async function send(m) {
  const { sub, key, done } = m.payload;
  const drop = async () => {
    try { await Schedules.delete({ namespace: NAMESPACE, name: m.name }); }
    catch (e) { if (!(e instanceof SchedulesApiError && e.code === 'not_found')) throw e; }
  };
  if (!keys) return;
  if (key !== keys.publicKey) return drop();   // khoá đã đổi: đăng kí cũ không dùng được nữa, máy sẽ tự đăng kí lại
  if (Date.now() - Date.parse(m.scheduledAt) > LATE_MS) return;
  const today = vnDate(m.scheduledAt);
  if (done === today) return;                  // hôm nay đã làm đề
  const body = TEXTS[Math.floor(Date.parse(today) / 864e5) % TEXTS.length];
  if (!await push(sub, { title: 'Đến giờ ôn bài rồi!', body }, 3 * 3600)) await drop();
}

export const POST = handleCallback(send);
