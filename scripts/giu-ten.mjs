// Giữ chỗ một tên .web.app trong dự án Firebase của thầy. Chỉ tạo site trống, không đưa trang nào lên, không đụng tới crushtoan.
import { createSign } from 'node:crypto';
import { appendFileSync } from 'node:fs';

const TEN = 'crushmath', API = 'https://firebasehosting.googleapis.com/v1beta1';
const bao = t => { console.log(t); if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, t + '\n\n'); };
const k = JSON.parse(process.env.FIREBASE_KEY);
const b = o => Buffer.from(JSON.stringify(o)).toString('base64url'), luc = Math.floor(Date.now() / 1000), aud = 'https://oauth2.googleapis.com/token';
const than = b({ alg: 'RS256', typ: 'JWT' }) + '.' + b({ iss: k.client_email, scope: 'https://www.googleapis.com/auth/firebase', aud, iat: luc, exp: luc + 3600 });
const assertion = than + '.' + createSign('RSA-SHA256').update(than).sign(k.private_key, 'base64url');
const t = await fetch(aud, { method: 'POST', body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion }) });
if (!t.ok) throw new Error('Google không nhận khoá: ' + t.status);
const headers = { Authorization: 'Bearer ' + (await t.json()).access_token };
const goi = async (method, url) => {
  const r = await fetch(url, { method, headers }), than = await r.text();
  if (!r.ok) throw new Error(`${method} ${r.status}: ${than.slice(0, 500)}`);
  return JSON.parse(than);
};
const url = `${API}/projects/${k.project_id}/sites`;
const co = async () => ((await goi('GET', url)).sites || []).map(s => s.name.split('/').pop());
if (!(await co()).includes(TEN)) await goi('POST', `${url}?siteId=${TEN}`);
const ds = await co();
if (!ds.includes(TEN)) throw new Error('Tạo xong nhưng không thấy trong danh sách: ' + ds);
bao(`Đã giữ ${TEN}.web.app. Các địa chỉ trong dự án: ${ds.join(', ')}`);
