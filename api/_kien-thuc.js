// Giúp Crush giải đúng kiến thức học sinh đã học đến lúc hỏi:
// 1. Tự biết đang ở kì nào theo ngày hỏi (giờ Việt Nam), lặp lại mỗi năm học.
// 2. Chọn vài "thẻ phương pháp" trong thư mục the-phuong-phap/ hợp với câu hỏi, đưa cho AI đọc trước khi giải.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Mốc đổi kì, dạng tháng * 100 + ngày. Từ 1/6 đến hết 20/1 năm sau là kì 1 (hè nhiều học sinh học trước kì 1 của lớp sắp lên); từ 21/1 đến hết 31/5 là kì 2.
const DAU_KI_1 = 601, HET_KI_1 = 120;
const MAX_THE = 2;              // số thẻ tối đa đưa vào một câu hỏi (thẻ dài làm tốn lượt AI miễn phí)
const MAX_KI_TU_THE = 2200;     // mỗi thẻ dài tối đa chừng này kí tự
const MAX_KI_TU_ANH = 5000;     // hỏi bằng ảnh: tổng độ dài danh sách thẻ rút gọn
const DIEM_KHOP = 0.7;          // câu hỏi phải có ít nhất 70% từ khoá của một cụm "Nhận ra khi đề có"

// Theo SGK Kết nối tri thức. [kì 1, kì 2]
const CHUONG_TRINH = {
  10: ['mệnh đề, tập hợp; bất phương trình và hệ bất phương trình bậc nhất hai ẩn; hệ thức lượng trong tam giác; vectơ (tổng, hiệu, tích với một số, toạ độ của vectơ, tích vô hướng); số đặc trưng của mẫu số liệu không ghép nhóm',
    'hàm số bậc hai, dấu của tam thức bậc hai, phương trình quy về bậc hai; phương pháp toạ độ trong mặt phẳng (phương trình đường thẳng, góc và khoảng cách, đường tròn, ba đường conic); quy tắc đếm, hoán vị, chỉnh hợp, tổ hợp, nhị thức Newton; xác suất cổ điển'],
  11: ['hàm số lượng giác, phương trình lượng giác; dãy số, cấp số cộng, cấp số nhân; số trung bình, trung vị, tứ phân vị, mốt của mẫu số liệu ghép nhóm; quan hệ song song trong không gian; giới hạn, hàm số liên tục',
    'luỹ thừa, hàm số mũ, lôgarit; quan hệ vuông góc trong không gian (góc, khoảng cách, thể tích); quy tắc cộng và nhân xác suất; đạo hàm'],
  12: ['ứng dụng đạo hàm để khảo sát hàm số; vectơ và hệ trục toạ độ trong không gian, tích vô hướng; khoảng biến thiên, khoảng tứ phân vị, phương sai, độ lệch chuẩn của mẫu số liệu ghép nhóm',
    'nguyên hàm, tích phân; phương pháp toạ độ trong không gian (tích có hướng, phương trình mặt phẳng, đường thẳng, mặt cầu); xác suất có điều kiện, công thức Bayes'],
};

