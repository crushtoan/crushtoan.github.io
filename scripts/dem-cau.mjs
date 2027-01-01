// Đếm câu tự luận của từng đề để web ghi đủ "22 câu (18 câu TN + 4 câu TL)", và soát số câu khai trong index.html.
// Chạy sau mỗi lần thêm, sửa đề: node scripts/dem-cau.mjs --ghi   (không có --ghi thì chỉ soát, có lỗi thì thoát mã 1)
// --ghi viết lại bảng SO_TL trong index.html. Đừng sửa bảng đó bằng tay.
import { readFileSync, writeFileSync } from 'node:fs';
const goc = new URL('../', import.meta.url), tep = new URL('index.html', goc), html = readFileSync(tep, 'utf8');
const a = html.indexOf('const EXAMS = [];'), b = html.indexOf('/* SO_TL:'), c = html.indexOf('/* hết SO_TL */');
if (a < 0 || b < a || c < b) { console.error('Không tìm thấy EXAMS hoặc SO_TL trong index.html'); process.exit(2); }
const EXAMS = new Function(html.slice(a, b) + '\nreturn EXAMS;')(), nhom = {};
let loi = 0; const bao = s => { loi++; console.log('LỖI  ' + s); };
for (const e of EXAMS) {
  let d; try { d = JSON.parse(readFileSync(new URL('.' + e.file, goc), 'utf8')); } catch (x) { bao(`${e.id}: không đọc được ${e.file}`); continue; }
  const tl = d.cau ? d.cau.filter(x => x.loai !== 'tn').length : (d.tuLuan || []).length;
  const tn = d.cau ? d.cau.reduce((t, x) => t + (x.loai === 'tn' ? x.tn.length : 0), 0) : d.qs.length;
  const n = d.cau ? tn + tl : tn;   // đề bày cả trang khai tổng số câu, đề còn lại khai số câu máy chấm
  if (e.n !== n) bao(`${e.id}: index.html khai ${e.n} câu, tệp đề có ${n}`);
  if (!d.cau && !!e.diemTL !== !!tl) bao(`${e.id}: điểm tự luận ${e.diemTL || 0} nhưng có ${tl} câu tự luận`);
  if (tl) (nhom[tl] ||= []).push(e.id);
}
const dong = ds => { const o = []; for (let i = 0; i < ds.length; i += 8) o.push('  ' + ds.slice(i, i + 8).join(' ')); return o.join('\n'); };
const bang = `/* SO_TL: số câu tự luận của từng đề, {số câu: các mã đề}. Do scripts/dem-cau.mjs --ghi viết ra, đừng sửa tay. */
const SO_TL = {};
Object.entries({
${Object.entries(nhom).map(([k, v]) => ` ${k}:\`\n${dong(v.sort())}\``).join(',\n')}
}).forEach(([k,v])=>v.trim().split(/\\s+/).forEach(id=>{ SO_TL[id] = Number(k); }));
`;
const moi = html.slice(0, b) + bang + html.slice(c);
if (moi !== html) { if (process.argv.includes('--ghi')) writeFileSync(tep, moi); else bao('bảng SO_TL đã cũ, chạy lại với --ghi'); }
console.log(`${EXAMS.length} đề, ${Object.values(nhom).flat().length} đề có tự luận, ${loi} lỗi`); process.exitCode = loi ? 1 : 0;
