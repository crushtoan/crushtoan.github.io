// Kiểm phần "Tự vẽ hình" (hinh3d/dung.js): node scripts/kiem-ve-hinh.mjs
// Mỗi dòng: [câu, {tên kết quả: số đúng tính sẵn bằng tay}, đoạn báo chưa hiểu (nếu có)]. Cạnh a tính với a = 1.
import {readFileSync} from 'node:fs'; import vm from 'node:vm';
globalThis.devicePixelRatio = 1;
for(const f of ['khung.js','dung.js']) vm.runInThisContext(readFileSync(new URL('../hinh3d/'+f, import.meta.url),'utf8'), {filename:f});
const r = Math.sqrt, D = 180/Math.PI;
const CAU = [
 ['Cho hình chóp S.ABCD có đáy ABCD là hình vuông cạnh a, SA vuông góc với đáy, SA = a√2. Gọi M là trung điểm của SC. Tính khoảng cách từ A đến (SBD)', {V:r(2)/3, 'd(A, (SBD))':r(.4)}],
 ['hình chóp s.abcd đáy hình vuông cạnh 4 sa vuông góc đáy sa bằng 6', {V:32}],
 ['hinh chop sabcd day la hinh vuong canh 4, sa vuong goc voi day, sa = 6, m la trung diem sc, noi bm', {V:32}],
 ['hình chóp S A B C D đáy là hình vuông cạnh bằng bốn S A vuông góc với đáy S A bằng năm M là trung điểm của S C N là trung điểm của S D', {V:80/3}],
 ['Hình chóp ét a bê xê có ét a vuông góc với đáy, đáy là tam giác đều cạnh hai a, ét a bằng ba a', {V:r(3)}],
 ['hình chóp S.ABC có đáy là tam giác vuông tại B, AB = 3, BC = 4, SA vuông góc với (ABC), góc giữa SC và (ABC) bằng 45 độ', {V:10}],
 ['hình chóp tứ giác đều S.ABCD cạnh đáy a, góc giữa mặt bên và đáy bằng 60 độ, tính thể tích', {V:r(3)/6}],
 ['hình chóp tứ giác đều S.ABCD có cạnh đáy bằng 2a, cạnh bên bằng 3a, tính góc giữa cạnh bên SA và mặt đáy', {V:4/3*r(7), 'Góc giữa SA và đáy':Math.acos(r(2)/3)*D}],
 ['tứ diện đều ABCD cạnh 6, mặt cầu ngoại tiếp', {V:216/6/r(2), 'Bán kính mặt cầu ngoại tiếp':6*r(6)/4}],
 ['tứ diện đều ABCD cạnh a, tính khoảng cách giữa AB và CD', {'d(AB, CD)':1/r(2)}],
 ["hình lập phương ABCD.A'B'C'D' cạnh 4, M là trung điểm AB, N là trung điểm của B'C', thiết diện của hình lập phương cắt bởi mặt phẳng (MNC)", {V:64}],
 ["hình lập phương ABCD.A'B'C'D' cạnh a, mặt phẳng (A'BD) và góc giữa (A'BD) và (ABCD), khoảng cách giữa BD và A'C", {'Góc giữa (A′BD) và (ABCD)':Math.atan(r(2))*D, "d(BD, A′C)":1/r(6)}],
 ["hình hộp chữ nhật ABCD.A'B'C'D' có AB = 3, AD = 4, AA' = 5. Tính góc giữa A'C và (ABCD)", {V:60, 'Góc giữa A′C và (ABCD)':45}],
 ["lăng trụ đứng ABC.A'B'C' có đáy là tam giác vuông cân tại A, AB = a, góc giữa A'B và đáy bằng 60 độ, khoảng cách giữa AA' và BC", {V:r(3)/2, "d(AA′, BC)":r(2)/2}],
 ["lăng trụ tam giác đều ABC.A'B'C' tất cả các cạnh bằng a", {V:r(3)/4}],
 ["lăng trụ tam giác đều ABC.A'B'C' có cạnh đáy bằng a, góc giữa (A'BC) và (ABC) bằng 60 độ", {V:3*r(3)/8}],
 ['Cho hình chóp S.ABCD có đáy là hình vuông cạnh a, tam giác SAB đều và nằm trong mặt phẳng vuông góc với đáy. Tính khoảng cách từ A đến (SCD)', {V:r(3)/6, 'd(A, (SCD))':r(21)/7}],
 ['hình chóp S.ABC có đáy là tam giác vuông cân tại B, AB = a, tam giác SAC cân tại S và nằm trong mặt phẳng vuông góc với đáy, SB tạo với đáy góc 60 độ', {V:r(6)/12}],
 ['hình nón bán kính đáy 3 chiều cao 4', {V:12*Math.PI, 'Đường sinh':5}], ['hình nón đỉnh S tâm đáy O bán kính 3 đường sinh 5', {V:12*Math.PI}], ['hình nón có góc ở đỉnh bằng 60 độ, bán kính đáy a', {V:Math.PI*r(3)/3}],
 ['hình trụ bán kính 2 cao 5 thiết diện qua trục', {V:20*Math.PI, 'Thiết diện qua trục':20}], ['mặt cầu tâm O bán kính 3', {V:36*Math.PI}],
 ['Trong không gian Oxyz cho A(1;2;3), B(-1;0;2), C(3;1;0) và mặt phẳng (P): 2x - y + 2z - 3 = 0', {'Diện tích tam giác ABC':r(125)/2}],
 ['Oxyz, cho A(1;2;3) và mặt phẳng (P): x + 2y - 2z + 4 = 0. Tính khoảng cách từ A đến (P)', {'d(A, (P))':1}],
 ['mặt cầu tâm I(1;2;3) bán kính 2', {'Bán kính':2}],
 ['hình chóp S.ABCD đáy là hình thang vuông tại A và B, AB = BC = a, AD = 2a, SA vuông góc với đáy, SA = a. Tính góc giữa (SCD) và (ABCD)', {V:.5, 'Góc giữa (SCD) và (ABCD)':Math.atan(1/r(2))*D}],
 ['hình chóp S.ABCD đáy là hình thang vuông tại A và D, AB = 2CD, AD = DC = a, SA vuông góc đáy, SA = a', {V:.5}],
 ['hình chóp S.ABCD đáy là hình thoi cạnh a, góc BAD = 60 độ, SO vuông góc đáy, SO = a, O là tâm của đáy', {V:r(3)/6}],
 ['hình chóp S.ABCD đáy hình bình hành, M thuộc SC sao cho SM = 2MC, mặt phẳng (ABM) cắt hình chóp', {}],
 ['tứ diện OABC có OA, OB, OC đôi một vuông góc, OA = 1, OB = 2, OC = 3, khoảng cách từ O đến (ABC)', {V:1, 'd(O, (ABC))':6/7}],
 ['hình chóp S.ABC có SA = SB = SC = 5, đáy là tam giác đều cạnh 6', {V:3*r(3)*r(13)}],
 ['hình chóp S.ABCD đáy hình chữ nhật AB = 3, BC = 4, SA = SB = SC = SD = 6', {V:4*r(36-6.25)}],
 ['hình chóp SABC có SA vuông góc đáy, tam giác ABC đều cạnh 2a, SA = 3a, kẻ AH vuông góc SB tại H, tính độ dài AH', {V:r(3), AH:6/r(13)}],
 ['hình chóp S.ABCD đáy hình vuông cạnh 4, (SAB) và (SAD) cùng vuông góc với đáy, SC tạo với đáy góc 45 độ', {V:64*r(2)/3}],
 ['hình chóp S.ABC, M là trung điểm AB, mặt phẳng qua M song song với BC và SA cắt hình chóp', {}],
 ['hình lập phương', {V:64}], ['cái hộp dài 5 rộng 3 cao 2', {V:30}], ['hình hộp chữ nhật kích thước 3, 4, 5', {V:60}],
 ["lăng trụ ABC.A'B'C' đáy tam giác đều cạnh 2, hình chiếu của A' lên (ABC) là trung điểm của BC, AA' = 3", {V:r(3)*r(6)}],
 ['hình chóp S.ABCD đáy là hình vuông cạnh 4, SA vuông góc đáy, SA = 4, góc giữa SB và AC, nối BD, AC cắt BD tại O, khoảng cách giữa SC và BD', {V:64/3, 'Góc giữa SB và AC':60, 'd(SC, BD)':4/r(6)}],
 ['hình chóp lục giác đều cạnh đáy 2 cạnh bên 5', {V:2*r(3)*r(21)}], ['kim tự tháp đáy hình vuông cạnh 230 cao 147', {V:230*230*49}],
 ['hình chóp S.ABC có đáy là tam giác đều cạnh a, SA vuông góc với đáy, góc giữa SB và (ABC) bằng 60°, G là trọng tâm tam giác SBC, mặt phẳng đi qua G song song với (ABC)', {V:1/4}],
 ['tam giác ABC vuông tại A có AB = 3, AC = 4', {'Diện tích':6}],
 ['hình chóp S.ABCD đáy hình chữ nhật AB = a, AD = a√3, SA vuông góc đáy, SC tạo với (SAB) góc 30 độ', {V:r(3)*r(8)/3}],
 ['hình chóp S.ABCD đáy hình vuông cạnh a, SA vuông góc đáy, thể tích bằng 9, SA = 2a, a = 3', {V:18}],
 ['Trong không gian với hệ trục Oxyz, cho tứ diện ABCD với A(1;0;0), B(0;2;0), C(0;0;3), D(1;2;3)', {'Thể tích tứ diện ABCD':2}],
 ['Cho khối chóp S.ABCD có đáy là hình vuông cạnh 2a. Biết SA ⊥ (ABCD) và SC tạo với mặt phẳng (SAB) một góc 30°. Gọi E, F lần lượt là trung điểm của SB, SD. Tính góc giữa (AEF) và (ABCD)', {V:8*r(2)/3, 'Góc giữa (AEF) và (ABCD)':Math.atan(2)*D}],
 ['một cái hộp hình lập phương cạnh 2', {V:8}], ['hình chóp S.ABCD có đáy là hình vuông tâm O cạnh a, SO vuông góc với đáy, SO = a√3', {V:r(3)/3}],
 ["cho hình lăng trụ đứng ABC.A'B'C' có AB = a, AC = 2a, góc BAC = 120 độ, AA' = 2a√5. Gọi M là trung điểm CC'. Tính khoảng cách từ A đến (A'BM)", {'d(A, (A′BM))':r(5)/3}],
 ['mặt cầu (S) có phương trình (x-1)^2 + (y+2)^2 + z^2 = 9', {'Bán kính':3}],
 ['hình chóp S.ABCD đáy hình vuông cạnh 2, SA vuông góc đáy, SA = 2. Gọi M, N, P lần lượt là trung điểm của AB, AD, SC. Tìm thiết diện của hình chóp cắt bởi mặt phẳng (MNP)', {'Diện tích hình cắt':r(3)}],
 ['vẽ hình vuông ABCD cạnh 3 rồi lấy S sao cho SA vuông góc với ABCD và SA = 4', {V:12}],
 ['tam giác ABC vuông tại A, AB = 3, AC = 4, đường thẳng d vuông góc mặt phẳng (ABC) tại A', {'Diện tích':6}],
 ['hình chóp S.ABCD đáy là hình vuông cạnh a, SA vuông góc với đáy, SB = a√5, kẻ AH vuông góc với SD, H thuộc SD, tính độ dài AH', {V:2/3, AH:2/r(5)}],
 ['Cho hình chóp S.ABCD có đáy là hình vuông cạnh a, SA ⊥ (ABCD), SA = a. Tính số đo góc nhị diện [S, BC, A] và góc nhị diện [B, SC, D]', {'Góc nhị diện [S, BC, A]':45, 'Góc nhị diện [B, SC, D]':120}],
 ['Cho hình chóp S.ABCD có đáy ABCD là hình bình hành tâm O (hình dưới). Giao tuyến của hai mặt phẳng (SAB) và (SCD) là đường thẳng nào sau đây?', {}],
 ['Cho hình chóp S.ABC. Gọi G, H lần lượt là trọng tâm các tam giác ABC và SAB. Chứng minh rằng đường thẳng GH song song với mặt phẳng (SBC)', {}],
 ['Cho hình chóp S.ABCD đáy hình vuông cạnh 3, SA vuông góc với mặt đáy (ABCD), SA = 5. M là điểm thuộc cạnh SA sao cho 2SM = 3MA. Tính độ dài SM', {SM:3}],
 ["Cho hình hộp chữ nhật ABCD.A'B'C'D' (hình dưới). Gọi G là trọng tâm của tam giác ABC.", {}],
 ['Cho hình chóp S.ABCD có đáy là hình bình hành. Trên cạnh SC lấy điểm M sao cho SM = 2MC. Mặt phẳng (ABM) cắt cạnh SD tại N', {}],
 ['Cho hình chóp S.ABC có SA⊥(ABC), SA = a và SB = 2a. Tính góc giữa đường thẳng SB và mặt phẳng (ABC)', {'Góc giữa SB và (ABC)':30}],
 ['hình chóp S.ABCD có đáy ABCD là hình thoi với ABC = 60° và AB = 2. Biết rằng hình chiếu vuông góc của S trên mặt phẳng (ABCD) là trọng tâm H của tam giác ABC và SH = √3. Tính khoảng cách giữa hai đường thẳng AC và SD', {V:2, 'd(AC, SD)':3*r(3)/5}],
 ['vẽ con mèo', null, 1], ['hình chóp S.ABCD đáy hình vuông cạnh 2 sơn màu tím than', {}, 1],
];
let sai = 0, n = 0; const bao = (c,...x) => { sai++; console.log('SAI:', c, '\n    ', ...x); };
for(const [c,kq,chua] of CAU){ const d = H3.dung(c); if(kq===null){ n++; if(!d.loi) bao(c,'phải báo không hiểu'); continue; } if(d.loi){ bao(c,d.loi,d.e&&d.e.stack.split('\n').slice(0,2).join(' ').slice(0,300)); continue; }
  const g = new H3.Gio(0); g.R = d.bai.R; d.bai.ve(g,{}); if(g.net.some(e=>e.ds.flat().some(x=>!isFinite(x))) || !isFinite(d.bai.R)) bao(c,'có toạ độ hỏng');
  for(const k in kq){ n++; const t = k==='V'?'Thể tích':k, q = d.tho.find(x=>x[0]===t); if(!q || !(Math.abs(q[1]-kq[k])<=1e-6*Math.max(1,Math.abs(kq[k])))) bao(c,t,'ra',q&&q[1],'phải là',kq[k]); }
  if(!!d.chuaHieu.length!==!!chua) bao(c,'chưa hiểu:',d.chuaHieu); if(d.lech.length && !/thể tích bằng 9/.test(c)) bao(c,'lệch:',d.lech); }
// Kéo thanh số thì hình vẫn dựng được
for(const [c,kq] of CAU){ if(!kq) continue; const d = H3.dung(c); if(d.loi) continue; for(const t of d.bai.ts){ n++; const e = H3.dung(c,{[t.k]:t.dau*1.02}); if(e.loi) bao(c,'kéo',t.ten,e.loi); } }
console.log(sai ? `${sai} chỗ sai / ${n}` : `Đúng hết: ${CAU.length} câu, ${n} lần so.`); process.exitCode = sai ? 1 : 0;