// Quy tắc, kí hiệu riêng của SGK Việt Nam mà AI hay làm theo kiểu nước ngoài. Lớp trên dùng cả quy tắc của lớp dưới.
const QUY_UOC = {
  0: String.raw`- Dùng từ của SGK: tập xác định, đồng biến, nghịch biến, giá trị cực đại, giá trị cực tiểu, tích của một số với một vectơ. Hàm số đồng biến trên các khoảng $(a;b)$ và $(c;d)$, không dùng dấu $\cup$.
- Kí hiệu: $C_n^k$, $A_n^k$; toạ độ $(a;b)$ và khoảng $(a;b)$ dùng dấu chấm phẩy; $\overrightarrow{AB}$; số thập phân dùng dấu phẩy.
- Câu trắc nghiệm: so đáp số với từng phương án rồi mới chọn. Có phương án "gần giống" thì xem lại quy tắc ở dưới.
- Học sinh có thể hiểu nhầm hoặc hỏi gài: tự tính lại từ đề rồi mới trả lời, đừng hùa theo.`,
  10: String.raw`- Quy tròn số gần đúng $a$ với độ chính xác $d$: xem chữ số khác 0 đầu tiên của $d$ ở hàng nào thì quy tròn $a$ đến hàng LỚN HƠN LIỀN KỀ, không quy tròn đến chính hàng đó. $d=0,04$ hay $0,01$ (hàng phần trăm) thì quy tròn đến hàng phần mười: $24,568\approx 24,6$. $d=300$ (hàng trăm) thì quy tròn đến hàng nghìn: $11251900\approx 11252000$.
- Tứ phân vị (không ghép nhóm): sắp xếp tăng dần, $Q_2$ là trung vị; $Q_1$, $Q_3$ là trung vị của nửa trái, nửa phải; $n$ lẻ thì KHÔNG tính $Q_2$ vào hai nửa.
- Phương sai chia cho $n$ (không phải $n-1$). Giá trị bất thường: nhỏ hơn $Q_1-1,5\Delta_Q$ hoặc lớn hơn $Q_3+1,5\Delta_Q$.
- Mệnh đề $P\Rightarrow Q$ chỉ sai khi $P$ đúng, $Q$ sai. $0\in\mathbb{N}$.`,
  11: String.raw`- Mẫu số liệu ghép nhóm: số trung bình dùng giá trị đại diện (giữa nhóm). $Q_r$ ($r=1,2,3$) thuộc nhóm $[a;b)$ đầu tiên có tần số tích luỹ $\ge \frac{rn}{4}$: $Q_r=a+\frac{\frac{rn}{4}-C}{m}(b-a)$, $C$ là tổng tần số các nhóm trước, $m$ là tần số nhóm đó. Mốt: $M_o=a+\frac{m_0-m_-}{(m_0-m_-)+(m_0-m_+)}(b-a)$ với nhóm có tần số lớn nhất $m_0$ và hai nhóm kề.
- Nghiệm phương trình lượng giác viết kèm $k\in\mathbb{Z}$. $\log x$ là lôgarit cơ số 10, $\ln x$ là cơ số $e$.`,
  12: String.raw`- Mẫu số liệu ghép nhóm: khoảng biến thiên bằng đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu (chỉ tính nhóm có tần số khác 0); phương sai chia cho $n$.
- Cực trị: $y'$ đổi dấu từ $+$ sang $-$ là cực ĐẠI, từ $-$ sang $+$ là cực TIỂU; luôn xác định theo dấu $y'$, không theo giá trị lớn hay nhỏ. Hàm $y=\frac{ax^2+bx+c}{mx+n}$ có hai cực trị thì giá trị cực đại NHỎ HƠN giá trị cực tiểu, vì hai điểm nằm ở hai nhánh của đồ thị; hàm bậc ba thì cực đại lớn hơn cực tiểu.`,
};

/* ---------- Khối và kì ---------- */
export function kiTheoNgay(luc = Date.now()) {
  const d = new Date(luc + 7 * 3600e3), ngay = (d.getUTCMonth() + 1) * 100 + d.getUTCDate();
  return ngay >= DAU_KI_1 || ngay <= HET_KI_1 ? 1 : 2;
}

