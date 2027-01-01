// Vẽ lại mọi biểu tượng và ảnh xem trước khi gửi link: node scripts/ve-bieu-tuong.mjs (cần playwright)
// Nhận diện: mặt Crush cười ra điểm 10. Hình Crush lấy từ CRUSH_VE trong index.html, sửa ở đó là đổi khắp nơi.
// Đổi hình xong thì tăng số ?v= sau tên ảnh trong index.html, dau/index.html, manifest.webmanifest để Zalo, Facebook, máy đã cài app lấy ảnh mới.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const G = fileURLToPath(new URL('..', import.meta.url)), doc = p => readFileSync(G + p, 'utf8');
const trang = doc('index.html');
const { CRUSH_VE, crushSvg } = new Function(trang.match(/\/\* CRUSH \*\/([\s\S]*?)\/\* HẾT CRUSH \*\//)[1] + ';return {CRUSH_VE, crushSvg}')();
const XANH = '#2453d8';
const bieu = (r, s = 1) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="${r}" fill="${XANH}"/><g transform="translate(256 256) scale(${2.25 * s}) translate(-100 -100)">${crushSvg()}</g></svg>`;
// Chấm nhỏ trên thanh thông báo Android: chỉ một màu trắng, mắt và nụ cười khoét thủng
const cham = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="4 4 192 192"><mask id="m"><circle cx="100" cy="100" r="94" fill="#fff"/>${CRUSH_VE.bau.filter(b => b[4] === 'net').map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#000"/>`).join('')}<path d="${CRUSH_VE.cuoi}" fill-rule="evenodd" fill="#000"/></mask><circle cx="100" cy="100" r="94" fill="#fff" mask="url(#m)"/></svg>`;
const phong = doc('vendor/fonts/be-vietnam-pro.css').replace(/url\((['"]?)([^)'"]+)\1\)/g, (_, q, u) => `url(data:font/woff2;base64,${readFileSync(G + 'vendor/fonts/' + u.replace(/^.*\//, '')).toString('base64')})`);
const the = (nen, td, phu) => `<style>${phong}*{margin:0}body{width:1200px;height:630px;background:${nen};color:#fff;font-family:"Be Vietnam Pro";position:relative;overflow:hidden}h1{position:absolute;left:72px;top:124px;font-size:77px;line-height:1.14;font-weight:800;letter-spacing:-.02em}p{position:absolute;left:74px;top:330px;font-size:34px;line-height:1.4;font-weight:600}b{position:absolute;left:72px;bottom:58px;font-size:36px;font-weight:800;background:#fff;color:${nen};padding:9px 26px 11px;border-radius:99px}svg{position:absolute;right:56px;top:135px;width:360px}</style><h1>${td}</h1><p>${phu}</p><b>crushtoan.web.app</b><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="100" fill="#fff"/>${crushSvg()}</svg>`;

writeFileSync(G + 'icons/icon.svg', bieu(112) + '\n');
const b = await chromium.launch();
const chup = async (ten, w, h, html, trong) => { const p = await b.newPage({ viewport: { width: w, height: h } }); await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: G + 'icons/' + ten, omitBackground: !!trong }); await p.close(); };
const anh = (ten, c, svg, trong) => chup(ten, c, c, `<style>*{margin:0}svg{display:block;width:${c}px;height:${c}px}</style>${svg}`, trong);
await anh('icon-192.png', 192, bieu(112), 1);
await anh('icon-512.png', 512, bieu(112), 1);
await anh('maskable-512.png', 512, bieu(0, .8));
await anh('apple-touch-icon.png', 180, bieu(0, .97));
await anh('badge.png', 96, cham, 1);
await chup('og-trang-chu.png', 1200, 630, the(XANH, 'Thi thử Toán<br>THPT miễn phí', 'Chấm điểm ngay. Câu nào sai,<br>Crush giảng từng bước.'));
await chup('og-dau-toan.png', 1200, 630, the('#141a27', 'Dám đấu Toán<br>với tớ không?', '5 câu, 60 giây. Ai nhanh hơn?'));
await b.close();
