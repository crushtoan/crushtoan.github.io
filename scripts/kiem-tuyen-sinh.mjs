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
  if (!['Đà Nẵng', 'Hà Nội', 'TP.HCM'].includes(t.kv)) bao('khu vực lạ: ' + t.kv);
  if (!https(t.web)) bao('web phải là link https'); if (!NGAY.test(t.ngay)) bao('ngay sai dạng');
  if (!t.nguon?.length || t.nguon.some(x => !x.t || !https(x.u))) bao('thiếu nguồn hoặc link nguồn');
  if (t.n27 !== null && !(t.n27?.tt && (t.n27.pt === undefined || Array.isArray(t.n27.pt)))) bao('n27 phải là null hoặc có tt, pt là danh sách');
  for (const n of t.nganh) {
    if (!n.ten) bao('có ngành thiếu tên');
    for (const k of ['d', 'hb', 'd25']) if (n[k] && !diem(n[k], t.thang || 30)) bao(`${n.ten}: điểm ${k} "${n[k]}" ngoài thang ${t.thang || 30}`);
    if (n.ct && !/^\d+$/.test(n.ct)) bao(`${n.ten}: chỉ tiêu "${n.ct}" không phải số`);
  }
}
console.log(loi.length ? loi.join('\n') : `Ổn: ${d.truong.length} trường, ${d.truong.reduce((a, t) => a + t.nganh.length, 0)} ngành, ${d.truong.filter(t => t.n27).length} trường có tin 2027.`);
process.exit(loi.length ? 1 : 0);
