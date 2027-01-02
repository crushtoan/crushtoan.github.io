// Đưa trang web lên https://crushtoan.web.app bằng Firebase Hosting REST API
// (https://firebase.google.com/docs/hosting/api-deploy). Chạy bởi .github/workflows/web-app.yml, không cần cài thêm gói nào.
// Phần máy chủ (api/) vẫn ở Vercel. Bộ tách nền của Photobook (vendor/mediapipe, vendor/tachnen, gần 60 MB) không chép sang:
// trang mới tải từ crushtoan.github.io, vì gói miễn phí của Firebase chỉ cho tải 10 GB mỗi tháng.
import { createHash, createSign } from 'node:crypto';
import { appendFileSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';

const GOC = fileURLToPath(new URL('..', import.meta.url));
const SITE = process.env.SITE || 'crushtoan';
const KHO = process.env.KHO || 'https://crushtoan.github.io';
const API = process.env.HOSTING_API || 'https://firebasehosting.googleapis.com/v1beta1';
const CHEP = ['index.html', 'sw.js', 'manifest.webmanifest', 'doi-nha.json', 'dau', 'de', 'hinh3d', 'icons', 'may-tinh', 'ngon-ngu', 'photobook', 'so-tay', 'thay-ai', 'tuyen-sinh', 'vendor'];
const BO = /^vendor\/(mediapipe|tachnen)\//;

const BAO_VE = Object.fromEntries(JSON.parse(readFileSync(join(GOC, 'vercel.json'), 'utf8')).headers.find(h => h.source === '/(.*)').headers.map(h => [h.key, h.value]));

const sha = b => createHash('sha256').update(b).digest('hex');
const ngu = ms => new Promise(ok => setTimeout(ok, ms));
const bao = t => { console.log(t); if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, t + '\n\n'); };

export function gomTep() {
  const ra = [];
  const di = p => statSync(join(GOC, p)).isDirectory() ? readdirSync(join(GOC, p)).forEach(t => di(p + '/' + t)) : BO.test(p) || ra.push(p);
  CHEP.forEach(di);
  return ra.map(p => ({ p, goc: readFileSync(join(GOC, p)) })).map(t => ({ ...t, moi: t.p === 'index.html' ? doiTrang(t.goc) : t.goc }));
}
// index.html ghi sẵn crushtoan.web.app để Zalo, Facebook hiện đúng địa chỉ. Đưa lên tên khác (SITE) thì đổi theo.
function doiTrang(b) {
  const cu = '<meta property="og:url" content="https://crushtoan.web.app/">', s = b.toString();
  if (!s.includes(cu)) throw new Error('index.html không còn dòng og:url, sửa lại doiTrang()');
  return Buffer.from(s.replace(cu, `<meta property="og:url" content="https://${SITE}.web.app/">`));
}

// Trang mới lấy đề, phông chữ… từ địa chỉ cũ (xem KHO trong sw.js), nên phải đợi địa chỉ cũ lên đủ bản mới trước.
async function choKho(tep) {
  let con = tep;
  for (const het = Date.now() + 10 * 60e3; ;) {
    const lech = [];
    for (let i = 0; i < con.length; i += 12) {
      await Promise.all(con.slice(i, i + 12).map(async t => {
        try {
          const r = await fetch(`${KHO}/${t.p}?ban=${sha(t.goc).slice(0, 12)}`, { cache: 'no-store', signal: AbortSignal.timeout(20e3) });
          if (r.ok && sha(Buffer.from(await r.arrayBuffer())) === sha(t.goc)) return;
        } catch {}
        lech.push(t);
      }));
    }
    if (!lech.length) return;
    if (Date.now() > het) throw new Error(`Sau 10 phút ${KHO} vẫn chưa có bản mới của: ${lech.slice(0, 5).map(t => t.p).join(', ')}. Chạy lại sau.`);
    con = lech; await ngu(10e3);
  }
}

async function layToken(k) {
  const b = o => Buffer.from(JSON.stringify(o)).toString('base64url'), luc = Math.floor(Date.now() / 1000);
  const than = b({ alg: 'RS256', typ: 'JWT' }) + '.' + b({ iss: k.client_email, scope: 'https://www.googleapis.com/auth/firebase', aud: k.token_uri, iat: luc, exp: luc + 3600 });
  const assertion = than + '.' + createSign('RSA-SHA256').update(than).sign(k.private_key, 'base64url');
  const r = await fetch(k.token_uri, { method: 'POST', body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion }) });
  if (!r.ok) throw new Error(`Google không nhận khoá FIREBASE_KEY (${r.status}): ${(await r.text()).slice(0, 300)}`);
  return (await r.json()).access_token;
}

