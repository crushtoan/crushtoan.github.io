// Vẽ lại mọi biểu tượng và ảnh xem trước khi gửi link: node scripts/ve-bieu-tuong.mjs (cần playwright)
// Nhận diện: điểm 10, số 0 là Crush (trái tim) đang liếc sang số 1. Hình Crush lấy từ CRUSH_VE trong index.html, sửa ở đó là đổi khắp nơi.
// Đổi hình xong thì tăng số ?v= sau tên ảnh trong index.html, dau/index.html, manifest.webmanifest để Zalo, Facebook, máy đã cài app lấy ảnh mới.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const G = fileURLToPath(new URL('..', import.meta.url)), doc = p => readFileSync(G + p, 'utf8');
const trang = doc('index.html');
const { CRUSH_VE, crushSvg } = new Function(trang.match(/\/\* CRUSH \*\/([\s\S]*?)\/\* HẾT CRUSH \*\//)[1] + ';return {CRUSH_VE, crushSvg}')();
const XANH = '#2453d8', TIM = CRUSH_VE.tim;
const SO1 = 'M0 22L24 3Q28 0 33 0H36Q42 0 42 6V86Q42 92 36 92H24Q18 92 18 86V31L10 37Q7 39 5 36L-2 28Q-4 25 0 22Z';
const muoi = nen => `<path transform="translate(54 124) scale(2.85)" d="${SO1}" fill="#fff"/><g transform="translate(184 118) scale(2.86)"><path transform="rotate(-7 50 50)" d="${TIM}" fill="${nen}" stroke="${nen}" stroke-width="17" stroke-linejoin="round"/>${crushSvg(9)}</g>`;
const bieu = (r, s = 1) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="${r}" fill="${XANH}"/><g transform="translate(256 256) scale(${s}) translate(-256 -256)">${muoi(XANH)}</g></svg>`;
// Chấm nhỏ trên thanh thông báo Android: chỉ một màu trắng, mắt khoét thủng
const cham = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 108 104"><mask id="m"><rect x="-4" y="-4" width="108" height="104" fill="#fff"/><g fill="#000"><ellipse cx="33" cy="38" rx="14" ry="17"/><ellipse cx="67" cy="38" rx="14" ry="17"/></g></mask><g transform="rotate(-7 50 50)"><path d="${TIM}" fill="#fff" mask="url(#m)"/><circle cx="28" cy="40" r="8" fill="#fff"/><circle cx="62" cy="40" r="8" fill="#fff"/></g></svg>`;
const phong = doc('vendor/fonts/be-vietnam-pro.css').replace(/url\((['"]?)([^)'"]+)\1\)/g, (_, q, u) => `url(data:font/woff2;base64,${readFileSync(G + 'vendor/fonts/' + u.replace(/^.*\//, '')).toString('base64')})`);
const the = (nen, td, phu) => `<style>${phong}*{margin:0}body{width:1200px;height:630px;background:${nen};color:#fff;font-family:"Be Vietnam Pro";position:relative;overflow:hidden}h1{position:absolute;left:72px;top:124px;font-size:77px;line-height:1.14;font-weight:800;letter-spacing:-.02em}p{position:absolute;left:74px;top:330px;font-size:34px;line-height:1.4;font-weight:600}b{position:absolute;left:72px;bottom:58px;font-size:36px;font-weight:800;background:#fff;color:${nen};padding:9px 26px 11px;border-radius:99px}svg{position:absolute;right:30px;top:98px;width:480px}</style><h1>${td}</h1><p>${phu}</p><b>crushtoan.web.app</b><svg viewBox="40 90 440 320">${muoi(nen)}</svg>`;

writeFileSync(G + 'icons/icon.svg', bieu(112) + '\n');
const b = await chromium.launch();
const chup = async (ten, w, h, html, trong) => { const p = await b.newPage({ viewport: { width: w, height: h } }); await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: G + 'icons/' + ten, omitBackground: !!trong }); await p.close(); };
const anh = (ten, c, svg, trong) => chup(ten, c, c, `<style>*{margin:0}svg{display:block;width:${c}px;height:${c}px}</style>${svg}`, trong);
await anh('icon-192.png', 192, bieu(112), 1);
await anh('icon-512.png', 512, bieu(112), 1);
await anh('maskable-512.png', 512, bieu(0, .8));
await anh('apple-touch-icon.png', 180, bieu(0, .94));
await anh('badge.png', 96, cham, 1);
await chup('og-trang-chu.png', 1200, 630, the(XANH, 'Thi thử Toán<br>THPT miễn phí', 'Chấm điểm ngay. Câu nào sai,<br>Crush giảng từng bước.'));
await chup('og-dau-toan.png', 1200, 630, the('#141a27', 'Dám đấu Toán<br>với tớ không?', '5 câu, 60 giây. Ai nhanh hơn?'));
await b.close();
