// Soát bảng dịch giao diện trong ngon-ngu/: node scripts/kiem-ngon-ngu.mjs
import {readFileSync} from 'node:fs';
const TIENG = ['en','fr','ja','zh','ko'], doc = l => JSON.parse(readFileSync(new URL(`../ngon-ngu/${l}.json`, import.meta.url), 'utf8'));
const bang = Object.fromEntries(TIENG.map(l=>[l, doc(l)])), khoa = new Set(TIENG.flatMap(l=>Object.keys(bang[l])));
const so = s => [...new Set([...s.matchAll(/\{(\d+)/g)].map(m=>m[1]))].sort().join(), the = s => (s.match(/<\/?\d+\/?>/g)||[]).sort().join('');
let loi = 0; const bao = s => { loi++; console.log(s); };
for(const k of khoa){
  const thieu = TIENG.filter(l=>!(k in bang[l]));
  if(thieu.length) console.log(`(để ý) ${thieu.join(', ')} không có câu này, sẽ hiện tiếng Việt: ${k}`);
  for(const l of TIENG){ const v = bang[l][k]; if(v===undefined) continue;
    if(!v.trim()) bao(`${l}: bản dịch trống: ${k}`);
    if(so(k)!==so(v)) bao(`${l}: lệch {số}: ${k} => ${v}`);
    if(the(k)!==the(v)) bao(`${l}: lệch thẻ: ${k} => ${v}`); }
}
console.log(`${khoa.size} câu, ${loi} lỗi`); process.exitCode = loi ? 1 : 0;