async function main() {
  if (!process.env.FIREBASE_KEY) return bao('Chưa có khoá FIREBASE_KEY nên chưa đưa lên web.app.');
  let k;
  try { k = JSON.parse(process.env.FIREBASE_KEY); } catch { throw new Error('FIREBASE_KEY không phải nội dung tệp .json của Firebase. Chép lại cả tệp, từ dấu { đầu tới dấu } cuối.'); }
  if (!k.project_id || !k.private_key || !k.client_email) throw new Error('FIREBASE_KEY thiếu thông tin. Cần đúng tệp tải ở Firebase → Project settings → Service accounts.');
  k.token_uri = process.env.TOKEN_URI || 'https://oauth2.googleapis.com/token';
  const token = await layToken(k);
  const goi = async (method, url, body, kieu) => {
    for (let lan = 1; ; lan++) {
      const r = await fetch(url, { method, body, headers: { Authorization: 'Bearer ' + token, ...(body ? { 'Content-Type': kieu || 'application/json' } : {}) } }).catch(e => ({ ok: false, status: 0, text: async () => String(e) }));
      if (r.ok) return r.json().catch(() => ({}));
      const loi = await r.text();
      if (lan < 4 && (r.status === 0 || r.status === 429 || r.status >= 500)) { await ngu(lan * 3000); continue; }
      const e = new Error(`${method} ${url.replace(/\?.*/, '')} → ${r.status}: ${loi.slice(0, 500)}`); e.status = r.status; throw e;
    }
  };

  // Lần đầu: tạo địa chỉ trong dự án Firebase của thầy
  const { sites = [] } = await goi('GET', `${API}/projects/${k.project_id}/sites`);
  if (!sites.some(s => s.name.endsWith('/sites/' + SITE))) {
    try { await goi('POST', `${API}/projects/${k.project_id}/sites?siteId=${SITE}`); bao(`Đã tạo địa chỉ ${SITE}.web.app.`); }
    catch (e) { throw e.status === 409 || e.status === 400 ? new Error(`Không tạo được tên ${SITE}.web.app, nhiều khả năng đã có người dùng. ${e.message}`) : e; }
  }

  const tep = gomTep();
  await choKho(tep);
  const goiNen = new Map(), files = {};
  for (const t of tep) { const z = gzipSync(t.moi, { level: 9 }), h = sha(z); goiNen.set(h, z); files['/' + t.p] = h; }
  const headers = [
    // Dòng bảo vệ trình duyệt, dùng chung với bản trên Vercel. Trang gọi thêm địa chỉ mới thì thêm vào Content-Security-Policy trong vercel.json.
    { regex: '.*', headers: BAO_VE },
    { regex: '^/(index\\.html|sw\\.js)?$', headers: { 'Cache-Control': 'no-cache' } },
    // Trang ở địa chỉ cũ hỏi tệp này để biết địa chỉ mới có đang chạy không
    { regex: '^/doi-nha\\.json$', headers: { 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': 'https://crushtoan.github.io' } },
    { regex: '^/vendor/.*$', headers: { 'Cache-Control': 'public, max-age=604800' } },
  ];
  const { name } = await goi('POST', `${API}/sites/${SITE}/versions`, JSON.stringify({ config: { headers } }));
  const { uploadRequiredHashes: can = [], uploadUrl } = await goi('POST', `${API}/${name}:populateFiles`, JSON.stringify({ files }));
  for (let i = 0; i < can.length; i += 8) await Promise.all(can.slice(i, i + 8).map(h => goi('POST', `${uploadUrl}/${h}`, goiNen.get(h), 'application/octet-stream')));
  await goi('PATCH', `${API}/${name}?update_mask=status`, JSON.stringify({ status: 'FINALIZED' }));
  await goi('POST', `${API}/sites/${SITE}/releases?versionName=${name}`);
  bao(`Đã đưa ${tep.length} tệp lên https://${SITE}.web.app (${can.length} tệp mới).`);
}
main().catch(e => { bao('LỖI: ' + e.message); process.exit(1); });