// Học sinh nói rõ trong câu hỏi, ví dụ "toán 10", "lớp 11", "ôn cuối kì 1". Bỏ qua tên lớp và sĩ số trong đề ("lớp 10A", "lớp 12 có 40 bạn").
const RE_KHOI = /(?:lớp|toán|khối)\s*(10|11|12)(?![\p{L}\d])(?!\s*(?:có|gồm|học sinh|bạn|em|nhóm)(?!\p{L}))/iu;
const RE_KI = /(?<!\p{L}|chu )(?:học kì|học kỳ|kì|kỳ|hk|ck|gk)\s*(1|2|ii|i)(?![\p{L}\d])/iu;
// Ôn thi tốt nghiệp, đánh giá năng lực thì cần kiến thức cả lớp 12, kể cả trong tháng 6.
const RE_THI_12 = /tốt nghiệp|thpt\s*(?:qg|quốc gia)|đánh giá năng lực|(?<!\p{L})(?:tnthpt|đgnl|đgtd|hsa)(?!\p{L})/iu;
function hsNoi(messages, re) {
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i].role === 'user' && messages[i].content.match(re);
    if (m) return m[1].toLowerCase();
  }
  return null;
}

/* ---------- Đọc thẻ ---------- */
const MUC = [['meta', 'khối, kì'], ['nhan', 'nhận ra'], ['dung', 'kiến thức được dùng'], ['cach', 'cách giải'], ['khong', 'không dùng'], ['mau', 'bài mẫu'], ['loi', 'lỗi hay gặp']];
const TEN_MUC = { dung: 'Kiến thức được dùng', cach: 'Cách giải', khong: 'KHÔNG dùng', mau: 'Bài mẫu', loi: 'Lỗi hay gặp' };

export function docThe(md) {
  const ds = [];
  for (const khuc of md.normalize('NFC').replace(/\r/g, '').replace(/<!--[\s\S]*?-->/g, '').split(/^#{2,4}\s+/m).slice(1)) {
    const dong = khuc.split('\n'), the = { ten: dong.shift().replace(/[*[\]]/g, '').trim() };
    let muc = null;
    for (const d of dong) {
      const m = d.match(/^\s*(?:[-*•]\s+)?\**([^:*]{3,40}?)\**\s*:\**\s*(.*)$/u);
      const k = m && MUC.find(([, dau]) => m[1].trim().toLowerCase().replace('kỳ', 'kì').startsWith(dau));
      if (k) { muc = k[0]; the[muc] = m[2]; } else if (muc && d.trim()) the[muc] += '\n' + d.trimEnd();
    }
    const meta = (the.meta || '').toLowerCase();
    the.khoi = Number((meta.match(/(?<!\d)(10|11|12)(?!\d)/) || [])[1]);
    const ki = (meta.match(/k[ìỳ]\s*(1|2|ii|i)(?![\p{L}\d])/u) || [])[1];
    the.ki = !ki ? 0 : ki === '1' || ki === 'i' ? 1 : 2;
    // Thẻ thiếu mục chính hoặc còn ghi "CẦN THẦY KIỂM TRA" thì chưa cho Crush dùng.
    if (the.khoi && the.ki && the.nhan && the.cach && !/cần thầy kiểm tra/i.test(khuc)) ds.push(the);
    else if (the.meta) console.warn('Bỏ qua thẻ chưa đủ:', the.ten);
  }
  return ds;
}

let KHO = null;
export function khoThe() {
  if (KHO) return KHO;
  const dir = join(process.cwd(), 'the-phuong-phap');
  try { KHO = readdirSync(dir).filter(f => f.endsWith('.md')).sort().flatMap(f => docThe(readFileSync(join(dir, f), 'utf8'))); }
  catch (e) { console.error('Không đọc được thẻ phương pháp:', e.message); KHO = []; }
  return KHO;
}

/* ---------- Chọn thẻ ---------- */
const BO_QUA = new Set('cua va voi la co cho cac mot nhung the thi tai tren trong duoc hay hoac tim tinh biet khi de bai diem duong thang'.split(' '));
// Đưa về dạng không dấu; tên đoạn (AB, CD) và tên trục (Ox, trục hoành) thành từ chung để đổi tên điểm vẫn khớp.
export function tuKhoa(s) {
  return new Set(s.normalize('NFC')
    .replace(/\\(?:overrightarrow|vec|widehat|text|mathrm|left|right)/g, ' ')
    .replace(/(?<!\p{L})O[xyz](?!\p{L})|trục\s+(?:hoành|tung)/gu, ' truc ')
    .replace(/(?<!\p{L})[A-Z]{2}(?!\p{L})/gu, ' doan ')
    .toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd')
    .split(/[^a-z0-9]+/).filter(w => w.length > 1 && !BO_QUA.has(w)));
}
function diem(the, cau) {
  let cao = 0;
  for (const cum of [the.ten, ...the.nhan.split(/[;\n"“”]|,\s*(?=["“])/)]) {
    const tu = [...tuKhoa(cum)];
    if (tu.length < 2) continue;                       // cụm quá chung chung thì không tính
    const trung = tu.filter(w => cau.has(w)).length;
    if (trung / tu.length >= DIEM_KHOP) cao = Math.max(cao, trung / tu.length + trung / 100);
  }
  return cao;
}
const bac = t => t.khoi * 2 + t.ki;

