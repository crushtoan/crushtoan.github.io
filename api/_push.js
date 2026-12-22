import crypto from 'node:crypto';
import { sendNotification } from 'web-push';
// Phần dùng chung để gửi thông báo nhắc ôn bài (Web Push).

export const TOPIC = 'nhac-on-bai';      // trùng với "topic" trong vercel.json
export const NAMESPACE = 'nhac-on-bai';  // nhóm chứa lịch nhắc, mỗi máy học sinh một lịch

// Cặp khoá để máy chủ Google/Apple biết thông báo do trang này gửi. Khoá được tính từ một khoá bí mật có sẵn
// trên Vercel nên không phải cài thêm gì. Đổi khoá bí mật đó thì máy đã bật nhắc tự đăng kí lại ở lần mở app sau.
function makeKeys() {
  const secret = process.env.VAPID_SECRET || process.env.GEMINI_API_KEY;
  if (!secret) return null;
  const ec = crypto.createECDH('prime256v1');
  const priv = crypto.createHmac('sha256', secret).update('thidiemcao-vapid-v1').digest();
  ec.setPrivateKey(priv);
  return { publicKey: ec.getPublicKey('base64url'), privateKey: priv.toString('base64url') };
}
export const keys = makeKeys();

export const nameOf = endpoint => crypto.createHash('sha256').update(endpoint).digest('hex').slice(0, 40);
export const vnDate = t => new Date(new Date(t).getTime() + 7 * 3600e3).toISOString().slice(0, 10);

// Chỉ gửi tới máy chủ thông báo của các trình duyệt, không gửi tới địa chỉ lạ.
const HOSTS = /^(fcm\.googleapis\.com|jmt17\.google\.com|web\.push\.apple\.com|([a-z0-9-]+\.)+push\.services\.mozilla\.com|([a-z0-9-]+\.)+notify\.windows\.com)$/;
export function cleanSub(s) {
  try {
    const u = new URL(s.endpoint);
    if (u.protocol !== 'https:' || u.port || u.username || !HOSTS.test(u.hostname) || s.endpoint.length > 1500) return null;
    if (!/^[\w-]{80,100}$/.test(s.keys.p256dh) || !/^[\w-]{16,32}$/.test(s.keys.auth)) return null;
    return { endpoint: s.endpoint, keys: { p256dh: s.keys.p256dh, auth: s.keys.auth } };
  } catch { return null; }
}

// Trả về true nếu đã gửi, false nếu máy đó không còn nhận thông báo (gỡ app, tắt quyền). Lỗi khác thì ném ra.
export async function push(sub, msg, ttl) {
  try {
    await sendNotification(sub, JSON.stringify(msg), {
      TTL: ttl, urgency: 'high', timeout: 10000,
      vapidDetails: { subject: 'https://crushtoan.github.io', ...keys },
    });
    return true;
  } catch (e) {
    if (e.statusCode === 404 || e.statusCode === 410) return false;
    throw e;
  }
}
