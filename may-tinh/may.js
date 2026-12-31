/* MH-10, máy tính của lớp thầy Minh Hoàng: phần giao diện và phím bấm. Phần tính toán ở tinh.js.
   Phím xếp theo thói quen của học sinh dùng máy cầm tay có màn hình viết công thức tự nhiên; mã, hình và chữ đều tự viết.
   window.MayTinh.gan(el): vẽ máy vào el (gọi lại với el khác thì máy chuyển sang đó, giữ nguyên phép tính đang gõ). */
window.MayTinh = (() => {
'use strict';
const L = window.MayTinhLoi, KHO = 'mh10', {R, Q, O, add, sub, mul, div, sq, sqrt, mag, dot, cross, vec} = L;
const BANG_LOI = {'Math ERROR':'Phép tính không có nghĩa hoặc số quá lớn. Ví dụ chia cho 0, căn số âm.','Syntax ERROR':'Biểu thức gõ thiếu hoặc sai.','Dimension ERROR':'Cỡ ma trận hoặc vectơ không khớp, hoặc chưa nhập.','Argument ERROR':'Số đưa vào không hợp với phép này.',"Can't Solve":'Không tìm được nghiệm gần số bắt đầu. Thử số bắt đầu khác.','Time Out':'Phép tính này quá lâu.','Stack ERROR':'Biểu thức lồng quá nhiều lớp.'};
const MAU = [['xanh','Xanh biển'],['hong','Hồng'],['bacha','Bạc hà'],['tim','Tím'],['den','Đen']];

/* ---------- Bộ nhớ ---------- */
const goc = () => ({don:'D', so:['Norm',2], phay:',', mau:'xanh', cuc:false, che:'tinh', co:10, bien:{}, mt:{}, ans:O, preans:O, su:[]});
let m = goc();
try{ const o = JSON.parse(localStorage.getItem(KHO)); if(o){ const so = v => v ? L.lay(v) : O, nhom = b => Object.fromEntries(Object.entries(b||{}).map(([k,v])=>[k,L.lay(v)])); m = {...m, ...o, bien:nhom(o.bien), mt:nhom(o.mt), ans:so(o.ans), preans:so(o.preans)}; } }catch(e){ m = goc(); }
const luu = () => { try{ const nhom = b => Object.fromEntries(Object.entries(b).map(([k,v])=>[k,L.cat(v)])); localStorage.setItem(KHO, JSON.stringify({...m, bien:nhom(m.bien), mt:nhom(m.mt), ans:L.cat(m.ans), preans:L.cat(m.preans), su:m.su.slice(-30)})); }catch(e){} };
const may = () => { L.PHAY.v = m.phay; return {...m, phuc:m.che==='phuc', tron:x=>m.so[0]==='Fix' ? x.toFixed(m.so[1]) : m.so[0]==='Sci' ? x.toExponential(m.so[1]-1) : x.toPrecision(10)}; };
const viet = (v,k) => L.viet(v,may(),k);

/* ---------- Ô gõ công thức ----------
   Dòng là mảng phím, khuôn (phân số, căn…) chứa dòng con. Con trỏ là {r: dòng, i: vị trí}. */
let ed = {row:[], cur:null}, chen = false, lui = null;
const moi = (row=[]) => { ed = {row, cur:{r:row, i:row.length}}; };
moi();
const SO_O = {frac:2, mix:3, sqrt:1, root:2, pow:1, logb:2, abs:1, int:3, diff:2, sum:3, prod:3};   // số ô trống của mỗi khuôn
const K = (t,...a) => ({t, a:Array.from({length:SO_O[t]},(_,i)=>a[i]||[])});
const chep = r => JSON.parse(JSON.stringify(r));
const dau = {tren:{frac:{1:0},mix:{2:1},int:{0:2,1:0},sum:{0:2,1:0},prod:{0:2,1:0}}, duoi:{frac:{0:1},mix:{1:2},int:{0:1,2:0},sum:{0:1,2:0},prod:{0:1,2:0}}};
function viTri(){ const ds = []; const di = r => { r.forEach((t,i)=>{ ds.push({r,i}); if(typeof t==='object') t.a.forEach(di); }); ds.push({r,i:r.length}); }; di(ed.row); return ds; }
function cha(r){ const tim = p => { for(let i=0;i<p.length;i++) if(typeof p[i]==='object') for(let k=0;k<p[i].a.length;k++){ if(p[i].a[k]===r) return {r:p, i, k, t:p[i]}; const c = tim(p[i].a[k]); if(c) return c; } return null; }; return tim(ed.row); }
function buoc(d){ const ds = viTri(), c = ed.cur, i = ds.findIndex(p=>p.r===c.r && p.i===c.i); ed.cur = ds[(i+d+ds.length)%ds.length]; }
function lenXuong(h){ let r = ed.cur.r; for(;;){ const c = cha(r); if(!c) return false; const k = (dau[h][c.t.t]||{})[c.k]; if(k!==undefined){ const q = c.t.a[k]; ed.cur = {r:q, i:Math.min(q.length, ed.cur.i)}; return true; } r = c.r; } }
const NGAT = new Set(['+','−','×','÷','÷R','·','=',':',',','(','neg','nPr','nCr','∠']);
function dauTruoc(r,i){   // chỗ bắt đầu của thừa số đứng ngay trước con trỏ
  let j = i;
  while(j>0){ const t = r[j-1];
    if(t===')'){ let s = 0, k = j-1; for(;k>=0;k--){ if(r[k]===')') s++; else if(typeof r[k]==='string' && r[k].endsWith('(')) s--; if(!s) break; } if(k<0) break; j = k; continue; }
    if(typeof t==='string' && (NGAT.has(t) || t.endsWith('('))) break; j--; }
  return j;
}
function them(...ds){ const c = ed.cur; c.r.splice(c.i,0,...ds); c.i += ds.length; }
function themKhuon(k, vao=0, gom=false){
  const c = ed.cur;
  if(chen && c.i<c.r.length){ let j = c.i+1; const t = c.r[c.i]; if(typeof t==='string' && /[\d.]/.test(t)) while(j<c.r.length && /^[\d.]$/.test(c.r[j])) j++; else if(typeof t==='string' && t.endsWith('(')){ let s = 0; for(j=c.i;j<c.r.length;j++){ if(typeof c.r[j]==='string' && c.r[j].endsWith('(')) s++; if(c.r[j]===')' && !--s){ j++; break; } } } k.a[vao] = c.r.splice(c.i,j-c.i); chen = false; }
  else if(gom){ const j = dauTruoc(c.r,c.i); if(j<c.i){ k.a[0] = c.r.splice(j,c.i-j); c.i = j; vao = 1; } }
  c.r.splice(c.i,0,k); ed.cur = {r:k.a[vao], i:k.a[vao].length};
}
function xoa(){
  const c = ed.cur;
  if(c.i>0){ const t = c.r[c.i-1];
    if(typeof t==='object' && t.a.some(r=>r.length) && !(t.t==='pow' && t.a[0].length===1 && typeof t.a[0][0]==='string')){ const r = t.a[t.a.length-1]; ed.cur = {r, i:r.length}; return; }
    c.r.splice(--c.i,1); return; }
  const p = cha(c.r); if(!p) return;
  const giu = p.t.a.flat(); p.r.splice(p.i,1,...giu); ed.cur = {r:p.r, i:p.i+p.t.a.slice(0,p.k).flat().length};
}
const CHU = {'neg':'−','÷R':'<i class="nh">÷R</i>','e10':'<i class="nh">×10</i>','asin(':'sin<sup>−1</sup>(','acos(':'cos<sup>−1</sup>(','atan(':'tan<sup>−1</sup>(','asinh(':'sinh<sup>−1</sup>(','acosh(':'cosh<sup>−1</sup>(','atanh(':'tanh<sup>−1</sup>(','Trn(':'Trn(','x':'<i>x</i>','y':'<i>y</i>','z':'<i>z</i>','e':'<i>e</i>','i':'<i>i</i>','nPr':'<b class="nh">P</b>','nCr':'<b class="nh">C</b>','ReP(':'Re(','ImP(':'Im(','ᵒ':'<sup>o</sup>','ʳ':'<sup>r</sup>','ᵍ':'<sup>g</sup>',',':';','and':' and ','or':' or ','xor':' xor '};
let dongVe = [];
function ve(r, tro){   // tro: có vẽ con trỏ không
  const id = dongVe.push(r)-1, o = r.map((t,i)=>{
    const c = tro && ed.cur.r===r && ed.cur.i===i ? '<b class="tro"></b>' : '';
    if(typeof t==='string') return `${c}<span data-o="${id}.${i}">${t==='.' ? m.phay : t.startsWith('hs:') ? `<i>${t.split(':')[1]}</i>` : CHU[t]||t}</span>`;
    const a = t.a.map(x=>ve(x,tro)), H = {
      frac:()=>`<span class="ps"><span>${a[0]}</span><span>${a[1]}</span></span>`,
      mix:()=>`${a[0]}<span class="ps"><span>${a[1]}</span><span>${a[2]}</span></span>`,
      sqrt:()=>`<span class="cn"><span class="cs">√</span><span class="ct">${a[0]}</span></span>`,
      root:()=>`<span class="cn"><sup class="cb">${a[0]}</sup><span class="cs">√</span><span class="ct">${a[1]}</span></span>`,
      pow:()=>`<sup>${a[0]}</sup>`,
      logb:()=>`log<sub>${a[0]}</sub>(${a[1]})`,
      abs:()=>`<span class="td">${a[0]}</span>`,
      int:()=>`<span class="tp"><span class="kh">∫</span><span class="cx"><span>${a[2]}</span><span>${a[1]}</span></span>${a[0]}<i class="dx">dx</i></span>`,
      diff:()=>`<span class="tp"><span class="ps"><span>d</span><span>d<i>x</i></span></span>(${a[0]})<sub class="tai">x=${a[1]}</sub></span>`,
      sum:()=>`<span class="tp"><span class="tg"><span>${a[2]}</span><b>Σ</b><span>x=${a[1]}</span></span>(${a[0]})</span>`,
      prod:()=>`<span class="tp"><span class="tg"><span>${a[2]}</span><b>Π</b><span>x=${a[1]}</span></span>(${a[0]})</span>`};
    return `${c}<span class="kn" data-o="${id}.${i}">${H[t.t]()}</span>`; }).join('');
  const cuoi = tro && ed.cur.r===r && ed.cur.i===r.length ? '<b class="tro"></b>' : '';
  return `<span class="dg" data-r="${id}">${o}${cuoi}${!r.length && r!==ed.row ? '<span class="tr"></span>' : ''}</span>`;
}

/* ---------- Màn hình ----------
   man.k: 'tinh' gõ và ra kết quả · 'ds' danh sách chọn · 'nhap' bảng nhập số · 'kq' các kết quả · 'bang' bảng giá trị · 'tat' */
let man = {k:'tinh'}, kq = null;     // kq: {v, kieu} | {h} | {loi} sau khi bấm =
let S = false, A = false, cho = null, el = null, suI = -1, phan = null;   // cho: đang chờ chọn biến (STO); phan: các phép nối bằng dấu :
const tinhToan = () => ['tinh','phuc','he','mt','vt'].includes(m.che);
const TEN_CHE = {tinh:'Tính toán', phuc:'Số phức', he:'Hệ đếm', mt:'Ma trận', vt:'Vectơ', tk:'Thống kê', pp:'Phân phối', bang:'Bảng giá trị', pt:'Phương trình', bpt:'Bất phương trình', hh:'Hình học'};
const ve0 = () => { man = {k:'tinh'}; };
const ds = (t, items, lui) => { man = {k:'ds', t, items, i:0, lui:lui||null}; };
const nhap = o => { man = {k:'nhap', i:0, lui:null, ...o}; moi(); };
const raKq = (t, rows, lui) => { man = {k:'kq', t, rows, i:0, kieu:'dung', lui}; };
const baoLoi = e => { if(!e.may) console.warn(e); return e.may || 'Math ERROR'; };
const thu = (f, lui) => { try{ L.chay(f, may()); }catch(e){ const t = baoLoi(e); man = {k:'kq', t, rows:[{h:`<small>${BANG_LOI[t]||'Có lỗi khi tính.'}</small>`}], i:0, kieu:'dung', lui}; } };

/* Phép tính chính */
function chayDong(row){
  if(m.che==='he'){ const v = L.heDem(row,m.co); m.preans = m.ans; m.ans = R(Number(v)); return {he:v}; }
  const v = L.tinh(row,may());
  if(v.cap && v.cap[0]!==''){ m.bien.x = v.cap[1]; m.bien.y = v.cap[3]; }
  if(v.cap && v.cap[0]===''){ m.bien.C = v.cap[1]; m.bien.D = v.cap[3]; }
  if(v.M){ if(v.vec) m.mt.VctAns = v; else m.mt.MatAns = v; } else { m.preans = m.ans; m.ans = v.cap ? v.cap[1] : v; }
  return {v, kieu:'dung'};
}
function bang(tp){
  if(!ed.row.length) return;
  const cac = L.tach(ed.row);
  try{ phan = cac.length>1 ? {ds:cac, i:0} : null; kq = {...chayDong(cac[0]), calc:kq && kq.calc}; if(tp && kq.v) kq.kieu = 'tp'; if(phan) kq.con = 1; suGhi(ed.row, kq); }
  catch(e){ kq = {loi:baoLoi(e)}; }
  lui = null; luu();
}
function suGhi(row,k){ m.su = m.su.filter(s=>JSON.stringify(s)!==JSON.stringify(row)).concat([chep(row)]).slice(-30); suI = -1; }
function calc(){
  if(!ed.row.length) return; const row = ed.row, bien = [...L.bienTrong(row)];
  if(!bien.length || m.che==='he'){ bang(); return; }
  nhap({t:'CALC', cot:1, o:bien.map(b=>({l:b, v:m.bien[b]||O})), xong:o=>{ o.forEach((c,i)=>{ m.bien[bien[i]] = c.v; }); ve0(); moi(row); bang(); if(kq && !kq.loi) kq.calc = 1; }, bo:()=>moi(row)});
}
function solve(){
  if(!ed.row.length || m.che!=='tinh') return; const row = ed.row, bien = [...L.bienTrong(row)], an = bien.includes('x') ? 'x' : bien[0];
  if(!an){ kq = {loi:'Syntax ERROR'}; return; }
  const khac = bien.filter(b=>b!==an);
  nhap({t:`SOLVE tìm ${an}`, cot:1, o:[...khac.map(b=>({l:b, v:m.bien[b]||O})), {l:`${an} bắt đầu`, v:m.bien[an]||O}], bo:()=>moi(row), xong:o=>{
    khac.forEach((b,i)=>{ m.bien[b] = o[i].v; }); ve0(); moi(row);
    try{ const r = L.giai(row,may(),L.thuc(o[o.length-1].v).x,an); m.bien[an] = r.v; m.preans = m.ans; m.ans = r.v; kq = {v:r.v, kieu:'dung', ten:an, du:r.du}; suGhi(row); }catch(e){ kq = {loi:baoLoi(e)}; }
    luu(); }});
}

/* ---------- Các chế độ ---------- */
const diem = (t,n=3) => 'xyz'.slice(0,n).split('').map(c=>({l:c+'<sub>'+t+'</sub>'}));
const lay = (o,i,n) => o.slice(i,i+n).map(c=>c.v);
const so3 = v => `(${v.map(x=>viet(x,man.kieu||'dung')).join('; ')})`;
const V = vec, khong = v => Math.abs(v.x)<1e-10;
const hieu = (p,q) => V(p.map((v,i)=>sub(v,q[i]))), dc = v => v.M[0];
function rutGon(ds){   // chia hệ số về số nguyên gọn nhất, số đầu dương
  if(!ds.every(v=>v.e && v.e.length<2 && (!v.e.length || (v.e[0].r===1 && v.e[0].k===0)))) return ds;
  const g = (a,b) => { a = a<0n?-a:a; b = b<0n?-b:b; while(b) [a,b] = [b,a%b]; return a; }, c = ds.filter(v=>v.e.length).map(v=>v.e[0]); if(!c.length) return ds;
  const mau = c.reduce((s,t)=>s/g(s,t.d)*t.d,1n), tu = c.reduce((s,t)=>g(s,t.n*(mau/t.d)),0n), k = Q(c[0].n<0n?-mau:mau,tu); return ds.map(v=>mul(v,k));
}
function vietPT(hs, ten, duoi='=0'){   // hs: hệ số, ten: tên ẩn ('' là số tự do)
  let s = ''; hs.forEach((v,i)=>{ if(v.x===0) return; const a = viet(mag(v)); s += (v.x<0 ? '−' : s ? '+' : '')+(a==='1' && ten[i] ? '' : a)+(ten[i]||''); }); return (s||'0')+duoi;
}
const gocNhon = c => L.acos(mag(c), m.don), gv = () => m.don==='D' ? '°' : '';
const kDTMP = (p,[a,b,c,d]) => { const n = V([a,b,c]), t = add(dot(n,V(p)),d); return {t, n, d:div(mag(t),mag(n))}; };
const HINH = [
 {t:'Đoạn thẳng AB', o:[...diem('A'),...diem('B')], f:o=>{ const a = lay(o,0,3), b = lay(o,3,3); return [['AB',mag(hieu(b,a))],['Vectơ AB',dc(hieu(b,a))],['Trung điểm',a.map((v,i)=>div(add(v,b[i]),R(2)))]]; }},
 {t:'Tam giác ABC', o:[...diem('A'),...diem('B'),...diem('C')], f:o=>{ const [a,b,c] = [0,3,6].map(i=>lay(o,i,3)), u = hieu(b,a), v = hieu(c,a), S = div(mag(cross(u,v)),R(2)); if(khong(S)) return [['','Ba điểm thẳng hàng']]; const g = (p,q,r)=>L.gocVT(hieu(q,p),hieu(r,p),m.don); return [['Diện tích',S],['Trọng tâm',a.map((x,i)=>div(add(add(x,b[i]),c[i]),R(3)))],['AB',mag(u)],['AC',mag(v)],['BC',mag(hieu(c,b))],['Góc A',g(a,b,c),gv()],['Góc B',g(b,a,c),gv()],['Góc C',g(c,a,b),gv()]]; }},
 {t:'Mặt phẳng qua A, B, C', o:[...diem('A'),...diem('B'),...diem('C')], f:o=>{ const [a,b,c] = [0,3,6].map(i=>lay(o,i,3)), n = cross(hieu(b,a),hieu(c,a)); if(khong(mag(n))) return [['','Ba điểm thẳng hàng']]; const h = rutGon([...dc(n),L.neg(dot(n,V(a)))]); return [['(ABC)',vietPT(h,['<i>x</i>','<i>y</i>','<i>z</i>',''])],['VTPT',h.slice(0,3)]]; }},
 {t:'Điểm M và mặt phẳng', g:'ax+by+cz+d=0', o:[...diem('M'),{l:'a'},{l:'b'},{l:'c'},{l:'d'}], f:o=>{ const p = lay(o,0,3), k = kDTMP(p,lay(o,3,4)), t = div(k.t,dot(k.n,k.n)), H = p.map((v,i)=>sub(v,mul(t,dc(k.n)[i]))); return [['Khoảng cách',k.d],['Hình chiếu',H],['Đối xứng',p.map((v,i)=>sub(mul(R(2),H[i]),v))]]; }},
 {t:'Điểm M và đường thẳng', g:'d qua A, vectơ chỉ phương u', o:[...diem('M'),...diem('A'),...diem('u')], f:o=>{ const p = lay(o,0,3), a = lay(o,3,3), u = V(lay(o,6,3)), w = hieu(p,a), t = div(dot(w,u),dot(u,u)), H = a.map((v,i)=>add(v,mul(t,dc(u)[i]))); return [['Khoảng cách',mag(hieu(p,H))],['Hình chiếu',H],['Đối xứng',p.map((v,i)=>sub(mul(R(2),H[i]),v))]]; }},
 {t:'Hai đường thẳng', g:'d₁ qua A, chỉ phương u; d₂ qua B, chỉ phương v', o:[...diem('A'),...diem('u'),...diem('B'),...diem('v')], f:o=>{ const [a,u0,b,v0] = [0,3,6,9].map(i=>lay(o,i,3)), u = V(u0), v = V(v0), w = hieu(b,a), n = cross(u,v), g = gocNhon(div(dot(u,v),mul(mag(u),mag(v))));
   if(khong(mag(n))){ const k = div(mag(cross(w,u)),mag(u)); return [['Vị trí',khong(k)?'Trùng nhau':'Song song'],['Khoảng cách',k]]; }
   const t = dot(w,n), kq = [['Vị trí',khong(t)?'Cắt nhau':'Chéo nhau'],['Góc',g,gv()],['Khoảng cách',div(mag(t),mag(n))]]; if(khong(t)){ const s = div(dot(cross(w,v),n),dot(n,n)); kq.push(['Giao điểm',a.map((x,i)=>add(x,mul(s,u0[i])))]); } return kq; }},
 {t:'Đường thẳng và mặt phẳng', g:'d qua A, chỉ phương u; ax+by+cz+d=0', o:[...diem('A'),...diem('u'),{l:'a'},{l:'b'},{l:'c'},{l:'d'}], f:o=>{ const a = lay(o,0,3), u = lay(o,3,3), k = kDTMP(a,lay(o,6,4)), c = dot(k.n,V(u)); if(khong(c)) return [['Vị trí',khong(k.t)?'Nằm trong mặt phẳng':'Song song'],['Khoảng cách',k.d]]; const t = L.neg(div(k.t,c)); return [['Góc',L.asin(div(mag(c),mul(mag(k.n),mag(V(u)))),m.don),gv()],['Giao điểm',a.map((x,i)=>add(x,mul(t,u[i])))]]; }},
 {t:'Hai mặt phẳng', g:'ax+by+cz+d=0', o:[1,2].flatMap(k=>['a','b','c','d'].map(c=>({l:c+'<sub>'+k+'</sub>'}))), cot:4, f:o=>{ const p = lay(o,0,4), q = lay(o,4,4), a = V(p.slice(0,3)), b = V(q.slice(0,3)), n = cross(a,b); if(khong(mag(n))){ const i = p.findIndex(v=>v.x!==0), t = div(q[i],p[i]), k = div(mag(sub(div(q[3],t),p[3])),mag(a)); return [['Vị trí',khong(k)?'Trùng nhau':'Song song'],['Khoảng cách',k]]; } return [['Góc',gocNhon(div(dot(a,b),mul(mag(a),mag(b)))),gv()],['Giao tuyến có VTCP',rutGon(dc(n))]]; }},
 {t:'Tứ diện ABCD', o:['A','B','C','D'].flatMap(k=>diem(k)), f:o=>{ const [a,b,c,d] = [0,3,6,9].map(i=>lay(o,i,3)), n = cross(hieu(b,a),hieu(c,a)), h = mag(dot(n,hieu(d,a))); return [['Thể tích',div(h,R(6))],['Đường cao từ D',khong(mag(n)) ? 'Không có' : div(h,mag(n))]]; }},
 {t:'Mặt cầu', g:'x²+y²+z²+ax+by+cz+d=0', o:['a','b','c','d'].map(l=>({l})), cot:4, f:o=>{ const I = lay(o,0,3).map(v=>div(v,R(-2))), r = sub(I.reduce((s,v)=>add(s,sq(v)),O),o[3].v); return r.x<=0 ? [['','Đây không phải phương trình mặt cầu']] : [['Tâm I',I],['Bán kính',sqrt(r)]]; }},
 {t:'Khối chóp, lăng trụ', g:'S diện tích đáy, h chiều cao', o:[{l:'S'},{l:'h'}], cot:2, f:o=>{ const v = mul(o[0].v,o[1].v); return [['V chóp',div(v,R(3))],['V lăng trụ',v]]; }},
 {t:'Khối nón', g:'r bán kính đáy, h chiều cao', o:[{l:'r'},{l:'h'}], cot:2, f:o=>{ const r = o[0].v, h = o[1].v, l = sqrt(add(sq(r),sq(h))), x = mul(L.PI,mul(r,l)); return [['Thể tích',div(mul(L.PI,mul(sq(r),h)),R(3))],['Đường sinh l',l],['S xung quanh',x],['S toàn phần',add(x,mul(L.PI,sq(r)))]]; }},
 {t:'Khối trụ', g:'r bán kính đáy, h chiều cao', o:[{l:'r'},{l:'h'}], cot:2, f:o=>{ const r = o[0].v, h = o[1].v, x = mul(R(2),mul(L.PI,mul(r,h))); return [['Thể tích',mul(L.PI,mul(sq(r),h))],['S xung quanh',x],['S toàn phần',add(x,mul(R(2),mul(L.PI,sq(r))))]]; }},
 {t:'Khối cầu', g:'r bán kính', o:[{l:'r'}], cot:1, f:o=>{ const r = o[0].v; return [['Thể tích',mul(Q(4,3),mul(L.PI,mul(sq(r),r)))],['Diện tích',mul(R(4),mul(L.PI,sq(r)))]]; }}
];
const rowsTu = kq => kq.map(([l,v,duoi])=>typeof v==='string' ? {l,h:v} : Array.isArray(v) ? {l,d:v} : {l,v,duoi});
const chuaNhap = o => o.map(c=>({v:O, ...c}));
function moNhap(o, f){   // bảng nhập chung: nhập xong ra kết quả, AC thì về lại bảng
  nhap({cot:3, ...o, o:chuaNhap(o.o), xong(cs){ const n = man; thu(()=>raKq(o.t, rowsTu(f(cs)), n), n); }});
}
const TEN_AN = ['<i>x</i>','<i>y</i>','<i>z</i>','<i>t</i>'], mu = k => k===0 ? '' : k===1 ? '<i>x</i>' : `<i>x</i><sup>${k}</sup>`;
const mauDT = b => Array.from({length:b+1},(_,i)=>'abcde'[i]+mu(b-i)).join('+');
const MO = {
  tinh(){ ve0(); moi(); kq = null; }, phuc(){ MO.tinh(); }, he(){ MO.tinh(); },
  mt(){ MO.tinh(); mtDs(); }, vt(){ MO.tinh(); mtDs(); },
  hh(){ ds('Hình học', HINH.map(h=>({t:h.t, f:()=>moNhap(h,h.f)}))); },
  pt(){ ds('Phương trình', [
    ...[2,3,4].map(n=>({t:`Hệ bậc nhất ${n} ẩn`, f:()=>nhap({t:`Hệ ${n} ẩn`, cot:n+1, dau:[...TEN_AN.slice(0,n),'='], o:chuaNhap(Array(n*(n+1)).fill({})), xong(o){ const f = man; thu(()=>{ const r = L.he(Array.from({length:n},(_,i)=>lay(o,i*(n+1),n+1))); raKq(`Hệ ${n} ẩn`, r.loai===1 ? r.x.map((v,i)=>({l:TEN_AN[i],v})) : [{h:r.loai ? 'Hệ có vô số nghiệm' : 'Hệ vô nghiệm'}], f); },f); }})})),
    ...[2,3,4].map(b=>({t:`Phương trình bậc ${b}`, f:()=>nhap({t:`Bậc ${b}`, g:mauDT(b)+'=0', cot:b+1, o:chuaNhap(Array.from({length:b+1},(_,i)=>({l:'abcde'[i]}))), xong(o){ const f = man; thu(()=>{
        const p = o.map(c=>L.thuc(c.v)); if(p.every(v=>v.x===0)) return raKq(`Bậc ${b}`,[{h:'Đúng với mọi <i>x</i>'}],f); if(p.slice(0,-1).every(v=>v.x===0)) return raKq(`Bậc ${b}`,[{h:'Vô nghiệm'}],f);
        const n = L.daThuc(p), rs = n.map((r,i)=>({l:n.length>1?`<i>x</i><sub>${i+1}</sub>`:'<i>x</i>', v:r.v, duoi:r.b>1?`<small> (kép ${r.b})</small>`:r.v.y?'<small> (phức)</small>':''}));
        const p1 = p.findIndex(v=>v.x!==0), q = p.slice(p1); if(q.length>2) L.daThuc(L.dh(q)).filter(r=>r.v.y===0 && r.b%2).forEach(r=>{ const c2 = L.tinhDT(L.dh(L.dh(q)),r.v).x, l = c2>0||(c2===0&&q[0].x>0) ? 'CT' : 'CĐ'; rs.push({l:`<i>x</i><sub>${l}</sub>`,v:r.v},{l:`<i>y</i><sub>${l}</sub>`,v:L.tinhDT(q,r.v)}); });
        raKq(`Bậc ${b}`, rs, f); },f); }})}))]); },
  bpt(){ ds('Bất phương trình', [2,3,4].flatMap(b=>['>','<','≥','≤'].map(d=>({t:`${mauDT(b)} ${d==='<'?'&lt;':d} 0`, f:()=>nhap({t:`Bất phương trình bậc ${b}`, g:mauDT(b)+(d==='<'?'&lt;':d)+'0', cot:b+1, o:chuaNhap(Array.from({length:b+1},(_,i)=>({l:'abcde'[i]}))), xong(o){ const f = man; thu(()=>{
      const k = L.batPT(o.map(c=>L.thuc(c.v)),d); raKq('Nghiệm', !k.length ? [{h:'Vô nghiệm'}] : k.map(q=>({kh:q})), f); },f); }})})))); },
  bang(){ const cu = man.k==='nhap' ? null : MO.bang.cu; nhap({t:'Bảng giá trị', cot:1, o:cu||[{l:'<i>f</i>(<i>x</i>)', bt:[]},{l:'<i>g</i>(<i>x</i>)', bt:[], trong:'bỏ trống được'},{l:'Bắt đầu', v:R(-3)},{l:'Kết thúc', v:R(3)},{l:'Bước', v:R(1)}], xong(o){ MO.bang.cu = o; const f = man; thu(()=>{
      const [a,b,h] = [2,3,4].map(i=>L.thuc(o[i].v)), c = o.slice(0,2).filter(x=>x.bt.length); if(!c.length) throw L.loi('Syntax ERROR'); if(h.x<=0 || a.x>b.x) throw L.loi('Argument ERROR');
      const n = Math.floor((b.x-a.x)/h.x+1e-9)+1; if(n>201){ man = {k:'kq', t:'Bảng quá dài', rows:[{h:'<small>Nhiều nhất 201 dòng. Em tăng bước hoặc thu hẹp khoảng.</small>'}], i:0, kieu:'dung', lui:f}; return; }
      const rows = Array.from({length:n},(_,i)=>{ const x = add(a,mul(R(i),h)); return [x,...c.map(q=>{ try{ return L.tinh(q.bt,{...may(),bien:{...m.bien,x}}); }catch(e){ if(e.may!=='Math ERROR') throw e; return null; } })]; });
      man = {k:'bang', dau:['<i>x</i>',...c.map(q=>q.l)], rows, i:0, kieu:'tp', lui:f}; },f); }}); },
  tk(){ const vo = (t,dau,h) => ({t, f:()=>nhap({t, dau, cot:dau.length, dai:true, o:[], xong(o){ const f = man; thu(()=>raKq(t,rowsTu(h(o)),f),f); }})}); ds('Thống kê', [
    vo('Một biến', ['<i>x</i>','Tần số'], o=>{ const k = L.thongKe(o.map(r=>({x:L.thuc(r[0].v), n:r[1].v}))); return [['n',k.n],['<span class="ng">x</span>',k.tb],['Phương sai σ²',k.ps],['Độ lệch chuẩn σ',k.dl],...(k.ps1?[['s² (hiệu chỉnh)',k.ps1],['s (hiệu chỉnh)',k.dl1]]:[]),['Nhỏ nhất',k.min],['Q₁',k.q1],['Trung vị',k.med],['Q₃',k.q3],['Lớn nhất',k.max],['Δ<sub>Q</sub> = Q₃−Q₁',sub(k.q3,k.q1)],['Σx',k.sx],['Σx²',k.sx2]]; }),
    vo('Hồi quy y = a+bx', ['<i>x</i>','<i>y</i>'], o=>{ const k = L.hoiQuy(o.map(r=>({x:L.thuc(r[0].v), y:L.thuc(r[1].v)}))); return [['a',k.a],['b',k.b],...(k.r?[['r',k.r]]:[]),['n',k.n],['<span class="ng">x</span>',k.tbx],['<span class="ng">y</span>',k.tby],['Σx',k.sx],['Σy',k.sy],['Σx²',k.sx2],['Σy²',k.sy2],['Σxy',k.sxy]]; })]); },
  pp(){ const tong = (h,k) => { const n = L.nguyen(k); if(n>10000) throw L.loi('Argument ERROR'); let s = O; for(let i=0;i<=n;i++) s = add(s,h(R(i))); return s; }, d = x => { if(L.thuc(x).x<=0) throw L.loi('Argument ERROR'); return x.x; }; ds('Phân phối', [
    {t:'Nhị thức', o:['k','n','p'], g:'X ~ B(n; p)', f:o=>{ const [k,n,p] = o.map(c=>c.v), b = tong(i=>L.nhiThuc(i,n,p),k); return [['P(X=k)',L.nhiThuc(k,n,p)],['P(X≤k)',b],['P(X≥k)',add(sub(R(1),b),L.nhiThuc(k,n,p))],['E(X)',mul(n,p)],['D(X)',mul(mul(n,p),sub(R(1),p))]]; }},
    {t:'Chuẩn: P(a&lt;X&lt;b)', o:['a','b','μ','σ'], v:{'σ':1}, g:'X ~ N(μ; σ²)', f:o=>{ const [a,b,u,s] = o.map(c=>L.thuc(c.v)), q = d(s), F = z=>L.phiChuan((z.x-u.x)/q); return [['P(a&lt;X&lt;b)',L.so(F(b)-F(a))],['P(X&lt;a)',L.so(F(a))],['P(X>b)',L.so(L.phiChuan((u.x-b.x)/q))]]; }},
    {t:'Chuẩn ngược: P(X&lt;x)=p', o:['p','μ','σ'], v:{'σ':1}, f:o=>[['x',L.so(L.thuc(o[1].v).x+d(o[2].v)*L.chuanNguoc(L.thuc(o[0].v).x))]]},
    {t:'Mật độ chuẩn', o:['x','μ','σ'], v:{'σ':1}, f:o=>{ const s = d(o[2].v), z = (L.thuc(o[0].v).x-L.thuc(o[1].v).x)/s; return [['f(x)',L.so(Math.exp(-z*z/2)/s/Math.sqrt(2*Math.PI))]]; }},
    {t:'Poisson', o:['k','λ'], f:o=>{ const [k,l] = o.map(c=>c.v); return [['P(X=k)',L.poisson(k,l)],['P(X≤k)',tong(i=>L.poisson(i,l),k)]]; }}
   ].map(x=>({t:x.t, f:()=>moNhap({t:x.t, g:x.g, cot:Math.min(3,x.o.length), o:x.o.map(l=>({l, v:R((x.v||{})[l]||0)}))}, x.f)}))); }
};
function moChe(k){ m.che = k; luu(); S = A = false; kq = null; MO[k](); }
function menu(){ ds('MENU', Object.keys(TEN_CHE).map(k=>({t:TEN_CHE[k], f:()=>moChe(k)}))); }
/* Ma trận, vectơ: chọn cái cần nhập hoặc chèn vào phép tính */
function mtDs(){
  const v = m.che==='vt', T = v ? 'Vct' : 'Mat', giu = ed.row, lui = {k:'tinh'}, chenT = t => () => { ve0(); go0(t); };
  const nhapM = ten => () => ds(`Cỡ của ${ten}`, (v ? [[1,2],[1,3]] : [1,2,3,4].flatMap(r=>[1,2,3,4].map(c=>[r,c]))).map(([r,c])=>({t:v?`${c} toạ độ`:`${r} dòng × ${c} cột`, f:()=>{ const cu = m.mt[ten]; nhap({t:ten, cot:c, lui, bo:()=>moi(giu), o:Array.from({length:r*c},(_,i)=>({l:v?'xyz'[i]:'', v:cu && cu.M[Math.floor(i/c)] && cu.M[Math.floor(i/c)][i%c] || O})), xong(o){ m.mt[ten] = {M:Array.from({length:r},(_,i)=>lay(o,i*c,c)), ...(v?{vec:true}:{})}; luu(); ve0(); moi(giu); noi(`Đã lưu ${ten}`); }}); }})), lui);
  ds(v?'Vectơ':'Ma trận', [...'ABCD'.split('').map(k=>({t:`Nhập ${T}${k}${m.mt[T+k]?` <small>(đang có ${m.mt[T+k].M.length>1||!v?m.mt[T+k].M.length+'×':''}${m.mt[T+k].M[0].length})</small>`:''}`, f:nhapM(T+k)})),
    ...'ABCD'.split('').filter(k=>m.mt[T+k]).map(k=>({t:`Chèn ${T}${k}`, f:chenT(T+k)})), ...(m.mt[T+'Ans']?[{t:`Chèn ${T}Ans`, f:chenT(T+'Ans')}]:[]),
    ...(v ? [{t:'Tích vô hướng ·', f:chenT('·')},{t:'Độ dài |■|', f:()=>{ ve0(); batDauMoi(); themKhuon(K('abs')); }},{t:'Góc giữa hai vectơ', f:chenT('Angle(')},{t:'Vectơ đơn vị', f:chenT('UnitV(')}] : [{t:'Định thức', f:chenT('Det(')},{t:'Chuyển vị', f:chenT('Trn(')}])], lui);
}
function optn(){
  if(m.che==='mt' || m.che==='vt') return mtDs();
  const c = t => ({f:()=>{ ve0(); go0(t); }}), lui = {k:'tinh'};
  if(m.che==='he') return ds('Phép logic', ['and','or','xor'].map(t=>({t,...c(t)})), lui);
  ds('OPTN', [...(m.che==='phuc'?[{t:'Argument',...c('Arg(')},{t:'Số phức liên hợp',...c('Conjg(')},{t:'Phần thực',...c('ReP(')},{t:'Phần ảo',...c('ImP(')},{t:'Góc ∠',...c('∠')},{t:m.cuc?'Kết quả dạng a+bi':'Kết quả dạng r∠θ', f:()=>{ m.cuc = !m.cuc; luu(); ve0(); }}]:[]),
    {t:'Góc theo độ (°)',...c('ᵒ')},{t:'Góc theo rađian (r)',...c('ʳ')},{t:'Góc theo grad (g)',...c('ᵍ')},...['sinh(','cosh(','tanh(','asinh(','acosh(','atanh('].map(t=>({t:(CHU[t]||t).slice(0,-1),...c(t)}))], lui);
}
function caiDat(){
  const chon = f => () => { f(); luu(); caiDat(); }, lui = {k:'tinh'}, cham = b => b ? ' ●' : '';
  ds('SETUP', [...[['D','Góc: độ'],['R','Góc: rađian'],['G','Góc: grad']].map(([k,t])=>({t:t+cham(m.don===k), f:chon(()=>{ m.don = k; })})),
    ...[1,2].map(n=>({t:(n===2?'Số thường: 0,005':'Số thường: 5×10<sup>−3</sup>')+cham(m.so[0]==='Norm'&&m.so[1]===n), f:chon(()=>{ m.so = ['Norm',n]; })})),
    {t:'Fix: số chữ số thập phân'+cham(m.so[0]==='Fix'), f:()=>ds('Fix', Array.from({length:10},(_,n)=>({t:`${n} chữ số`, so:n, f:()=>{ m.so = ['Fix',n]; luu(); ve0(); }})), lui)},
    {t:'Sci: số chữ số có nghĩa'+cham(m.so[0]==='Sci'), f:()=>ds('Sci', Array.from({length:10},(_,n)=>({t:`${n+1} chữ số`, f:()=>{ m.so = ['Sci',n+1]; luu(); ve0(); }})), lui)},
    {t:m.phay===','?'Đổi dấu thập phân thành chấm':'Đổi dấu thập phân thành phẩy', f:chon(()=>{ m.phay = m.phay===',' ? '.' : ','; })},
    {t:'Màu máy', f:()=>ds('Màu máy', MAU.map(([k,t])=>({t:t+cham(m.mau===k), f:()=>{ m.mau = k; luu(); ve0(); }})), lui)}], lui);
}
const HANG = [['c','299792458','Tốc độ ánh sáng (m/s)'],['g','9.80665','Gia tốc trọng trường (m/s²)'],['G','6.6743E-11','Hằng số hấp dẫn'],['h','6.62607015E-34','Hằng số Planck'],['N_A','6.02214076E23','Số Avogadro'],['R','8.314462618','Hằng số khí'],['k','1.380649E-23','Hằng số Boltzmann'],['q_e','1.602176634E-19','Điện tích nguyên tố (C)'],['m_e','9.1093837E-31','Khối lượng electron (kg)'],['m_p','1.67262192E-27','Khối lượng proton (kg)'],['u','1.66053907E-27','Đơn vị khối lượng nguyên tử (kg)'],['F','96485.33212','Hằng số Faraday']];
const DOI = [['in → cm','2.54'],['ft → m','0.3048'],['mile → km','1.609344'],['hải lí → km','1.852'],['km/h → m/s',[1,'3.6']],['m/s → km/h','3.6'],['ha → m²','10000'],['lb → kg','0.45359237'],['cal → J','4.184'],['kWh → J','3600000'],['atm → Pa','101325'],['mmHg → Pa','133.322']];
const phim = s => s.split('').map(c=>c==='-'?'neg':c);

/* ---------- Bấm phím ---------- */
let noiH = 0, loiNhan = '';
function noi(t){ loiNhan = t; clearTimeout(noiH); noiH = setTimeout(()=>{ loiNhan = ''; veMan(); },2600); }
const goDuoc = () => man.k==='tinh' || man.k==='nhap';
function batDauMoi(noiAns){   // sau khi ra kết quả: phím phép tính thì nối với Ans, phím khác thì gõ dòng mới
  if(man.k!=='tinh' || !kq) return;
  const co = noiAns && !kq.loi; moi(); if(co) ed.row.push(kq.v && kq.v.M ? (kq.v.vec?'VctAns':'MatAns') : 'Ans'), ed.cur.i = 1; if(co && m.che==='he'){ ed.row.splice(0,1,...L.vietHe(kq.he,m.co).split('').map(c=>c==='−'?'neg':c)); ed.cur.i = ed.row.length; }
  kq = null; phan = null;
}
function go0(...t){ if(!goDuoc()) return; const noi = ['+','−','×','÷','÷R','·','nPr','nCr','!','%','∠','ᵒ','ʳ','ᵍ','e10','=','and','or','xor'].includes(t[0]); batDauMoi(noi); them(...t); }
function khuon(k, vao, gom){ if(!goDuoc() || m.che==='he') return; batDauMoi(gom); themKhuon(k,vao,gom); }
function luyThua(ds){ if(!goDuoc() || m.che==='he') return; batDauMoi(true); const k = K('pow',ds); ed.cur.r.splice(ed.cur.i,0,k); if(ds) ed.cur.i++; else ed.cur = {r:k.a[0], i:0}; }
const BIEN_PHIM = {neg:'A',dms:'B',inv:'C',sin:'D',cos:'E',tan:'F',mc:'M',mo:'x',dong:'y',sd:'z',x:'x'};
function gan(b){ cho = null; if(man.k!=='tinh') return; if(!kq || kq.loi) bang(); if(kq && kq.v && !kq.v.M){ m.bien[b] = kq.v.cap ? kq.v.cap[1] : kq.v; luu(); noi(`Đã lưu vào ${b}`); } }
function doiHe(c){ m.co = c; if(kq && kq.he===undefined) kq = null; if(!kq) moi(); luu(); }
function congM(dau){ if(man.k!=='tinh' || m.che==='he') return; if(!kq || kq.loi) bang(); if(kq && kq.v && !kq.v.M){ const v = kq.v.cap ? kq.v.cap[1] : kq.v; m.bien.M = add(m.bien.M||O, dau>0 ? v : L.neg(v)); luu(); noi(dau>0?'Đã cộng vào M':'Đã trừ khỏi M'); } }
function oTiep(){   // phím = trong bảng nhập
  const n = man, c = n.dai ? null : n.o[n.i];
  try{
    if(n.dai){
      const h = Math.floor(n.i/n.cot), k = n.i%n.cot;
      if(!ed.row.length){ if(k===0 && !n.o[h]) return oXong(); n.i++; return; }
      const v = L.tinh(ed.row,may()); if(!n.o[h]) n.o[h] = n.dau.map((_,j)=>({v:n.dau[1]==='Tần số' && j===1 ? R(1) : O})); n.o[h][k].v = v; n.i++; moi(); return;
    }
    if(ed.row.length){ if(c.bt){ const d = L.doc(ed.row); if(d.bang) throw L.loi('Syntax ERROR'); c.bt = ed.row; } else { const v = L.tinh(ed.row,may()); if(v.M || (v.y && m.che!=='mt')) throw L.loi('Argument ERROR'); c.v = v; } moi(); }
    if(n.i<n.o.length-1) n.i++; else oXong();
  }catch(e){ noi(baoLoi(e)); }
}
function oXong(){ if(ed.row.length){ const n = man, i = n.i; if(n.dai || i<n.o.length-1){ oTiep(); if(ed.row.length || man!==n) return; } else return oTiep(); } if(man.dai && !man.o.length){ noi('Chưa có số liệu'); return; } man.xong(man.o); luu(); }
function veTruoc(){ const n = man; if(n.bo && n.k==='nhap') n.bo(); else if(n.k==='nhap') moi(); man = n.lui || {k:'tinh'}; if(man.k==='nhap') man.i = 0; if(man.k==='tinh' && !tinhToan()) MO[m.che](); }
const chon = i => { const x = man.items[i]; if(x) x.f(); };
const huong = {
  trai(){ if(man.k==='nhap' && !ed.row.length){ if(man.i>0) man.i--; return; } if(man.k==='ds'){ man.i = Math.max(0,man.i-6); return; } if(!goDuoc()) return; if(kq && man.k==='tinh'){ const loi = kq.loi; kq = null; phan = null; ed.cur = loi ? ed.cur : {r:ed.row, i:ed.row.length}; if(loi) return; return; } buoc(-1); },
  phai(){ if(man.k==='nhap' && !ed.row.length){ if(man.i<oCuoi()) man.i++; return; } if(man.k==='ds'){ man.i = Math.min(man.items.length-1,man.i+6); return; } if(!goDuoc()) return; if(kq && man.k==='tinh'){ const loi = kq.loi; kq = null; phan = null; if(!loi) ed.cur = {r:ed.row, i:0}; return; } buoc(1); },
  len(){ if(man.k==='nhap' && !ed.row.length){ if(man.i>=man.cot) man.i -= man.cot; return; } if(['ds','kq','bang'].includes(man.k)){ man.i = Math.max(0,man.i-1); return; } if(!goDuoc() || (!kq && lenXuong('tren')) || man.k==='nhap') return; suDi(-1); },
  xuong(){ if(man.k==='nhap' && !ed.row.length){ if(man.i+man.cot<=oCuoi()) man.i += man.cot; return; } if(['ds','kq','bang'].includes(man.k)){ man.i = Math.min((man.items||man.rows).length-1,man.i+1); return; } if(!goDuoc() || (!kq && lenXuong('duoi')) || man.k==='nhap') return; suDi(1); }
};
const oCuoi = () => man.dai ? (man.o.length+1)*man.cot-1 : man.o.length-1;
function suDi(d){ if(!m.su.length || m.che==='he') return; const n = m.su.length; let i = suI<0 ? (kq ? n-1 : n) : suI; i += d; if(i<0 || i>=n) return; suI = i; kq = null; phan = null; moi(chep(m.su[i])); }
const chuyenKieu = k => { if(man.k==='kq' || man.k==='bang') man.kieu = man.kieu===k ? (k==='tp'?'dung':'tp') : k; else if(man.k==='tinh' && kq && kq.v){ kq.kieu = kq.kieu===k ? (k==='tp'?'dung':'tp') : k; kq.h = null; } };
/* phím: [mã, chữ trên phím, chữ SHIFT, chữ ALPHA, việc thường, việc SHIFT, việc ALPHA] */
const c = (...t) => () => go0(...t);
const kh = (k,v,g) => () => khuon(k(),v,g);
const luong = t => [c(t+'('), c('a'+t+'(')];
const P = {
 calc:['CALC','SOLVE','=',calc,solve,c('=')],
 tp:['<span class="kh">∫</span><i class="v">□</i>','<i>d</i>/<i>dx</i>',':',kh(()=>K('int')),kh(()=>K('diff')),c(':')],
 x:['<i>x</i>','Σ','Π',c('x'),kh(()=>K('sum')),kh(()=>K('prod'))],
 optn:['OPTN','GEOM','',optn,()=>moChe('hh')],
 ps:['<span class="ps"><span class="v">■</span><span class="v">□</span></span>','■<span class="ps"><span>□</span><span>□</span></span>','÷R',kh(()=>K('frac'),0,true),kh(()=>K('mix')),c('÷R')],
 can:['√<i class="v">■</i>','<sup>3</sup>√','(■)',kh(()=>K('sqrt')),kh(()=>K('root',['3']),1),()=>{ go0('(',')'); if(goDuoc()) ed.cur.i--; }],
 bp:['<i>x</i><sup>2</sup>','<i>x</i><sup>3</sup>','<u>DEC</u>',()=>luyThua(['2']),()=>luyThua(['3'])],
 lt:['<i>x</i><sup>■</sup>','<sup>■</sup>√□','<u>HEX</u>',()=>luyThua(),kh(()=>K('root'))],
 log:['log<sub>■</sub>□','10<sup>■</sup>','<u>BIN</u>',kh(()=>K('logb')),()=>{ if(m.che==='he') return; go0('1','0'); luyThua(); }],
 ln:['ln','<i>e</i><sup>■</sup>','<u>OCT</u>',c('ln('),()=>{ if(m.che==='he') return; go0('e'); luyThua(); }],
 neg:['(−)','log','A',c('neg'),c('log('),c('A')],
 dms:['° ′ ″','FACT','B',()=>{ if(kq && kq.v) chuyenKieu('dms'); else go0('°'); },fact,c('B')],
 inv:['<i>x</i><sup>−1</sup>','<i>x</i>!','C',()=>luyThua(['neg','1']),c('!'),c('C')],
 sin:['sin','sin<sup>−1</sup>','D',...luong('sin'),c('D')], cos:['cos','cos<sup>−1</sup>','E',...luong('cos'),c('E')], tan:['tan','tan<sup>−1</sup>','F',...luong('tan'),c('F')],
 sto:['STO','RECALL','',()=>{ cho = 'sto'; },recall],
 eng:['ENG','∠ ←','<i>i</i>',()=>{ if(m.che==='phuc') go0('i'); else eng(-1); },()=>{ if(m.che==='phuc') go0('∠'); else eng(1); },c('i')],
 mo:['(','Abs','<i>x</i>',c('('),kh(()=>K('abs')),c('x')], dong:[')',';','<i>y</i>',c(')'),c(','),c('y')],
 sd:['S⇔D','a<span class="ps"><span>b</span><span>c</span></span>⇔<span class="ps"><span>d</span><span>c</span></span>','<i>z</i>',()=>chuyenKieu('tp'),()=>chuyenKieu('hon'),c('z')],
 mc:['M+','M−','M',()=>congM(1),()=>congM(-1),c('M')],
 7:['7','CONST','',c('7'),()=>ds('Hằng số', HANG.map(([k,v,t])=>({t:`${k.replace(/_(.)/,'<sub>$1</sub>')} <small>${t}</small>`, f:()=>{ ve0(); go0('hs:'+k.replace('_','')+':'+v); }})), {k:'tinh'})],
 8:['8','CONV','',c('8'),()=>ds('Đổi đơn vị', DOI.map(([t,v])=>({t, f:()=>{ ve0(); if(Array.isArray(v)) go0('÷',...phim(v[1])); else go0('×',...phim(v)); }})), {k:'tinh'})],
 9:['9','RESET','',c('9'),()=>ds('RESET', [{t:'Xoá cài đặt', f:()=>{ const g = goc(); m = {...m, don:g.don, so:g.so, phay:g.phay, cuc:false}; xongXoa(); }},{t:'Xoá các biến nhớ', f:()=>{ m.bien = {}; m.mt = {}; m.ans = m.preans = O; xongXoa(); }},{t:'Xoá tất cả', f:()=>{ m = {...goc(), mau:m.mau}; MO.bang.cu = null; xongXoa(); }}], {k:'tinh'})],
 4:['4','','',c('4')], 5:['5','♥ MH','',c('5'),()=>{ man = {k:'kq', t:'Thầy Minh Hoàng nhắn em', rows:[{h:'<p>Mỗi ngày em chỉ cần nỗ lực hơn một ít, thì ngày em chạm tay đến thành công đang rất gần.</p>'}], i:0, kieu:'dung', lui:man}; }], 6:['6','','Mod',c('6'),null,c('Mod(')],
 nhan:['×','<i>n</i>P<i>r</i>','GCD',c('×'),c('nPr'),c('GCD(')], chia:['÷','<i>n</i>C<i>r</i>','LCM',c('÷'),c('nCr'),c('LCM(')],
 1:['1','','',c('1')], 2:['2','','',c('2')], 3:['3','','',c('3')],
 cong:['+','Pol','Int',c('+'),c('Pol('),c('Int(')], tru:['−','Rec','Intg',c('−'),c('Rec('),c('Intg(')],
 0:['0','Rnd','',c('0'),c('Rnd(')], cham:['<b class="phay">,</b>','Ran#','RanInt',c('.'),c('Ran#'),c('RanInt(')],
 mu10:['×10<sup><i>x</i></sup>','π','<i>e</i>',c('e10'),c('π'),c('e')], ans:['Ans','%','PreAns',c('Ans'),c('%'),c('PreAns')],
 bang:['=','≈','',()=>nutBang(),()=>nutBang(true)],
 del:['DEL','INS','UNDO',()=>{ if(man.k==='tinh' && kq){ if(kq.loi) kq = null; else { kq = null; phan = null; ed.cur = {r:ed.row,i:ed.row.length}; } return; } if(!goDuoc()) return; if(man.k==='nhap' && man.dai && !ed.row.length){ man.o.splice(Math.floor(man.i/man.cot),1); return; } lui = [chep(ed.row)]; xoa(); },()=>{ chen = !chen; },()=>{ if(lui && goDuoc() && !kq){ const c = chep(ed.row); moi(lui[0]); lui = [c]; } }],
 ac:['AC','OFF','',()=>{ if(man.k==='tinh'){ if(ed.row.length) lui = [chep(ed.row)]; moi(); kq = null; phan = null; suI = -1; } else if(man.k==='nhap' && ed.row.length) moi(); else veTruoc(); },()=>{ man = {k:'tat'}; }]
};
P.bp[5] = ()=>{}; const HE = {bp:10, lt:16, log:2, ln:8};
function xongXoa(){ luu(); m.che==='tinh' || (m.che = 'tinh'); MO.tinh(); noi('Đã xoá'); }
function fact(){ if(man.k==='tinh' && kq && kq.v && Number.isInteger(kq.v.x) && kq.v.x>1 && kq.v.x<1e10) kq.h = kq.h ? null : L.phanTich(kq.v.x).map(([p,k])=>p+(k>1?`<sup>${k}</sup>`:'')).join('×'); else noi('FACT dùng sau khi ra số nguyên dương'); }
function eng(d){ if(man.k==='tinh' && kq && kq.v && !kq.v.M && !kq.v.y){ kq.lech = kq.h && kq.lech!==undefined ? kq.lech+d : 0; const x = kq.v.x, h = L.kyThuat(x,kq.lech,may()); kq.h = h; } }
function recall(){ ds('RECALL', L.BIEN.map(b=>({t:`${b} = ${viet(m.bien[b]||O)}`, f:()=>{ ve0(); go0(b); }})), man.k==='nhap'?man:{k:'tinh'}); if(man.lui.k==='nhap'){ const n = man.lui; man.items.forEach((x,i)=>{ x.f = ()=>{ man = n; go0(L.BIEN[i]); }; }); } }
function nutBang(tp){
  if(man.k==='ds') return chon(man.i);
  if(man.k==='nhap') return oTiep();
  if(man.k==='kq' || man.k==='bang'){ if(man.k==='kq' && man.i<man.rows.length-1) man.i++; else veTruoc(); return; }
  if(phan && phan.i<phan.ds.length-1){ try{ kq = {...chayDong(phan.ds[++phan.i]), con:phan.i<phan.ds.length-1}; }catch(e){ kq = {loi:baoLoi(e)}; phan = null; } return; }
  if(kq && kq.calc && !tp) return calc();
  bang(tp);
}
function bam(k){
  if(man.k==='tat'){ if(k==='on') { ve0(); moi(); kq = null; if(!tinhToan()) MO[m.che](); } veMan(); return; }
  if(cho && BIEN_PHIM[k]){ gan(BIEN_PHIM[k]); S = A = false; veMan(); return; }
  if(k==='shift'){ S = !S; A = false; veMan(); return; } if(k==='alpha'){ A = !A; S = false; veMan(); return; }
  const s = S, a = A; S = A = false; cho = null;
  if(huong[k]) huong[k]();
  else if(k==='menu'){ if(man.k==='nhap' && man.bo) man.bo(); if(s) caiDat(); else menu(); }
  else if(k==='on'){ ve0(); moi(); kq = null; phan = null; if(!tinhToan()) MO[m.che](); }
  else if(man.k==='ds' && !s && !a && (/^\d$/.test(k) || (BIEN_PHIM[k] && 'ABCDEF'.includes(BIEN_PHIM[k])))){ const i = man.items.findIndex((x,i)=>nhanDs(x,i)===(/^\d$/.test(k)?k:BIEN_PHIM[k])); if(i>=0) chon(i); }
  else if(m.che==='he' && man.k==='tinh' && HE[k] && !s){ doiHe(HE[k]); }
  else if(m.che==='he' && man.k==='tinh' && m.co===16 && !s && 'ABCDEF'.includes(BIEN_PHIM[k]||'-') && (k!=='neg' || a)){ go0(BIEN_PHIM[k]); }
  else if(P[k]){ const f = P[k][s?4:a?5:3]; if(['ds','kq','bang'].includes(man.k) && !['bang','ac','sd','5'].includes(k) && !(k==='9'&&s) && !(k==='optn'&&s)) { veMan(); return; } if(f) f(); }
  veMan();
}
const nhanDs = (x,i) => x.so!==undefined ? String(x.so) : i<9 ? String(i+1) : 'ABCDEF'[i-9]||'';

/* ---------- Vẽ ---------- */
const HANG_PHIM = [['ps','can','bp','lt','log','ln'],['neg','dms','inv','sin','cos','tan'],['sto','eng','mo','dong','sd','mc'],['7','8','9','del','ac'],['4','5','6','nhan','chia'],['1','2','3','cong','tru'],['0','cham','mu10','ans','bang']];
const TEN_DOC = {ps:'Phân số',can:'Căn bậc hai',bp:'Bình phương',lt:'Luỹ thừa',tp:'Tích phân',log:'Lôgarit cơ số bất kì',neg:'Dấu âm',dms:'Độ phút giây',inv:'Nghịch đảo',cham:'Dấu phẩy thập phân',mu10:'Nhân 10 mũ',sd:'Đổi phân số, thập phân',mo:'Mở ngoặc',dong:'Đóng ngoặc',nhan:'Nhân',chia:'Chia',cong:'Cộng',tru:'Trừ',bang:'Bằng',del:'Xoá một phím',ac:'Xoá hết'};
const nut = k => { const p = P[k]; return `<button type="button" class="p p-${k}${/^\d$/.test(k)||['cham','mu10','ans','bang','cong','tru','nhan','chia'].includes(k)?' so':''}" data-mt="${k}"${TEN_DOC[k]?` aria-label="${TEN_DOC[k]}"`:''}><span class="ph" aria-hidden="true"><span class="s">${p[1]}</span><span class="a">${p[2]}</span></span><span class="mat"><span>${p[0]}</span></span></button>`; };
function veMay(){
  el.innerHTML = `<div class="mh10"><div class="hieu"><b>MINH HOÀNG</b><span>MH-10</span></div>
   <div class="lcd" aria-live="polite"></div>
   <div class="pb"><button type="button" class="tron t-shift" data-mt="shift"><span>SHIFT</span><i></i></button><button type="button" class="tron t-alpha" data-mt="alpha"><span>ALPHA</span><i></i></button>
    <div class="dpad">${[['len','▲','Lên'],['trai','◀','Trái'],['phai','▶','Phải'],['xuong','▼','Xuống']].map(([k,t,n])=>`<button type="button" class="d-${k}" data-mt="${k}" aria-label="${n}">${t}</button>`).join('')}</div>
    <button type="button" class="tron t-menu" data-mt="menu"><span>MENU <em>SETUP</em></span><i></i></button><button type="button" class="tron t-on" data-mt="on"><span>ON</span><i></i></button>
    ${['calc','tp'].map(nut).join('')}${['x','optn'].map(nut).join('')}</div>
   ${HANG_PHIM.map(h=>`<div class="h${h.length}">${h.map(nut).join('')}</div>`).join('')}</div>`;
}
const vietKhoang = (q,k) => { const v = x=>viet(x,k), d = q.k ? '≤' : '&lt;', x = '<i>x</i>'; return !q.a && !q.b ? 'Mọi <i>x</i> thuộc ℝ' : q.a===q.b ? `${x}=${v(q.a)}` : !q.a ? `${x}${d}${v(q.b)}` : !q.b ? `${x}${q.k?'≥':'>'}${v(q.a)}` : `${v(q.a)}${d}${x}${d}${v(q.b)}`; };
function veMan(){
  if(!el || !el.isConnected) return; const g = el.querySelector('.mh10'), lcd = el.querySelector('.lcd'); dongVe = [];
  g.className = `mh10 m-${m.mau}${S?' co-s':''}${A?' co-a':''}${m.che==='he'?' co-he':''}`; g.querySelector('.phay').textContent = m.phay==='.' ? '•' : ',';
  if(man.k==='tat'){ lcd.innerHTML = ''; lcd.classList.add('tat'); return; } lcd.classList.remove('tat');
  const tt = `<div class="tt"><span class="${S||A||cho?'bat':''}">${S?'S':A?'A':cho?'STO':''}</span><span>${loiNhan ? '' : m.che==='he' ? ({10:'DEC',16:'HEX',2:'BIN',8:'OCT'})[m.co] : TEN_CHE[m.che]}</span>${loiNhan?`<span class="nhan">${loiNhan}</span>`:''}<span class="ph1">${m.bien.M && m.bien.M.x ? 'M ' : ''}${chen?'INS ':''}${m.so[0]!=='Norm'?m.so[0].toUpperCase()+' ':''}</span><button type="button" data-mt="goc" aria-label="Đổi đơn vị góc">${({D:'Độ',R:'Rad',G:'Grad'})[m.don]}</button></div>`;
  let h = '';
  if(man.k==='tinh'){
    const con = kq && kq.con ? '<small class="disp">Disp</small>' : '', r = !kq ? '' : kq.loi ? `<div class="loi1"><b>${kq.loi}</b><small>${BANG_LOI[kq.loi]||''} Bấm ◀ để sửa, AC để xoá.</small></div>` : `<div class="kq">${con}${kq.ten?`<i>${kq.ten}</i>=`:''}${kq.h || (kq.he!==undefined ? L.vietHe(kq.he,m.co) : viet(kq.v,kq.kieu))}${kq.du!==undefined?`<small class="du">L−R=${L.thapPhan(kq.du,may())}</small>`:''}</div>`;
    h = `<div class="go">${ve(phan ? phan.ds[phan.i] : ed.row, !kq)}</div>${r}`;
  } else if(man.k==='ds') h = `<div class="cuon ds${man.t==='MENU'?' luoi':''}">${man.t==='MENU'?'':`<div class="td1">${man.t}</div>`}${man.items.map((x,i)=>`<button type="button" class="${i===man.i?'on':''}" data-mt="i:${i}"><b>${nhanDs(x,i)}</b><span>${x.t}</span></button>`).join('')}</div>`;
  else if(man.k==='nhap'){
    const n = man, o = (c,i) => `<button type="button" class="${i===n.i?'on':''}" data-mt="o:${i}">${c && c.l?`<small>${c.l}</small>`:''}<span>${!c ? '' : c.bt ? (c.bt.length ? ve(c.bt,false) : `<small>${c.trong||'gõ biểu thức'}</small>`) : viet(c.v)}</span></button>`;
    const cs = n.dai ? [...n.o.flat(), ...Array(n.cot).fill(null)] : n.o;
    h = `<div class="cuon nh1"><div class="td1">${n.t}${n.g?` <small>${n.g}</small>`:''}</div><div class="luoi1" style="grid-template-columns:${n.dai?'22px ':''}repeat(${n.cot},minmax(${n.cot>1?'52px':'0'},1fr))">${n.dau?(n.dai?'<em></em>':'')+n.dau.map(d=>`<em>${d}</em>`).join(''):''}${cs.map((c,i)=>(n.dai&&i%n.cot===0?`<em>${i/n.cot+1}</em>`:'')+o(c,i)).join('')}</div></div>
     <div class="duoi"><div class="go">${ve(ed.row,true)}</div><button type="button" data-mt="tinh">${n.t.startsWith('Mat')||n.t.startsWith('Vct')?'Lưu':'Tính'}</button></div>`;
  } else if(man.k==='kq') h = `<div class="cuon kq1"><div class="td1">${man.t}</div>${man.rows.map((r,i)=>`<div class="${i===man.i && man.rows.length>1?'on':''}">${r.l?`<small>${r.l}</small>`:''}<span>${r.h || (r.kh ? vietKhoang(r.kh,man.kieu) : r.d ? so3(r.d) : viet(r.v,man.kieu)+(r.duoi||''))}</span></div>`).join('')}</div>`;
  else if(man.k==='bang') h = `<div class="cuon bg"><table><tr>${man.dau.map(d=>`<th>${d}</th>`).join('')}</tr>${man.rows.map((r,i)=>`<tr class="${i===man.i?'on':''}">${r.map(v=>`<td>${v ? viet(v,man.kieu) : '<small>không xác định</small>'}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const cu = lcd.querySelector('.cuon'), top = cu && cu.dataset.k===man.k+man.t ? cu.scrollTop : 0;
  lcd.innerHTML = tt+h; const cuon = lcd.querySelector('.cuon');
  if(cuon){ cuon.dataset.k = man.k+man.t; cuon.scrollTop = top; const on = cuon.querySelector('.on'); if(on){ const a = on.getBoundingClientRect(), b = cuon.getBoundingClientRect(); if(a.top<b.top+22) cuon.scrollTop -= b.top+22-a.top; else if(a.bottom>b.bottom) cuon.scrollTop += a.bottom-b.bottom+2; if(man.i===0) cuon.scrollTop = 0; } }
  const t = lcd.querySelector('.tro'); if(t){ const o = t.closest('.go'), a = t.getBoundingClientRect(), b = o.getBoundingClientRect(); if(a.right>b.right-6) o.scrollLeft += a.right-b.right+24; if(a.bottom>b.bottom) o.scrollTop += a.bottom-b.bottom+4; }
}
function chamO(ev){   // chạm vào công thức để đặt con trỏ
  if(!goDuoc() || (kq && man.k==='tinh')) return false; const g = ev.target.closest('.go'); if(!g) return false;
  const o = ev.target.closest('[data-o]'), d = ev.target.closest('[data-r]');
  if(o && (!d || d.contains(o))){ const [r,i] = o.dataset.o.split('.').map(Number), b = o.getBoundingClientRect(); ed.cur = {r:dongVe[r], i:i+(ev.clientX>b.left+b.width/2?1:0)}; }
  else if(d){ const r = dongVe[Number(d.dataset.r)]; ed.cur = {r, i:r.length}; }
  else ed.cur = {r:ed.row, i:ed.row.length};
  veMan(); return true;
}
function click(ev){
  const b = ev.target.closest('[data-mt]'); if(!b){ chamO(ev); return; }
  const k = b.dataset.mt;
  if(k==='goc'){ m.don = m.don==='D' ? 'R' : 'D'; luu(); if(kq && kq.v && man.k==='tinh') bang(); noi(m.don==='D'?'Góc tính theo độ':'Góc tính theo rađian'); veMan(); return; }
  if(k.startsWith('i:')){ chon(Number(k.slice(2))); veMan(); return; }
  if(k==='tinh'){ oXong(); veMan(); return; }
  if(k.startsWith('o:')){ const n = man, i = Number(k.slice(2)); if(ed.row.length){ oTiep(); if(ed.row.length || man!==n){ veMan(); return; } } const c = n.dai ? null : n.o[i]; n.i = i; if(c && c.bt && c.bt.length) moi(chep(c.bt)); veMan(); return; }
  bam(k);
}
const BAN = {'+':'cong','-':'tru','*':'nhan','/':'chia','.':'cham',',':'cham','(':'mo',')':'dong','Enter':'bang','=':'bang','Backspace':'del','Delete':'ac','ArrowLeft':'trai','ArrowRight':'phai','ArrowUp':'len','ArrowDown':'xuong','x':'x','^':'lt'};
document.addEventListener('keydown', ev => {
  if(!el || !el.isConnected || !el.offsetParent && getComputedStyle(el).position!=='fixed' || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  const a = document.activeElement; if(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return; if(document.querySelector('.modal.on')) return;
  const k = /^\d$/.test(ev.key) ? ev.key : BAN[ev.key]; if(!k) return; if(ev.key==='Enter' && a && a.tagName==='BUTTON' && !el.contains(a)) return;
  ev.preventDefault(); S = A = false; bam(k);
});
return {gan(e){ if(el) el.innerHTML = ''; el = e; veMay(); if(!e.dataset.mh){ e.dataset.mh = 1; e.addEventListener('click',click); } if(man.k==='tinh' && !tinhToan()) MO[m.che](); veMan(); }, bam, get man(){ return man; }};
})();