export function chonThe(kho, { khoi, ki }, cacCau) {
  // Chỉ xét thẻ học sinh đã học tới. Cùng một dạng có nhiều thẻ thì lấy thẻ của kì mới nhất.
  const moi = new Map();
  for (const t of kho) {
    if (khoi ? bac(t) > khoi * 2 + ki : t.ki > ki) continue;
    const k = khoi ? t.ten.toLowerCase() : t.khoi + t.ten.toLowerCase(), cu = moi.get(k);
    if (!cu || bac(t) > bac(cu)) moi.set(k, t);
  }
  const ds = [...moi.values()];
  for (const c of cacCau) {
    const tu = tuKhoa(c);
    const hop = ds.map(t => [diem(t, tu), t]).filter(x => x[0]).sort((a, b) => b[0] - a[0]);
    if (hop.length) return { hop: hop.slice(0, MAX_THE).map(x => x[1]), ds };
  }
  return { hop: [], ds };
}

function vietThe(t, { khoi, ki }, gon) {
  // Học sinh đã học qua kì của thẻ thì mục "Không dùng" không còn đúng nữa, nên bỏ đi.
  const cu = khoi ? bac(t) < khoi * 2 + ki : t.ki < ki;
  const muc = (gon ? ['cach', 'khong'] : ['dung', 'cach', 'khong', 'mau', 'loi']).filter(k => t[k] && !(k === 'khong' && cu));
  return (`[${t.ten} | Toán ${t.khoi}, kì ${t.ki}]\n` + muc.map(k => `${TEN_MUC[k]}: ${t[k].trim()}`).join('\n')).slice(0, MAX_KI_TU_THE);
}

