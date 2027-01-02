// Gom mục lục dạng toán cho Thầy Hoàng AI: node scripts/gom-dang.mjs (chạy lại sau khi thêm, bớt đề lớp 10, 11, 12).
// thay-ai/dang.json: cung = {mã bài: ['mã đề:số thứ tự câu']} để tìm câu cùng dạng; truong = dạng đã ra trong đề chính thức của từng trường.
import {readFileSync, readdirSync, writeFileSync} from 'node:fs';
const DE = new URL('../de/', import.meta.url), cung = {}, truong = {};
for(const t of readdirSync(DE).filter(x=>x.endsWith('.json')).sort()){
  const e = JSON.parse(readFileSync(new URL(t, DE), 'utf8')); if(!Array.isArray(e.qs) || ![10,11,12].includes(e.grade) || e.cau) continue;
  const tr = e.truong && ['ck','gk'].includes(e.kind) && e.loai==='Đề thi chính thức' ? (/Nguyễn Trãi.*Hội An/.test(e.truong) ? 'THPT Nguyễn Trãi (Hội An)' : e.truong.replace(/,.*$/,'').trim()) : '';
  const o = tr && ((truong[tr] ??= {})[e.grade] ??= {de:[], b:{}}); if(o) o.de.push(e.id);
  for(const [k,q] of [...e.qs.entries(), ...(e.tuLuan||[]).map(q=>[-1,q])]){
    if(!/^1[0-2]B\d+$/.test(q.dang||'')) continue;
    if(k>=0 && ['mc','sa','tf'].includes(q.t) && q.hint) (cung[q.dang] ??= []).push(e.id+':'+k);
    if(o){ const b = o.b[q.dang] ??= {n:0, v:[]}; b.n++; if(q.tenDang && b.v.length<5 && !b.v.includes(q.tenDang)) b.v.push(q.tenDang); }
  }
}
// Mỗi bài giữ tối đa 24 câu, rải đều các đề
for(const k in cung){ const a = cung[k], n = 24; if(a.length>n) cung[k] = Array.from({length:n}, (_,i)=>a[Math.floor(i*a.length/n)]); }
writeFileSync(new URL('../thay-ai/dang.json', import.meta.url), JSON.stringify({cung, truong}));
console.log(Object.keys(cung).length+' bài, '+Object.keys(truong).length+' trường');
