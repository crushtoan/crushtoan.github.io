// Kiểm tệp tuyen-sinh/du-lieu.json sau khi sửa: node scripts/kiem-tuyen-sinh.mjs
import { readFileSync } from 'node:fs';
const d = JSON.parse(readFileSync(new URL('../tuyen-sinh/du-lieu.json', import.meta.url), 'utf8')), loi = [], ma = new Set();
const NGAY = /^\d{1,2}\/\d{1,2}\/\d{4}$/, https = u => /^https:\/\/\S+$/.test(u || '');
const diem = (s, max) => (s.match(/(?<![A-Za-z\d,])\d+(?:,\d+)?/g) || []).every(x => { const n = Number(x.replace(',', '.')); return n >= 10 && n <= max; });
if (!NGAY.test(d.capNhat)) loi.push('capNhat sai dạng ngày');
for (const m of d.moc) if (!m.n || !m.t || !/^\d{4}-\d\d-\d\d$/.test(m.den)) loi.push(`mốc "${m.t}" thiếu n, t hoặc den`);
for (const x of d.nguonChung) if (!https(x.u)) loi.push(`nguồn chung "${x.t}" thiếu link`);
for (const t of d.truong) {
  const bao = s => loi.push(`${t.ma}: ${s}`);
  if (!/^[A-Z]{3}$/.test(t.ma)) bao('mã trường phải là 3 chữ in hoa'); if (ma.has(t.ma)) bao('trùng mã'); ma.add(t.ma);
  for (const k of ['ten', 'kv', 'nhom', 'loai']) if (!t[k]) bao('thiếu ' + k);
  if (!['Đà Nẵng', 'Huế', 'Hà Nội', 'TP.HCM'].includes(t.kv)) bao('khu vực lạ: ' + t.kv);
  if (!https(t.web)) bao('web phải là link https'); if (!NGAY.test(t.ngay)) bao('ngay sai dạng');
  if (!t.nguon?.length || t.nguon.some(x => !x.t || !https(x.u))) bao('thiếu nguồn hoặc link nguồn');
  if (t.n27 !== null && !(t.n27?.tt && (t.n27.pt === undefined || Array.isArray(t.n27.pt)))) bao('n27 phải là null hoặc có tt, pt là danh sách');
  if (t.n27?.cs && !(t.n27.cs.length && t.n27.cs.every(c => c.n && c.c))) bao('cs phải là danh sách cơ sở, mỗi cơ sở có n và c');
  if (t.n27?.ng) {   // chỉ tiêu 2027 từng ngành: tổng phải bằng ct
    const g = t.n27.ng, tong = g.reduce((a, x) => a + Number(x.ct), 0), ghi = Number((t.n27.ct || '').split(' ')[0].replace('.', ''));
    if (!g.length || g.some(x => !x.ten || !/^[1-9]\d*$/.test(x.ct))) bao('ng phải là danh sách ngành có ten và ct là số');
    if (new Set(g.map(x => x.ten)).size !== g.length) bao('ng có ngành trùng tên');
    if (tong !== ghi) bao(`tổng chỉ tiêu từng ngành ${tong} khác ct ${t.n27.ct}`);
  }
  for (const n of t.nganh) {
    if (!n.ten) bao('có ngành thiếu tên');
    for (const k of ['d', 'hb', 'd25']) if (n[k] && !diem(n[k], t.thang || 30)) bao(`${n.ten}: điểm ${k} "${n[k]}" ngoài thang ${t.thang || 30}`);
    if (n.ct && !/^\d+$/.test(n.ct)) bao(`${n.ten}: chỉ tiêu "${n.ct}" không phải số`);
  }
}
// Mục Tư vấn cùng Crush: mỗi phương thức 2027 phải có nhãn trong tu-van.json, nếu không trang tư vấn không biết xếp vào đâu.
const tv = JSON.parse(readFileSync(new URL('../tuyen-sinh/tu-van.json', import.meta.url), 'utf8')), co = new Set([...tv.phuongThuc.map(p => p.ma), 'chuyen', 'alevel', 'khac']), la = new Set();
for (const p of tv.phuongThuc) if (!p.n || !p.la || !p.hop || !p.lich || (p.ng || []).some(x => !https(x.u))) loi.push(`tư vấn: phương thức ${p.ma} thiếu nội dung hoặc sai link`);
for (const [k, x] of Object.entries(tv.nhan)) if (!x.m?.length || x.m.some(m => !m.replace(/^\?/, '').split('+').every(y => co.has(y)))) loi.push(`tư vấn: nhãn của "${k}" sai`);
for (const t of d.truong) {
  for (const p of t.n27?.pt || []) if (!Object.hasOwn(tv.nhan, p)) loi.push(`${t.ma}: phương thức "${p}" chưa có nhãn trong tuyen-sinh/tu-van.json`);
  for (const n of t.nganh) for (const m of (n.th || '').split(',')) if (m.trim() && !tv.toHop[m.trim()]) la.add(m.trim());
}
if (la.size) console.log('Tổ hợp chưa rõ môn, trang tư vấn sẽ ghi chưa rõ:', [...la].join(', '));
console.log(loi.length ? loi.join('\n') : `Ổn: ${d.truong.length} trường, ${d.truong.reduce((a, t) => a + t.nganh.length, 0)} ngành, ${d.truong.filter(t => t.n27).length} trường có tin 2027.`);
process.exit(loi.length ? 1 : 0);