/* ---------- Lời dặn thêm cho AI ---------- */
// hoc: { khoi, ki, de } từ trang web. ki chỉ có khi đang xem lại một đề, hoặc khi học sinh đã học xong lớp 12; de là nội dung câu đang xem lại.
export function loiDanKienThuc(hoc, messages, luc = Date.now(), kho = khoThe()) {
  const h = hoc && typeof hoc === 'object' ? hoc : {};
  const noiKhoi = Number(hsNoi(messages, RE_KHOI)), noiKi = hsNoi(messages, RE_KI);
  const thi12 = messages.some(m => m.role === 'user' && RE_THI_12.test(m.content));
  const khoi = noiKhoi || (thi12 ? 12 : 0) || ([10, 11, 12].includes(h.khoi) ? h.khoi : null);
  const ki = noiKi ? (noiKi === '1' || noiKi === 'i' ? 1 : 2) : thi12 && khoi === 12 ? 2 : [1, 2].includes(h.ki) ? h.ki : kiTheoNgay(luc);
  const muc = { khoi, ki };

  const s = ['MỨC KIẾN THỨC CỦA HỌC SINH (bắt buộc tuân theo)'];
  if (khoi) {
    s.push(`Học sinh đang học Toán ${khoi}, ${ki === 1 ? 'kì 1' : 'kì 2'}.`);
    if (khoi > 10) s.push(`Đã học: toàn bộ Toán ${khoi === 11 ? '10' : '10 và 11'}.`);
    s.push(`Toán ${khoi} kì 1 (đã hoặc đang học): ${CHUONG_TRINH[khoi][0]}.`);
    s.push(`Toán ${khoi} kì 2 (${ki === 1 ? 'CHƯA học' : 'đã hoặc đang học'}): ${CHUONG_TRINH[khoi][1]}.`);
    if (khoi < 12) s.push(`CHƯA học: mọi kiến thức của Toán ${khoi === 10 ? '11 và 12' : '12'}.`);
  } else {
    s.push(`Chưa biết học sinh học lớp mấy, chỉ biết đang ở ${ki === 1 ? 'kì 1' : 'kì 2'}. Tự đoán lớp theo nội dung bài. Nếu một dạng có ở nhiều lớp thì giải theo lớp thấp nhất.`);
    for (const k of [10, 11, 12]) s.push(`Toán ${k} ${ki === 1 ? `kì 1: ${CHUONG_TRINH[k][0]}. Kì 2 (CHƯA học): ${CHUONG_TRINH[k][1]}` : `cả năm: ${CHUONG_TRINH[k].join('; ')}`}.`);
  }
  s.push('Chỉ giải bằng kiến thức đã học. Nếu có nhiều cách, chọn cách theo kiến thức đã học, không nhắc tới cách chưa học. Chỉ khi chắc chắn bài không thể giải bằng kiến thức đã học thì nói rõ phần đó học ở kì nào, lớp nào, rồi hỏi học sinh có muốn xem trước không; học sinh đồng ý thì mới giải.');

  s.push('', 'QUY TẮC CỦA SGK VIỆT NAM (bắt buộc, kể cả khi khác cách quen dùng ở nước ngoài)', ...Object.entries(QUY_UOC).filter(([k]) => Number(k) <= (khoi || 12)).map(x => x[1]));

  // Tìm thẻ theo câu mới nhất trước, không thấy thì lùi dần về các lượt trước ("tớ chưa hiểu", hoặc đề Crush đã chép lại từ ảnh).
  const gan = messages.slice(-6).reverse(), anhMoi = !!messages[messages.length - 1]?.image;
  const cau = anhMoi ? [gan[0].content] : [...gan.map(m => m.content), ...(typeof h.de === 'string' ? [h.de.slice(0, 2000)] : [])];
  const { hop, ds } = chonThe(kho, muc, cau);
  if (hop.length) {
    s.push('', 'THẺ PHƯƠNG PHÁP của thầy giáo. Nếu bài đúng dạng của thẻ thì PHẢI giải theo "Cách giải" của thẻ, trình bày giống bài mẫu, thay số của đề. Không đúng dạng thì bỏ qua thẻ. Không nhắc tới chữ "thẻ" với học sinh.');
    s.push(...hop.map(t => vietThe(t, muc)));
  } else if (anhMoi && ds.length) {
    // Đề nằm trong ảnh nên chưa biết dạng nào: đưa danh sách rút gọn, ưu tiên đúng khối đang học.
    const gon = []; let dai = 0;
    for (const t of ds.slice().sort((a, b) => bac(b) - bac(a))) {
      const v = vietThe(t, muc, true);
      if (dai + v.length > MAX_KI_TU_ANH) break;
      gon.push(v); dai += v.length;
    }
    s.push('', 'CÁC DẠNG THẦY GIÁO ĐÃ DẠY CÁCH GIẢI. Đọc đề trong ảnh, nếu đúng một dạng dưới đây thì PHẢI giải theo cách đó. Không đúng dạng nào thì bỏ qua. Không nhắc tới danh sách này với học sinh.', ...gon);
  }
  return s.join('\n');
}
