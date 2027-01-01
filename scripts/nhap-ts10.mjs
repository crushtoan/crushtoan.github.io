// Đưa đề vào 10 từ một thư mục (de/, de/hinh/, api/_cham/, index.json) vào web, có kiểm trước khi chép.
// Chạy: node scripts/nhap-ts10.mjs <thư mục> [--chep]   (không có --chep thì chỉ kiểm)
// In sẵn các dòng cho TS10_TINH trong index.html và ASSETS trong sw.js. Đề còn LỖI thì không chép.
// Đề giữa kì, cuối kì Toán 9 (gk2-…, ck2-…) cùng định dạng: thêm --thcs (hoặc --toan9), mã đề Toán 6, 7, 8 có t6-, t7-, t8- ở đầu. Học sinh tự chấm tự luận nên lời giải và thang điểm
// Đề học sinh giỏi (hsg9-…) cũng dùng --toan9; trong index.json thêm cap, phut. Dòng in ra dán vào DE_HSG.
// loaiDe trong index.json: "chinh-thuc" (bỏ trống cũng là chính thức), "thi-thu", "de-nghi", "de-xuat", "tham-khao". Đề vào 10 của trường (có truong) BẮT BUỘC
// ghi một trong các loại sau, thầy quy định; dòng in ra dán vào TS10_TRUONG.
// được gộp vào de/<mã>.json (khoá giai của từng câu), không chép vào api/_cham. Dòng in ra dán vào DE_T9. Chỉ lấy vài đề: --chi=mã1,mã2
import { copyFileSync, existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { soThat } from '../api/cham.js';

const goc = join(dirname(fileURLToPath(import.meta.url)), '..'), nguon = process.argv[2], chep = process.argv.includes('--chep'), T9 = process.argv.includes('--toan9') || process.argv.includes('--thcs');
const chi = (process.argv.find(x => x.startsWith('--chi=')) || '--chi=').slice(6).split(',').filter(Boolean), MA = T9 ? /^(?:(?:t[678]-)?(?:gk|ck)[12]|hsg(?:9|1[0-2]))-[a-z0-9-]{1,30}$/ : /^ts10-[a-z0-9-]{1,30}$/;
if (!nguon) { console.error('Thiếu thư mục nguồn.'); process.exit(2); }
const thoatLt = o => typeof o === 'string' ? o.replace(/<(?=[\s−\d”])/g, '&lt;') : Array.isArray(o) ? o.map(thoatLt) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, thoatLt(v)])) : o;   // "AB < AC" ngoài công thức
const doc = f => { const d = JSON.parse(readFileSync(join(nguon, f), 'utf8')); return T9 ? thoatLt(d) : d; };
const m = { exports: {} };
new Function('module', 'exports', readFileSync(join(goc, 'vendor/katex/katex.min.js'), 'utf8'))(m, m.exports);
const katex = m.exports, bang = (a, b) => Math.abs(a - b) < 1e-6;
const THE = /^<\/?(i|b|u|br|sub|sup|table|tbody|thead|tr|th|td)( class="qtb"| (colspan|rowspan)="\d+")*\s*\/?>$/;
const ANH = /^<img src="\/de\/hinh\/((?:ts10|(?:t[678]-)?(?:gk1|gk2|ck1|ck2)|gkck|hsg9|hsg1[0-2])-[a-z0-9-]+\.png)" alt="([^"<>]+)" width="\d+">$/;
const CAM = [[/[⇒⇔→←↔∀∃∧∨]|\\(?:Long)?(?:Left|Right|left|right)+arrow\b|\\(?:iff|implies|to|forall|exists|wedge|vee|Leftrightarrow)\b/, 'dấu suy ra, tương đương hoặc kí hiệu lôgic'],
  [/\\(?:vec|overrightarrow|lim|int|log|ln|sum|binom)\b|\\begin\{(?:cases|aligned|array)\}\s*\\left\[/, 'kí hiệu cấp 3'],
  [/đạo hàm|vectơ|vec tơ|định lí côsin|định lí cosin|định lí sin(?![a-z])|tam thức|tổ hợp chập|chỉnh hợp|tích phân/i, 'kiến thức cấp 3']];
// Lời giải chỉ dùng kiến thức đến đúng khối của đề
const CAM_LOP = {6: /hằng đẳng thức|phương trình|chuyển vế|căn bậc|\\sqrt|giá trị tuyệt đối|Pythagore|đồng dạng/i, 7: /hằng đẳng thức|phương trình|Pythagore|đồng dạng|đường trung bình|tứ giác nội tiếp/i, 8: /căn thức|hệ phương trình|delta|\\Delta\s*=|tứ giác nội tiếp|\\(?:sin|cos|tan|cot)\b/i};
const LOAI = ['chinh-thuc', 'thi-thu', 'de-nghi', 'de-xuat', 'tham-khao'];
let hong = 0;
const LO_DAP_AN = /đáp án|chọn [A-D]\b|kết quả|khẳng định đúng|khẳng định sai|lời giải|hướng dẫn chấm|chấp nhận|có thể giải|giống nhau/i;   // hai phương án giống nhau thì em biết ngay cả hai đều sai
function xuatT9(ma, de, ch, tt, hinh, n, soTN, loi, nhac) {
  const nam = de.nam.replace('-', '–'), HSG = ma.startsWith('hsg'), cuaTruong = HSG ? tt.nguonBarem === 'Ban tổ chức' : tt.nguonBarem === 'Trường', tl = de.cau.filter(c => c.loai !== 'tn').reduce((t, c) => t + c.diem, 0);
  if (!/^\d{4}–\d{4}$/.test(nam) || tt.truong !== de.truong || ![HSG ? 'Ban tổ chức' : 'Trường', 'Đề xuất'].includes(tt.nguonBarem)) loi.push('tên trường, năm học hoặc nguonBarem lạ');
  if (HSG && !['trường', 'phường, xã', 'quận, huyện', 'thành phố', 'tỉnh', 'quốc gia'].includes(tt.cap)) loi.push(`cap "${tt.cap || ''}": phải là trường / phường, xã / quận, huyện / thành phố / tỉnh / quốc gia`);
  if (!HSG && tt.loaiDe && tt.loaiDe !== 'chinh-thuc') loi.push('đề Toán 6 đến 9 giữa kì, cuối kì trên web chưa có chỗ ghi loại đề này');
  console.log(`\n${ma} (${de.truong}${tt.lop ? ', Toán ' + tt.lop : ''}): ${n} câu, ${soTN} câu máy chấm, tự luận ${tl} điểm`);
  [...new Set(loi)].forEach(x => console.log('  LỖI  ' + x)); [...new Set(nhac)].forEach(x => console.log('  XEM LẠI  ' + x));
  if (loi.length) { hong++; return; }
  if (HSG) console.log(` ['${ma}', '${de.truong}', '${tt.cap}', '${nam}', ${de.min}, ${n}, ${tl}, ${cuaTruong ? 1 : 0}, '${!tt.loaiDe || tt.loaiDe === 'chinh-thuc' ? '' : tt.loaiDe}'],\n  '/de/${ma}.json',`);
  else console.log(` ['${ma}', '${de.truong}', '${nam}', '${tt.maDe || ''}', ${n}, ${tl}, ${cuaTruong ? 1 : 0}],\n  '/de/${ma}.json',`);
  if (!chep) return;
  const cau = de.cau.map((c, k) => { const g = ch.cau[k];
    // Ghi chú nhắc tới đáp án hay lời giải chỉ được hiện sau khi nộp: câu trắc nghiệm thì nối vào lời giải của câu đó, còn lại để ở ghiChuSau
    const lo = (c.ghiChu || []).filter(x => LO_DAP_AN.test(x));
    if (lo.length) {
      c = { ...c, ghiChu: c.ghiChu.filter(x => !lo.includes(x)) }; if (!c.ghiChu.length) delete c.ghiChu;
      const sau = lo.filter(x => { const i = c.loai === 'tn' ? c.tn.findIndex(q => String(q.so) === (/câu (\w+)/i.exec(x) || [])[1]) : -1; if (i < 0) return true; g.buoc[i].nd.push('<i>Lưu ý:</i> ' + x[0].toLowerCase() + x.slice(1)); return false; });
      if (sau.length) c.ghiChuSau = [...(c.ghiChuSau || []), ...sau];
    }
    return { ...c, ...(c.loai === 'tn' ? { tn: c.tn.map((q, i) => q.kieu === 'ngan' && Number.isNaN(soThat(g.buoc[i].dap)) ? { ...q, chu: true } : q) } : {}), giai: { buoc: g.buoc, luuY: g.luuY } }; });
  writeFileSync(join(goc, 'de', ma + '.json'), JSON.stringify({ id: ma, truong: de.truong, nam: de.nam, min: de.min, ghi: de.ghi, nguonDe: ch.nguonDe, cau }, null, 1) + '\n');
  for (const h of hinh) copyFileSync(join(nguon, 'de/hinh', h), join(goc, 'de/hinh', h));
}
const muc = existsSync(join(nguon, 'index.json')) ? doc('index.json') : [];
for (const f of readdirSync(join(nguon, 'de')).filter(x => x.endsWith('.json') && (!chi.length || chi.includes(x.slice(0, -5)))).sort()) {
  const ma = f.slice(0, -5), loi = [], nhac = [], hinh = new Set(), tt = { ...muc.find(x => x.ma === ma) };
  tt.tinh = String(tt.tinh || '?').replace(/^Thành phố Hồ Chí Minh$/, 'TP. Hồ Chí Minh').replace(/^Thành phố /, '');
  let de, ch;
  try { de = doc('de/' + f); ch = doc('api/_cham/' + f); } catch (e) { console.log(`\n${ma}\n  LỖI  không đọc được: ${e.message}`); hong++; continue; }
  // Câu in dạng "ghi Đúng hoặc Sai" mà nguồn để là trả lời ngắn: đổi thành hai nút bấm như các câu đúng sai khác
  if (T9) de.cau.forEach((c, k) => (c.tn || []).forEach((q, n) => { const b = ch.cau[k]?.buoc[n];
    if (q.kieu === 'ngan' && b && /^(Đúng|Sai)$/.test(b.dap) && q.hoi.length === 1) { Object.assign(q, { kieu: 'dungsai', chon: q.hoi, hoi: [], thang: [0, q.d] }); b.dap = b.dap[0]; delete b.dapKhac; } }));
  const xem = (ds, o, giai) => {
    if (!Array.isArray(ds) || !ds.length || ds.some(t => typeof t !== 'string' || !t.trim())) { loi.push(`${o}: phải là mảng chuỗi, không rỗng`); return; }
    for (const t of ds) {
      for (const the of t.replace(/\$[^$]*\$/g, '').match(/<[^>]*>?/g) || []) {
        const a = ANH.exec(the);
        if (a) { hinh.add(a[1]); if (t !== the) loi.push(`${o}: hình phải đứng riêng một đoạn`); }
        else if (!THE.test(the)) loi.push(`${o}: thẻ không cho phép ${the.slice(0, 60)}`);
      }
      if ((t.match(/\$/g) || []).length % 2) loi.push(`${o}: thiếu dấu $ ở "${t.slice(0, 50)}"`);
      else for (const [, c] of t.matchAll(/\$([^$]*)\$/g)) {
        try { katex.renderToString(c.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'), { throwOnError: true, strict: false }); } catch (e) { loi.push(`${o}: công thức hỏng ${c.slice(0, 60)}`); }
        if (/[<>]/.test(c)) loi.push(`${o}: trong công thức dùng \\lt, \\gt thay cho dấu < >`);
      }
      const camLop = giai && CAM_LOP[tt.lop]; if (camLop && camLop.test(t)) nhac.push(`${o}: quá chương trình Toán ${tt.lop}: "${camLop.exec(t)[0]}"`);
      if (giai) for (const [re, ten] of CAM) if (re.test(t)) nhac.push(`${o}: có ${ten}: "${(re.exec(t.slice(0)) || [''])[0]}"`);
    }
  };
  if (!MA.test(ma) || de.id !== ma) loi.push('mã đề không khớp tên tệp');
  if (tt.loaiDe && !LOAI.includes(tt.loaiDe)) loi.push(`loaiDe "${tt.loaiDe}": phải là ${LOAI.join(' / ')}`);
  const cuaTr = !T9 && (!!tt.truong || (tt.loaiDe && tt.loaiDe !== 'chinh-thuc'));   // đề vào 10 của trường
  if (cuaTr && (!tt.truong || !tt.loaiDe || tt.loaiDe === 'chinh-thuc')) loi.push('đề vào 10 của trường phải có truong và loaiDe (thi-thu, de-nghi, de-xuat hoặc tham-khao)');
  if (cuaTr && !tt.ghiChuBarem && !de.ghi) loi.push('đề của trường phải có ghiChuBarem, nếu không web sẽ nói thang điểm là của Sở');
  if (tt.ghiChuBarem) de.ghi = tt.ghiChuBarem;
  if (de.ghi !== undefined && (typeof de.ghi !== 'string' || /[<>$]/.test(de.ghi))) loi.push('ghi (ghi chú thang điểm) phải là chữ thường');
  if (!Number.isInteger(de.min) || (tt.phut && tt.phut !== de.min)) loi.push(`số phút: tệp đề ${de.min}, index.json ${tt.phut}`);
  if (de.cau.length !== ch.cau.length) loi.push(`số phần: đề ${de.cau.length}, chấm ${ch.cau.length}`);
  const tong = de.cau.reduce((t, c) => t + c.diem, 0);
  if (!bang(tong, 10)) (!T9 && tt.loaiDe && tt.loaiDe !== 'chinh-thuc' ? nhac : loi).push(`tổng điểm cả đề là ${tong}`);   // đề vào 10 của trường có đề in tổng khác 10, web quy về thang 10 khi lưu
  de.cau.forEach((c, k) => {
    const o = c.nhan || `Câu ${k + 1}`, g = ch.cau[k]; if (!g) return;
    if (!c.ten) loi.push(`${o}: thiếu ten`);
    if (c.nhan && !/^[\p{L}\d .,()/–-]{1,30}$/u.test(c.nhan)) loi.push(`${o}: nhan lạ`);
    if (!(c.loai === 'tn' && Array.isArray(c.de) && !c.de.length)) xem(c.de, `${o} đề`);   // có đề trắc nghiệm không in lời dẫn
    if (c.phan !== undefined) xem([c.phan], `${o} tiêu đề phần`);
    if (c.ghiChu !== undefined) xem(c.ghiChu, `${o} ghi chú`);
    if (c.ghiChuSau !== undefined) xem(c.ghiChuSau, `${o} ghi chú sau khi nộp`);
    if (c.diemDeXuat !== undefined && c.diemDeXuat !== true) loi.push(`${o}: diemDeXuat chỉ nhận true`);
    if (c.nhanCau !== undefined && c.nhanCau !== '') loi.push(`${o}: nhanCau chỉ nhận chuỗi rỗng`);
    for (const x in c) if (!['ten', 'diem', 'de', 'nhan', 'loai', 'tn', 'phan', 'ghiChu', 'diemDeXuat', 'nhanCau', ...(T9 ? ['ghiChuSau'] : [])].includes(x)) loi.push(`${o}: trường lạ ${x}`);
    const td = g.buoc.reduce((t, b) => t + b.d, 0);
    if (!bang(td, c.diem)) loi.push(`${o}: các bước cộng lại ${td}, câu ${c.diem} điểm`);
    g.buoc.forEach((b, n) => { xem(b.nd, `${o} bước ${n + 1}`, true); if (!(b.d > 0) && !(T9 && b.d === 0 && c.loai !== 'tn' && c.ghiChu)) loi.push(`${o} bước ${n + 1}: điểm ${b.d}`); if (!/^[\p{L}\d.]{1,8}$/u.test(String(b.y || (c.loai === 'tn' ? 'x' : '')))) loi.push(`${o} bước ${n + 1}: ý "${b.y}"`); });
    if (g.luuY && g.luuY.length) xem(g.luuY, `${o} lưu ý`, true); else if (c.loai !== 'tn' && !T9 && !cuaTr) loi.push(`${o}: thiếu luuY`);   // đề của trường không có hướng dẫn chấm nên luuY được để rỗng
    if (c.loai !== 'tn') return;
    if (c.tn.length !== g.buoc.length) { loi.push(`${o}: ${c.tn.length} câu hỏi nhưng ${g.buoc.length} đáp án`); return; }
    c.tn.forEach((q, n) => {
      const b = g.buoc[n], p = `${o}, câu ${q.so}`;
      if (!/^[\w.]{1,6}$/.test(String(q.so))) loi.push(`${p}: so lạ`);
      if (!(T9 && q.kieu === 'dungsai' && !q.hoi.length)) xem(q.hoi, p); if (q.dan) xem(q.dan, `${p} dữ kiện`); if (q.chon && !(T9 && q.kieu === 'ngan' && !q.chon.length)) xem(q.chon, `${p} lựa chọn`);
      if (!bang(q.d, b.d)) loi.push(`${p}: d ở đề ${q.d}, ở chấm ${b.d}`);
      if (q.kieu === 'chon' ? q.chon.length !== 4 : q.kieu === 'dungsai' && !(T9 ? [1, 2, 3, 4] : [4]).includes(q.chon.length)) loi.push(`${p}: cần 4 lựa chọn`);
      if (q.kieu === 'chon' ? !/^[ABCD]$/.test(b.dap) : q.kieu === 'dungsai' ? !/^[ĐS]( [ĐS])*$/.test(b.dap) || b.dap.split(' ').length !== q.chon.length : q.kieu === 'ngan' ? !b.dap || (!T9 && [b.dap, ...(b.dapKhac || [])].some(x => Number.isNaN(soThat(x)))) : true) loi.push(`${p}: kiểu ${q.kieu}, đáp án "${b.dap}" không hợp lệ`);
      if (q.kieu === 'dungsai' && !(Array.isArray(q.thang) && q.thang.length === q.chon.length + 1 && q.thang[0] === 0 && bang(q.thang.at(-1), q.d))) loi.push(`${p}: thang phải có ${q.chon.length + 1} số, từ 0 đến ${q.d}`);
      if (q.kieu === 'chon' && new Set(q.chon).size !== (q.chon || []).length) (T9 && q.chon.every((x, i) => x !== q.chon['ABCD'.indexOf(b.dap)] || [b.dap, ...(b.dapKhac || [])].includes('ABCD'[i])) ? nhac : loi).push(`${p}: có lựa chọn trùng nhau`);
    });
  });
  for (const h of hinh) if (!existsSync(join(nguon, 'de/hinh', h))) loi.push(`thiếu hình ${h}`);
  const soTN = de.cau.reduce((t, c) => t + (c.loai === 'tn' ? c.tn.length : 0), 0), n = soTN + de.cau.filter(c => c.loai !== 'tn').length;
  if (T9) { xuatT9(ma, de, ch, tt, hinh, n, soTN, loi, nhac); continue; }
  console.log(`\n${ma} (${tt.tinh}): ${n} câu, ${de.min} phút, ${soTN} câu trắc nghiệm`);
  [...new Set(loi)].forEach(x => console.log('  LỖI  ' + x)); [...new Set(nhac)].forEach(x => console.log('  XEM LẠI  ' + x));
  if (loi.length) { hong++; continue; }
  if (cuaTr) console.log(` ['${ma}','${tt.truong}','${String(tt.nam || '').replace('-', '–')}',${de.min},${n},${!soTN ? 0 : soTN === n ? 2 : 1},'${tt.loaiDe}'],\n  '/de/${ma}.json',`);
  else console.log(` ['${ma}','${tt.tinh}','${String(tt.nam || '').replace('-', '–')}',${de.min},${n},${!soTN ? 0 : soTN === n ? 2 : 1},${/Sở/.test(tt.nguonBarem || '') ? 1 : 0}${/không chuyên/i.test(tt.cauTruc || '') ? ",'Đề Toán không chuyên (dùng chung) của kì thi vào trường chuyên'" : ''}],\n  '/de/${ma}.json',`);
  if (!chep) continue;
  writeFileSync(join(goc, 'de', f), JSON.stringify(de, null, 1) + "\n"); writeFileSync(join(goc, 'api/_cham', f), JSON.stringify(ch, null, 1) + "\n");
  for (const h of hinh) copyFileSync(join(nguon, 'de/hinh', h), join(goc, 'de/hinh', h));
}
if (hong) { console.log(`\n${hong} đề còn lỗi, chưa chép.`); process.exitCode = 1; }
