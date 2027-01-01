/* MH-10, máy tính của lớp thầy Minh Hoàng: phần giao diện và phím bấm. Phần tính toán ở tinh.js.
   Chỗ các phím, tên menu và thứ tự bấm theo đúng máy Fx799VN để học sinh bấm máy thật hay bấm trên web đều như nhau. Mã, hình vẽ, biểu tượng đều tự làm.
   window.MayTinh.gan(el): vẽ máy vào el (gọi lại với el khác thì máy chuyển sang đó, giữ nguyên phép tính đang gõ). */
window.MayTinh = (() => {
'use strict';
const L = window.MayTinhLoi, KHO = 'mh10b', {R, Q, O, add, sub, mul, div, sq, sqrt, mag, dot, cross, vec} = L;
const LOI = {'Math ERROR':'Lỗi phép tính','Syntax ERROR':'Lỗi cú pháp','Dimension ERROR':'Lỗi kích thước','Argument ERROR':'Lỗi đối số',"Can't Solve":'Không giải được','Time Out':'Ngắt AC','Stack ERROR':'Lỗi ngăn xếp'};

/* ---------- Bộ nhớ ----------
   nx: nhập/xuất 1..4 · don: đơn vị góc · so: dạng số · hon: kết quả hỗn số · tan: cột tần số · kph: nghiệm phức · mg: có g(x) · th: số tuần hoàn · tuDong: tự đóng ngoặc */
const datGoc = () => ({nx:1, don:'D', so:['Norm',1], kt:false, hon:false, cuc:false, tan:false, kph:true, mg:true, th:true, phay:'.', cach:false, tuDong:false});
const goc = () => ({...datGoc(), ng:'vi', sang:0, che:'tinh', phu:'', co:10, bien:{}, mt:{}, tap:{}, ans:O, preans:O, su:[], o:1});
let m = goc();
const nhom = (b,f) => Object.fromEntries(Object.entries(b||{}).map(([k,v])=>[k,f(v)])), catKq = k => k && {...k, v:k.v && !k.v.cap && !k.v.chu ? L.cat(k.v) : undefined, h:k.h || (k.v && (k.v.cap||k.v.chu) ? viet(k.v) : undefined), he:k.he===undefined ? undefined : String(k.he)}, layKq = k => k && {...k, v:k.v ? L.lay(k.v) : undefined, he:k.he===undefined ? undefined : BigInt(k.he)};
try{ const o = JSON.parse(localStorage.getItem(KHO)); if(o) m = {...m, ...o, bien:nhom(o.bien,L.lay), mt:nhom(o.mt,L.lay), tap:nhom(o.tap,t=>({k:t.k, v:t.v.map(L.lay)})), ans:L.lay(o.ans), preans:L.lay(o.preans), su:o.su.map(s=>({row:s.row, kq:layKq(s.kq)}))}; }catch(e){ m = goc(); }
const luu = () => { try{ localStorage.setItem(KHO, JSON.stringify({...m, bien:nhom(m.bien,L.cat), mt:nhom(m.mt,L.cat), tap:nhom(m.tap,t=>({k:t.k, v:t.v.map(L.cat)})), ans:L.cat(m.ans), preans:L.cat(m.preans), su:m.su.slice(-20).map(s=>({row:s.row, kq:catKq(s.kq)}))})); }catch(e){} };
const DONG_CHE = ['mt','vt','tk','sh','hh','he'];                       // các mục máy thật luôn viết trên một dòng
const motDong = () => DONG_CHE.includes(m.che) || m.nx>2;
const may = () => ({...m, phuc:m.che==='phuc', tk:tkTinh, tron:x=>m.so[0]==='Fix' ? x.toFixed(m.so[1]) : m.so[0]==='Sci' ? x.toExponential((m.so[1]||10)-1) : x.toPrecision(10), so:m.so[0]==='Sci' ? ['Sci',m.so[1]||10] : m.so[0]==='Norm' ? ['Norm',m.so[1]] : m.so});
const viet = (v,k,dong=motDong()) => { L.PHAY.v = m.phay; L.DONG.v = dong; let h = L.viet(v,may(),k==='dung' && m.hon ? 'hon' : k); if(m.cach) h = h.replace(/(^|[^\d.,\w])(\d{4,})/g,(_,a,b)=>a+b.replace(/\B(?=(\d{3})+$)/g,'<i class="kc3"></i>')); return h; };
// nhập/xuất 1 dòng: máy chỉ tự ra phân số khi trong phép tính có dấu ⌟ và không có số thập phân; có độ phút giây thì ra độ phút giây
const kieuGoc = row => row && row.includes('°') ? 'dms' : m.nx===2 || m.nx===4 || row && motDong() && (!row.includes('⌟') || row.includes('.')) ? 'tp' : 'dung';
const TK = {'x̄':'<i class="ng">x</i>','ȳ':'<i class="ng">y</i>','Σx':'Σx','Σx2':'Σx²','Σy':'Σy','Σy2':'Σy²','Σxy':'Σxy','Σx3':'Σx³','Σx2y':'Σx²y','Σx4':'Σx⁴','σ2x':'σ²x','σx':'σx','s2x':'s²x','sx':'sx','σ2y':'σ²y','σy':'σy','s2y':'s²y','sy':'sy','Q1':'Q₁','Q3':'Q₃','x̂':'<i class="mu">x</i>','ŷ':'<i class="mu">y</i>','t':'<i class="mt3">▸</i>t'};
const f_ = (a,b) => `${a}<sub>${b}</sub>`, HS = {hg:'ħ',c0:f_('c',0),e0:f_('ε',0),mu0:f_('µ',0),Z0:f_('Z',0),lp:f_('l','p'),tp:f_('t','p'),muN:f_('µ','N'),muB:f_('µ','B'),phi0:f_('φ',0),G0:f_('G',0),KJ:f_('K','J'),RK:f_('R','K'),mp:f_('m','p'),mn:f_('m','n'),me:f_('m','e'),mmu:f_('m','µ'),a0:f_('a',0),al:'α',re:f_('r','e'),lc:f_('λ','c'),gp:f_('γ','p'),lcp:f_('λ','cp'),lcn:f_('λ','cn'),Ri:f_('R','∞'),mup:f_('µ','p'),mue:f_('µ','e'),mun:f_('µ','n'),mumu:f_('µ','µ'),mt:f_('m','τ'),NA:f_('N','A'),Vm:f_('V','m'),c1:f_('c',1),c2:f_('c',2),sg:'σ',RK9:f_('R','K-90'),KJ9:f_('K','J-90')};

/* ---------- Ô gõ công thức ----------
   Dòng là mảng phím, khuôn (phân số, căn…) chứa dòng con. Con trỏ là {r: dòng, i: vị trí}. */
let ed = {row:[], cur:null}, chen = false;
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
const CHU = {'neg':'−','e10':'<i class="nh">×10</i>','asin(':'sin<sup>−1</sup>(','acos(':'cos<sup>−1</sup>(','atan(':'tan<sup>−1</sup>(','asinh(':'sinh<sup>−1</sup>(','acosh(':'cosh<sup>−1</sup>(','atanh(':'tanh<sup>−1</sup>(','Trn(':'Trn(','x':'<i>x</i>','y':'<i>y</i>','z':'<i>z</i>','e':'<i>e</i>','i':'<i>i</i>','nPr':'<b class="nh">P</b>','nCr':'<b class="nh">C</b>','ReP(':'Re(','ImP(':'Im(','ᵒ':'<sup>o</sup>','ʳ':'<sup>r</sup>','ᵍ':'<sup>g</sup>','⑩':'<i class="nh">10</i>','ˣ√(':'<sup><i>x</i></sup>√(','∫(':'∫(','d/dx(':'d/d<i>x</i>(','RanInt(':'RanInt#(','²':'<sup>2</sup>','³':'<sup>3</sup>','⁻¹':'<sup>−1</sup>','³√(':'<sup>3</sup>√(','xnor':' xnor ','°':'<i class="do">°</i>','π':'<i>π</i>','and':' and ','or':' or ','xor':' xor '};
let dongVe = [];
function ve(r, tro){   // tro: có vẽ con trỏ không
  const id = dongVe.push(r)-1, o = r.map((t,i)=>{
    const c = tro && ed.cur.r===r && ed.cur.i===i ? '<b class="tro"></b>' : '';
    if(typeof t==='string') return `${c}<span data-o="${id}.${i}">${t==='.' ? m.phay : t.startsWith('hs:') ? HS[t.split(':')[1]]||t.split(':')[1] : /^(dv|kt):/.test(t) ? t.split(':')[1].replace('▸','<i class="mt3">▸</i>') : /^(tk|tf):/.test(t) ? TK[t.slice(3)]||t.slice(3) : CHU[t]||t}</span>`;
    const a = t.a.map(x=>ve(x,tro)), H = {
      frac:()=>`<span class="ps"><span>${a[0]}</span><span>${a[1]}</span></span>`,
      mix:()=>`${a[0]}<span class="ps"><span>${a[1]}</span><span>${a[2]}</span></span>`,
      sqrt:()=>`<span class="cn"><span class="cs">√</span><span class="ct">${a[0]}</span></span>`,
      root:()=>`<span class="cn"><sup class="cb">${a[0]}</sup><span class="cs">√</span><span class="ct">${a[1]}</span></span>`,
      pow:()=>`<sup>${a[0]}</sup>`,
      logb:()=>`log<sub>${a[0]}</sub>(${a[1]})`,
      abs:()=>`<span class="td">${a[0]}</span>`,
      int:()=>`<span class="tp"><span class="kh">∫</span><span class="cx"><span>${a[2]}</span><span>${a[1]}</span></span>${a[0]}<span class="dx">d<i>x</i></span></span>`,
      diff:()=>`<span class="tp"><span class="ps"><span>d</span><span>d<i>x</i></span></span>(${a[0]})<sub class="tai">x=${a[1]}</sub></span>`,
      sum:()=>`<span class="tp"><span class="tg"><span>${a[2]}</span><b>Σ</b><span>x=${a[1]}</span></span>(${a[0]})</span>`,
      prod:()=>`<span class="tp"><span class="tg"><span>${a[2]}</span><b>Π</b><span>x=${a[1]}</span></span>(${a[0]})</span>`};
    return `${c}<span class="kn" data-o="${id}.${i}">${H[t.t]()}</span>`; }).join('');
  const cuoi = tro && ed.cur.r===r && ed.cur.i===r.length ? '<b class="tro"></b>' : '';
  return `<span class="dg" data-r="${id}">${o}${cuoi}${!r.length && r!==ed.row ? '<span class="tr"></span>' : ''}</span>`;
}

/* ---------- Màn hình ----------
   man.k: 'go' gõ và ra kết quả · 'ds' danh sách chọn · 'hoi' hỏi một số · 'menu' · 'tin' dòng chữ · 'loi' · 'calc' hỏi giá trị biến · 'fx' gõ f(x)
   'o' bảng ô số (hệ, đa thức, ma trận…) · 'h' nhập theo dòng · 'c' chọn đối tượng · 'b' bảng dữ liệu · 'r' lần lượt từng kết quả · 's' bảng số đặc trưng · 'x' kết quả một màn hình · 'tat' */
let man = {k:'go'}, kq = null;     // kq: {v, kieu} | {h} | {he} sau khi bấm =
let S = false, A = false, cho = null, el = null, suI = -1, phan = null;   // cho: đang chờ chọn biến (STO) · phan: các phép nối bằng dấu :
const NHAN = 'ABCDEF';
const nhanSo = i => i<9 ? String(i+1) : NHAN[i-9] || ['M','x'][i-15];
const dauDong = () => m.che==='sh' ? ({fact:['FACT:'],gcd:['GCD('],lcm:['LCM(']})[m.phu]||[] : [];
const nhanDuoi = () => ({mt:'Ma trận', vt:'Vectơ', ds:'Đúng/Sai', tk:m.phu==='nhom' ? 'Dữ liệu ghép nhóm' : `Thống kê<br>Tính tkê ${m.phu==='hai'?2:1}-biến`, sh:({tap:'Tập hợp', fact:'thừa số ngtố', gcd:'ước chung lnhất', lcm:'bội chung nnhất'})[m.phu], hh:({Point:'Điểm',d:'Đường thẳng',P:'Mặt phẳng',C:'Đường tròn',S:'Mặt cầu'})[m.phu]})[m.che]||'';
const coGo = () => ['tinh','phuc','he','ds'].includes(m.che) || (['mt','vt','tk','sh','hh'].includes(m.che) && !!m.phu);
function veGo(row){ man = {k:'go'}; kq = null; phan = null; suI = -1; moi(row || dauDong()); }
const ds = (t, trang, o={}) => { man = {k:'ds', t, trang, p:0, cot:1, ...o}; };
const muc = (ts, f, tu=0) => ts.map((t,i)=>({n:nhanSo(i+tu), t, f:()=>f(i,t)}));
const hoi = (dong, a, b, f, lui) => { man = {k:'hoi', dong, a, b, f, lui}; };
const nhapO = o => { man = {k:'o', i:0, ...o}; moi(); };
const nhapH = o => { man = {k:'h', i:0, ...o}; moi(); };
const kqs = (d, xong) => { man = {k:'r', d, i:0, kieu:kieuGoc(), xong}; };
const baoLoi = (e, ve) => { if(!e.may) console.warn(e); man = {k:'loi', t:LOI[e.may]||'Lỗi phép tính', ve}; };
const thu = (f, n) => { try{ L.chay(f, may()); }catch(e){ baoLoi(e, ()=>{ man = n; moi(); }); } };
const tai = (n, f) => { let v; try{ v = L.tinh(n,{...may()}); if(v.M) throw L.loi('Syntax ERROR'); }catch(e){ const g = man, r = ed.row; baoLoi(e, h=>{ man = g; moi(h==='ac' ? [] : r); }); return; } f(v); };
const o0 = n => Array.from({length:n},()=>O);

/* Phép tính chính */
function chayDong(row){
  if(m.che==='he'){ const v = L.heDem(row,m.co); m.preans = m.ans; m.ans = R(Number(v)); return {he:v}; }
  if(m.che==='ds') return {h:L.dungSai(row,may()) ? 'Đúng' : 'Sai'};
  if(row[0]==='FACT:'){ const v = L.tinh(row.slice(1),may()), n = L.nguyen(v); if(n<2 || n>=1e10) throw L.loi('Math ERROR'); m.preans = m.ans; m.ans = v; return {h:vietTS(n)}; }
  let r = row; if(m.tuDong){ const thieu = r.reduce((s,t)=>s+(typeof t==='string' ? t.endsWith('(') ? 1 : t===')' ? -1 : 0 : 0),0); if(thieu>0) r = row = [...r,...Array(thieu).fill(')')]; }
  const v = L.tinh(r,may());
  if(v.cap && v.cap[0]!==''){ m.bien.x = v.cap[1]; m.bien.y = v.cap[3]; }
  if(v.M){ m.mt[(v.vec ? m.che==='hh' ? 'Point' : 'Vct' : 'Mat')+'Ans'] = v; } else { m.preans = m.ans; m.ans = v.cap ? v.cap[1] : v; }
  return {v, kieu:kieuGoc(r)};
}
const vietTS = n => L.phanTich(n).map(([p,k])=>p+(k>1?`<sup>${k}</sup>`:'')).join('×');
function bang(tp){
  if(!ed.row.length) return; const row = ed.row, cac = L.tach(row);
  try{ const k = chayDong(cac[0]); if(tp && k.v && !k.v.cap) k.kieu = 'tp';
    if(k.v && k.v.M && !k.v.y) { const M = k.v.M, ten = (k.v.vec ? m.che==='hh' ? 'Point' : 'Vct' : 'Mat')+'Ans'; luu(); man = {k:'o', loai:'mt', doc:1, t:ten+'=', cot:M[0].length, v:M.flat(), i:0, dung:k.v.vec, ac:()=>veGo(), ten}; if(k.v.vec && M.length===1){ man.cot = 1; } moi(); return; }
    kq = k; phan = cac.length>1 ? {ds:cac, i:0} : null; if(phan) kq.con = 1; suGhi(row, kq); }
  catch(e){ baoLoi(e, h=>{ man = {k:'go'}; kq = null; moi(h==='ac' ? dauDong() : row); }); return; }
  luiLai = null; luu();
}
function suGhi(row,k){ if(!['tinh','phuc','he','ds'].includes(m.che)) return; m.su = m.su.concat([{row:chep(row), kq:{...k}}]).slice(-20); suI = m.su.length-1; }
function xemSu(d){ const n = suI<0 ? m.su.length : suI, i = n+d; if(!m.su.length || i<0 || i>=m.su.length) return; suI = i; moi(chep(m.su[i].row)); kq = {...m.su[i].kq}; phan = null; }
function hoiBien(solve){
  if(!ed.row.length || ['he','ds'].includes(m.che) || m.phu==='fact' || kq && kq.v===undefined && !kq.calc) return; const row = ed.row, bien = [...L.bienTrong(row)], an = bien.includes('x') ? 'x' : bien[0];
  if(solve ? !an || m.che!=='tinh' : row.includes('=')) return;
  if(!bien.length) return bang();
  man = {k:'calc', row, bien:solve ? [...bien.filter(b=>b!==an),an] : bien, i:0, an:solve ? an : null}; kq = null; moi();
}
function calcXong(){
  const {row,an,i} = man; if(ed.row.length){ tai(ed.row, v=>{ m.bien[man.bien[man.i]] = v; if(man.i<man.bien.length-1) man.i++; moi(); luu(); if(man.an && !(i<man.bien.length-1)) calcXong(); }); return; }
  if(i<man.bien.length-1){ man.i++; return; }
  const cu = man; man = {k:'go'}; moi(row);
  if(!an){ bang(); if(kq) kq.calc = 1; return; }
  try{ const r = L.giai(row,may(),L.thuc(m.bien[an]||O).x,an); m.bien[an] = r.v; m.preans = m.ans; m.ans = r.v; kq = {h:' ', giai:{an, x:r.v.x, du:r.du}, calc:2}; suGhi(row,kq); luu(); }
  catch(e){ baoLoi(e, h=>{ if(h==='ac') veGo(); else { man = cu; man.i = 0; moi(); } }); }
}
/* ---------- MENU ---------- */
const TEN_CHE = [['tinh','Ptính thường'],['phuc','Số phức'],['he','Hệ đếm cơ số N'],['mt','Ma trận'],['vt','Vectơ'],['tk','Thống kê'],['sh','Số học'],['bang','Bảng giá trị'],['pt','Ptrình/HệPtrình'],['bpt','Bất Ptrình'],['ds','Đúng/Sai'],['tl','Tỉ lệ thức'],['hh','Hình học']];
const menu = () => { man = {k:'menu', i:Math.max(0,TEN_CHE.findIndex(c=>c[0]===m.che))}; };
function moChe(k){ m.che = k; m.phu = ''; m.co = 10; luu(); S = A = false; kq = null; moi(); MO[k](); }
const phu = p => { m.phu = p; luu(); veGo(); };
const MO = {
  tinh:()=>veGo(), phuc:()=>veGo(), he:()=>veGo(), ds:()=>veGo(),
  mt:()=>{ m.phu = 'mt'; chonMT(); }, vt:()=>{ m.phu = 'vt'; chonMT(); },
  sh:()=>chonSH(), hh:()=>chonHH(), tk:()=>chonTK(),
  tl:()=>ds('', [muc(['A:B=X:D','A:B=C:X'], i=>nhapO({loai:'tl', kieu:i, v:o0(3), cot:3, xong(v){ const n = man; thu(()=>kqs([{d:[], l:'X=', v:div(mul(v[i?1:0],v[2]),v[i?0:1])}], ()=>{ man = n; n.i = 0; }),n); }}))]),
  bang(){ man = {k:'fx', ten:'f'}; moi(chep(MO.f||[])); ed.cur.i = 0; },
  pt:()=>ds('', [muc(['Hệ phương trình','Phương trình'], i=>i ? hoi(['Phương trình','đa thức bậc?'],2,4,b=>moDT(b,''),()=>MO.pt()) : hoi(['Hệ phương trình','Số lượng ẩn số?'],2,4,moHe,()=>MO.pt()))]),
  bpt:()=>hoi(['Bất Ptrình','đa thức bậc?'],2,4,b=>ds('', [muc(['>0','<0','≥0','≤0'].map(d=>mauDT(b)+d.replace('<','&lt;')), i=>moDT(b,'><≥≤'[i]))], {lui:()=>MO.bpt()}))
};
const MU = ['','x','x²','x³','x⁴'], mauDT = b => Array.from({length:b+1},(_,i)=>'abcde'[i]+MU[b-i]).join('+'), DUOI = '₀₁₂₃₄';
function moHe(n){ nhapO({loai:'he', cot:n+1, v:o0(n*(n+1)), xong(v){ const g = man, ve = ()=>{ man = g; g.i = 0; }; thu(()=>{ const r = L.he(Array.from({length:n},(_,i)=>v.slice(i*(n+1),(i+1)*(n+1)))); kqs(r.loai===1 ? r.x.map((x,i)=>({d:[], l:'xyzt'[i]+'=', v:x})) : [{d:[], h:r.loai ? 'Vô số nghiệm' : 'Vô nghiệm'}], ve); },g); }}); }
function moDT(b,dau){ nhapO({loai:'dt', cot:3, bac:b, dau, t:mauDT(b)+(dau ? dau.replace('<','&lt;')+'0' : ''), v:o0(b+1), xong(v){ const g = man, ve = ()=>{ man = g; g.i = 0; }; thu(()=>{
    const p = v.map(L.thuc); if(p[0].x===0) throw L.loi('Math ERROR');
    if(dau){ const k = L.batPT(p,dau); if(!k.length) return kqs([{d:[], h:'Vô nghiệm'}],ve); if(!k[0].a && !k[0].b) return kqs([{d:[], h:'Tất cả số thực'}],ve); let c = 0; const A_ = []; const ten = v=>{ A_.push(v); return 'abcdefgh'[c++]; };
      const khac = k.length===2 && !k[0].a && !k[1].b && k[0].b.x===k[1].a.x && !k[0].k;
      const viet1 = f => khac ? `x≠${f(k[0].b)}` : k.map(q=>{ const s = q.k ? '≤' : '&lt;'; return q.a===q.b ? `x=${f(q.a)}` : !q.a ? `x${s}${f(q.b)}` : !q.b ? `${f(q.a)}${s}x` : `${f(q.a)}${s}x${s}${f(q.b)}`; }).join(',');
      const mau = viet1(ten); return kqs([{d:[mau], bpt:kieu=>viet1(x=>viet(x,kieu)), moc:A_}],ve); }
    const n = L.daThuc(p), t = b===4 ? 'ax⁴+bx³+...x+e=0' : mauDT(b)+'=0', r = n.filter(q=>m.kph || q.v.y===0), d = r.map((q,i)=>({d:[t], l:r.length>1 ? `x${DUOI[i+1]}=` : 'x=', v:q.v}));
    if(!d.length) d.push({d:[], h:'Vô nghiệm'});
    if(b===2){ const x = div(p[1],mul(R(-2),p[0])), h = `${p[0].x>0?'GTNN':'GTLN'} y=${mauDT(2)}`; d.push({d:[h],l:'x=',v:x},{d:[h],l:'y=',v:L.tinhDT(p,x)}); }
    if(b===3){ const ct = L.daThuc(L.dh(p)).filter(q=>q.v.y===0 && q.b===1).map(q=>q.v); if(ct.length<2) d.push({d:[], h:'Không có CĐ/CT'}); else { if((ct[0].x>ct[1].x)===(p[0].x>0)) ct.reverse(); ct.forEach((x,i)=>{ const h = [`Cực ${i?'tiểu':'đại'} của`,'y='+mauDT(3)]; d.push({d:h,l:'x=',v:x},{d:h,l:'y=',v:L.tinhDT(p,x)}); }); } }
    kqs(d, ve); },g); }}); }
/* Bảng giá trị */
function fxXong(){
  const f = man.ten, r = ed.row; if(f==='f' && !r.length) return; MO[f] = chep(r);
  if(f==='f' && m.mg){ man = {k:'fx', ten:'g'}; moi(chep(MO.g||[])); ed.cur.i = 0; return; }
  phamVi();
}
function phamVi(){ const p = MO.pv || [R(1),R(5),R(1)]; nhapH({t:'Phạm vi bảng', hang:[' Bđầu :',' Kthúc:',' Bước :'].map((l,i)=>({l, v:p[i]})), ac:()=>MO.bang(), xong(v){ const n = man; MO.pv = v; thu(()=>{ const [a,b,h] = v.map(L.thuc); if(h.x===0 || (b.x-a.x)/h.x<0) throw L.loi('Argument ERROR'); const k = Math.floor((b.x-a.x)/h.x+1e-9)+1; if(k>(m.mg && MO.g && MO.g.length ? 30 : 45)) throw L.loi('Argument ERROR');
    const F = ['f','g'].filter(c=>c==='f' || m.mg && MO.g && MO.g.length), tinh1 = x => F.map(c=>{ try{ return L.tinh(MO[c],{...may(),bien:{...m.bien,x}}); }catch(e){ if(e.may!=='Math ERROR') throw e; return null; } });
    const rows = Array.from({length:k},(_,i)=>{ const x = add(a,mul(R(i),h)); return [x,...tinh1(x)]; });
    man = {k:'b', dau:['<i>x</i>',...F.map(c=>c+'(x)')], rows, i:0, c:0, chiX:1, tinh1, ac:()=>MO.bang()}; moi(); },n); }}); }
/* Ma trận, vectơ */
const TT = () => m.che==='vt' ? ['Vct','vectơ',4] : ['Mat','ma trận',4];
function chonMT(sua1){ const [T,t] = TT(), v = m.che==='vt'; ds(`${sua1?'Sửa':'Tạo'} ${t}`, [muc(['A','B','C','D'].map(c=>T+c), (i,ten)=>{ if(sua1){ if(m.mt[ten]) nhapM(ten); return; }
    if(v) hoi([ten,'Kích thước?'],2,3,n=>{ m.mt[ten] = {M:[o0(n)], vec:true}; nhapM(ten); },()=>chonMT()); else hoi([ten,'Số dòng?'],1,4,r=>hoi([ten,'Số cột?'],1,4,c=>{ m.mt[ten] = {M:Array.from({length:r},()=>o0(c))}; nhapM(ten); },()=>chonMT()),()=>chonMT()); })], {cot:2, lui:sua1===undefined && !man.go ? null : ()=>optn()}); }
function nhapM(ten){ const M = m.mt[ten], vec = !!M.vec, c = vec ? 1 : M.M[0].length; nhapO({loai:'mt', t:ten+'=', cot:c, v:M.M.flat(), luu(v){ m.mt[ten] = vec ? {M:[v], vec:true} : {M:Array.from({length:v.length/c},(_,i)=>v.slice(i*c,(i+1)*c))}; luu(); }, ac:()=>veGo()}); }
/* Số học */
function chonSH(lui){ ds('', [muc(['Tập hợp','Thừa số ngtố','UCLN','BCNN'], i=>[()=>{ m.phu = 'tap'; chonTap(); },()=>phu('fact'),()=>phu('gcd'),()=>phu('lcm')][i]()), muc(['Chia có dư(÷R)'], ()=>{ m.phu = ''; nhapH({t:'a÷Rb', hang:[' a     :',' b     :'].map(l=>({l,v:O})), ac:()=>chonSH(), xong(v){ const n = man; thu(()=>{ const k = L.tinh(['A','÷R','B'],{...may(),bien:{A:v[0],B:v[1]}}).cap; man = {k:'x', h:`<div>a÷Rb</div>`, hai:[['',k[1]],['Dư =',k[3]]], xong:()=>{ man = n; n.i = 0; }}; },n); }}); }, 4)], {lui}); }
const KHOANG = [['x&lt;a',0,1],['x≤a',0,1],['x>a',1,0],['x≥a',1,0],['a&lt;x&lt;b',1,1],['a≤x&lt;b',1,1],['a&lt;x≤b',1,1],['a≤x≤b',1,1]];
function chonTap(sua1){ ds(`${sua1?'Sửa':'Tạo'} tập hợp`, [muc(['A','B','C','D'].map(c=>'Tập '+c), (i)=>{ const c = NHAN[i]; if(sua1){ if(m.tap[c]) nhapTap(c,m.tap[c].k,m.tap[c].v); return; } ds('', [muc(KHOANG.slice(0,4).map(k=>k[0]),k=>nhapTap(c,k)),muc(KHOANG.slice(4).map(k=>k[0]),k=>nhapTap(c,k+4),4)], {lui:()=>chonTap()}); })], {cot:2, lui:man.go || sua1 ? ()=>optn() : ()=>chonSH()}); }
function nhapTap(c,k,cu){ nhapH({t:KHOANG[k][0], xn:1, hang:(k<4 ? ['a'] : ['a','b']).map((l,i)=>({l:` ${l}     :`, v:cu ? cu[i] : null})), ac:()=>veGo(), xong(v){ if(v.some(x=>!x)) return; const n = man; thu(()=>{ v.forEach(L.thuc); if(v[1] && (v[1].x<v[0].x || (v[1].x===v[0].x && k!==7))) throw L.loi('Argument ERROR'); m.tap[c] = {k, v}; luu(); veGo(); },n); }}); }
// tập hợp đổi ra các khoảng {a,b,ka,kb}: a, b null là vô cực; ka, kb: lấy cả đầu mút
const khoang = c => { const t = m.tap[c]; if(!t) throw L.loi('Dimension ERROR'); const [a,b] = t.v; return [[null,a,0,0],[null,a,0,1],[a,null,0,0],[a,null,1,0],[a,b,0,0],[a,b,1,0],[a,b,0,1],[a,b,1,1]][t.k]; };
const lonHon = (p,q) => { const c = (x,y,h) => x===y || (x && y && x.x===y.x) ? 0 : !x ? h : !y ? -h : x.x-y.x; return c(p,q,-1); };
function giao(p,q){ const c = lonHon(p[0],q[0]), a = c>0 ? p : c<0 ? q : [p[0],0,p[2]&&q[2]], xb = (x,y) => !x&&!y ? 0 : !x ? 1 : !y ? -1 : x.x-y.x, d = xb(p[1],q[1]), b = d<0 ? p : d>0 ? q : [0,p[1],0,p[3]&&q[3]]; const r = [a[0],b[1],a[2],b[3]]; return r[0] && r[1] && (r[0].x>r[1].x || (r[0].x===r[1].x && !(r[2]&&r[3]))) ? null : r; }
const phanBu = p => [p[0] && [null,p[0],0,p[2]?0:1], p[1] && [p[1],null,p[3]?0:1,0]].filter(Boolean);
const vn = x => x ? viet(x,'dung',true) : null;
function vietTap(ks){   // ks: 0, 1 hoặc 2 khoảng rời nhau, xếp từ trái sang phải
  if(!ks.length) return [{h:'<div>X=</div>', duoi:'Rỗng(∅)'}];
  const n1 = (k,a,b) => `${k[2]?'[':'('}${a},${b}${k[3]?']':')'}`, d = (l,v,am) => `${l} =${v===null ? (am?'−∞':'∞') : v}`;
  if(ks.length===1){ const k = ks[0]; return k[0] && k[1] && k[0].x===k[1].x ? [{h:'<div>X=</div>', duoi:vn(k[0])}] : [{h:`<div>X∈${n1(k,'a','b')}</div>`, trai:d('a',vn(k[0]),1)+'<br>'+d('b',vn(k[1]))}]; }
  const [p,q] = ks, h = `<div>${n1([0,0,p[2],q[3]],'a','b')}\\${n1([0,0,!p[3],!q[2]],'c','d')}</div>`; return [{h, trai:d('a',vn(p[0]),1)+'<br>'+d('b',vn(q[1]))},{h, trai:d('c',vn(p[1]))+'<br>'+d('d',vn(q[0]))}];
}
const TAP4 = () => 'ABCD'.split('').map(c=>'Tập '+c);
function tapGeom(){ const mo2 = (t,f) => () => { man = {k:'c', i:0, t, hang:['Giữa :','Và   :'].map(l=>({l, ds:TAP4(), i:0})), ac:()=>veGo(), xong(v){ const n = man; thu(()=>f(v[0],v[1],khoang(v[0].slice(-1)),khoang(v[1].slice(-1)),n),n); }}; }, ra = (ks,n) => { const t = vietTap(ks); man = {k:'x', cac:t, i:0, ...t[0], xong:()=>{ man = n; n.i = 0; }}; };
  ds('', [[...muc(['Chọn kiểu tính','Tương giao','Phần hợp(∪)','Phần giao(∩)'], i=>[()=>chonSH(tapGeom),
    mo2('Tương giao',(a,b,p,q,n)=>{ const bang = (x,y)=>!lonHon(x[0],y[0]) && !!x[0]===!!y[0] && (x[1]===y[1] || (x[1]&&y[1]&&x[1].x===y[1].x)) && !x[2]===!y[2] && !x[3]===!y[3], g = giao(p,q), s = bang(p,q) ? `${a} = ${b}` : g && bang(g,p) ? `${a} ∈ ${b}` : g ? `${a} ∩ ${b}` : `${a} ∉ ${b}`; man = {k:'x', h:`<div>Tương giao</div><div>Giữa :${a}</div><div>Và   :${b}</div>`, duoi:s, xong:()=>{ man = n; n.i = 0; }}; }),
    mo2('Phần Hợp',(a,b,p,q,n)=>{ if(lonHon(p[0],q[0])>0 || (!lonHon(p[0],q[0]) && q[2] && !p[2])) [p,q] = [q,p]; const cham = !p[1] || !q[0] || p[1].x>q[0].x || (p[1].x===q[0].x && (p[3]||q[2])); if(!cham) return ra([p,q],n); const d = !p[1] || !q[1] ? null : p[1].x>=q[1].x ? p[1] : q[1]; ra([[p[0],d,p[2],!d ? 0 : p[1].x===q[1].x ? p[3]||q[3] : p[1].x>q[1].x ? p[3] : q[3]]],n); }),
    mo2('Phần Giao',(a,b,p,q,n)=>{ const g = giao(p,q); ra(g ? [g] : [],n); })][i]())],
    muc(['Phần hiệu(\\)'], ()=>mo2('Phần Hiệu',(a,b,p,q,n)=>ra(phanBu(q).map(k=>giao(p,k)).filter(Boolean),n))(), 4)]); }
/* Hình học */
const LOAI = {Point:['Điểm','Tạo Điểm','Sửa Điểm',['A','B','C','D'].map(c=>'Point'+c)], d:['Đường thẳng','Nhập Đthẳng','Sửa Đthẳng',['d1','d2','d3']], P:['Mặt phẳng','Nhập mặt phẳng','Sửa mặt phẳng',['P1','P2','P3']], C:['Đường tròn','Nhập Đường tròn','Sửa Đường tròn',['C1','C2','C3']], S:['Mặt cầu','Nhập Mặt cầu','Sửa Mặt cầu',['S1','S2','S3']]};
const H = t => { const v = m.mt[t]; if(!v) throw L.loi('Dimension ERROR'); return v.M[0]; };
function chonHH(lui){ const k = Object.keys(LOAI), f = i => { m.phu = k[i]; chonVat(lui); }; ds('', [muc(k.slice(0,4).map(c=>LOAI[c][0]),f),muc(['Mặt cầu'],()=>f(4),4)], {lui}); }
function chonVat(lui, sua1){ const L1 = LOAI[m.phu]; ds(L1[sua1?2:1], [muc(L1[3],(i,ten)=>{ if(sua1){ if(m.mt[ten]) nhapVat(ten); } else if(m.phu==='Point') hoi([ten,'Kích thước?'],2,3,n=>{ m.mt[ten] = {M:[o0(n)], vec:true}; nhapVat(ten); },()=>chonVat(lui)); else { m.mt[ten] = {M:[o0({d:6,P:4,C:3,S:4}[m.phu])], vec:true}; nhapVat(ten); } })], {cot:2, lui}); }
function nhapVat(ten){ const k = m.phu, giu = v => { m.mt[ten] = {M:[v], vec:true}; luu(); }, v = m.mt[ten].M[0], ac = ()=>veGo();
  if(k==='Point') return nhapO({loai:'mt', t:ten+'=', cot:1, v:[...v], luu:giu, ac});
  if(k==='d') return nhapO({loai:'d', t:ten, cot:2, v:[...v], luu:giu, ac}); if(k==='P') return nhapO({loai:'p', t:ten, cot:3, v:[...v], luu:giu, ac});
  nhapH({t:`${ten}:(x-a)²+(y-b)²${k==='S'?'+(z-c)²':''}=R²`, nho:1, hang:(k==='S'?'abcR':'abR').split('').map((l,i)=>({l:l+' =', v:v[i]})), luu:giu, ac}); }
const vtr = a => vec(a), hieu = (p,q) => p.map((v,i)=>sub(v,q[i])), nho = v => Math.abs(v.x)<1e-10, NHO = v => Math.max(...v.map(c=>Math.abs(c.x)))<1e-10;
const mang = v => v.M[0], tich = (a,b) => mang(cross(vtr(a),vtr(b))), cham_ = (a,b) => dot(vtr(a),vtr(b)), dai = a => mag(vtr(a));
const DT = t => { const v = H(t), g = [v[0],v[2],v[4]], u = [v[1],v[3],v[5]]; if(NHO(u)) throw L.loi('Math ERROR'); return {g,u}; }, MP = t => { const v = H(t), n = v.slice(0,3); if(NHO(n)) throw L.loi('Math ERROR'); return {n, d:v[3]}; };
const kcMP = (p,mp) => div(mag(add(cham_(p,mp.n),mp.d)),dai(mp.n)), kcDT = (p,d) => div(dai(tich(hieu(p,d.g),d.u)),dai(d.u));
const diem3 = t => { const p = H(t); return p.length<3 ? [...p,O] : p; };
function viTri2(a,b){
  const x = a[0], y = b[0], bk = (d,r) => { const k = d.x-r.x; return Math.abs(k)<1e-9 ? 1 : k<0 ? 2 : 0; };
  if(x==='P' && a[1]==='o' || y==='P' && b[1]==='o') { H(a); H(b); throw L.loi('Math ERROR'); }
  if('dPCS'.indexOf(x)>'dPCS'.indexOf(y)) return viTri2(b,a);
  if(x==='d' && y==='d'){ const p = DT(a), q = DT(b), n = tich(p.u,q.u), w = hieu(q.g,p.g), vg = nho(cham_(p.u,q.u)); if(NHO(n)) return NHO(tich(w,p.u)) ? 'Trùng' : 'Song song'; return nho(cham_(w,n)) ? vg ? 'V.góc' : '1 điểm' : vg ? 'Chéo,V.góc' : 'Chéo'; }
  if(x==='d' && y==='P'){ const p = DT(a), q = MP(b); if(nho(cham_(p.u,q.n))) return nho(add(cham_(p.g,q.n),q.d)) ? 'Thuộc' : 'Song song'; return NHO(tich(p.u,q.n)) ? 'V.góc' : '1 điểm'; }
  if(x==='P' && y==='P'){ const p = MP(a), q = MP(b); if(NHO(tich(p.n,q.n))){ const i = p.n.findIndex(v=>v.x!==0), t = div(q.n[i],p.n[i]); return nho(sub(mul(p.d,t),q.d)) ? 'Trùng' : 'Song song'; } return nho(cham_(p.n,q.n)) ? 'V.góc' : 'Cắt'; }
  const c = H(b), R2 = c[c.length-1], I = y==='C' ? [c[0],c[1],O] : c.slice(0,3); if(R2.x<=0) throw L.loi('Math ERROR'); const so_ = ['K.Cắt','1 điểm','2 điểm'];
  if(x==='d') return so_[bk(kcDT(I,DT(a)),R2)]; if(x==='P'){ if(y==='C') throw L.loi('Math ERROR'); return ['K.Cắt','1 điểm','Cắt'][bk(kcMP(I,MP(a)),R2)]; }
  if(x!==y) throw L.loi('Math ERROR'); const e = H(a), r1 = e[e.length-1], J = x==='C' ? [e[0],e[1],O] : e.slice(0,3), d = dai(hieu(I,J)).x; if(r1.x<=0) throw L.loi('Math ERROR');
  if(d<1e-10 && Math.abs(r1.x-R2.x)<1e-10) return 'Trùng'; const t = r1.x+R2.x, h = Math.abs(r1.x-R2.x); return Math.abs(d-t)<1e-9 || Math.abs(d-h)<1e-9 ? '1 điểm' : d>t || d<h ? 'K.Cắt' : x==='C' ? '2 điểm' : 'Cắt';
}
function kc(a,b){ const l = t => t.startsWith('Point') ? 0 : t[0]==='d' ? 1 : 2; if(l(a)>l(b)) return kc(b,a); const x = l(a), y = l(b);
  if(!x && !y){ const p = H(a), q = H(b); if(p.length!==q.length) throw L.loi('Dimension ERROR'); return dai(hieu(q,p)); } if(!x) return y===1 ? kcDT(diem3(a),DT(b)) : kcMP(diem3(a),MP(b));
  if(x===1 && y===1){ const p = DT(a), q = DT(b), n = tich(p.u,q.u); return NHO(n) ? kcDT(p.g,q) : div(mag(cham_(hieu(q.g,p.g),n)),dai(n)); }
  if(x===1){ const p = DT(a), q = MP(b); return nho(cham_(p.u,q.n)) ? kcMP(p.g,q) : O; } const p = MP(a), q = MP(b); if(!NHO(tich(p.n,q.n))) return O; const i = p.n.findIndex(v=>v.x!==0), t = div(q.n[i],p.n[i]); return div(mag(sub(div(q.d,t),p.d)),dai(p.n)); }
function hinhGeom(){
  const PT = ['PointA','PointB','PointC'], D = LOAI.d[3], P = LOAI.P[3], C = LOAI.C[3], Sc = LOAI.S[3];
  const mo = (t,nh,dsn,f,ngang) => { man = {k:'c', i:0, t, ngang, hang:nh.map(l=>({l, ds:dsn, i:0})), ac:()=>veGo(), xong(v){ const n = man; thu(()=>f(v,()=>{ man = n; n.i = 0; }),n); }}; };
  const so_ = (t,v,ve) => { m.preans = m.ans; m.ans = v; luu(); man = {k:'x', h:`<div>${t}=</div>`, v, kieu:kieuGoc(), xong:ve}; };
  ds('', [muc(['Loại hình học','Tương giao','Khoảng cách','Diện tích'], i=>[()=>chonHH(hinhGeom),
      ()=>mo('Tương giao',[' Giữa:',' Và  :'],[...PT,...D,...P,...C,...Sc],(v,ve)=>{ man = {k:'x', h:`<div>Intersect(x,y)</div><div>x=${v[0]}</div><div>y=${v[1]}</div>`, duoi:viTri2(v[0],v[1]), xong:ve}; }),
      ()=>mo('Khoảng cách',[' Từ :',' Đến:'],[...PT,...D,...P],(v,ve)=>so_('Khoảng cách',kc(v[0],v[1]),ve)),
      ()=>mo('Diện tích:',[''],[...C,...Sc],(v,ve)=>{ const c = H(v[0]), r = c[c.length-1]; if(r.x<=0) throw L.loi('Math ERROR'); so_('Diện tích',mul(mul(L.PI,sq(r)),R(c.length>3?4:1)),ve); },1)][i]()),
    muc(['Thể tích','Pt đường thẳng'], i=>[()=>mo('Thể tích:',[''],Sc,(v,ve)=>{ const r = H(v[0])[3]; if(r.x<=0) throw L.loi('Math ERROR'); so_('Thể tích',mul(Q(4,3),mul(L.PI,mul(sq(r),r))),ve); },1),
      ()=>mo('Pt đường thẳng',[' Qua:',' Và :'],PT,(v,ve)=>{ const a = H(v[0]), b = H(v[1]); if(a.length!==b.length) throw L.loi('Dimension ERROR'); const u = hieu(b,a), hai = (h,x,y) => ({h:`<div>Pt đường thẳng</div><div> ${h}</div>`, hai:[['a=',x],['b=',y]]});
        let t; if(a.length===2){ if(nho(u[0])) t = [{h:'<div>Pt đường thẳng</div><div> x=a</div>', hai:[['a=',a[0]]]}]; else { const k = div(u[1],u[0]); t = [hai('y=a+bx',sub(a[1],mul(k,a[0])),k)]; } } else t = a.map((p,i)=>hai(`${'xyz'[i]}=a+bt,t∈R`,p,u[i])); man = {k:'x', cac:t, i:0, ...t[0], kieu:'tp', xong:ve}; })][i](),4)]);
}
/* Thống kê */
let dl = {mot:[], hai:[], nhom:{A:[],B:[]}}, bangNhom = 'A', hq = 1;
try{ const o = JSON.parse(localStorage.getItem(KHO+'dl')); if(o){ const g = r => r.map(h=>h.map(L.lay)); dl = {mot:g(o.mot), hai:g(o.hai), nhom:{A:g(o.nhom.A),B:g(o.nhom.B)}}; hq = o.hq||1; } }catch(e){}
const luuDl = () => { try{ const g = r => r.map(h=>h.map(L.cat)); localStorage.setItem(KHO+'dl',JSON.stringify({mot:g(dl.mot),hai:g(dl.hai),nhom:{A:g(dl.nhom.A),B:g(dl.nhom.B)},hq})); }catch(e){} };
const HQ = ['y=a+bx','y=a+bx+cx²','y=a+b•ln(x)','y=a•<i>e</i>^(bx)','y=a•b^x','y=a•x^b','y=a+b/x'];
function chonTK(lui){ ds('', [muc(['Tính tkê 1-biến','Tính tkê 2-biến','Dữ liệu ghép nhóm'], i=>{ if(i===0){ m.phu = 'mot'; dl.mot = []; moDL(); } else if(i===1){ const f = j=>{ hq = j+1; if(m.phu!=='hai') dl.hai = []; m.phu = 'hai'; moDL(); }; ds('', [muc(HQ.slice(0,4),f),muc(HQ.slice(4),j=>f(j+4),4)], {lui:()=>chonTK(lui)}); } else { m.phu = 'nhom'; chonBang(); } })], {lui}); }
function chonBang(lui){ ds('', [muc(['Bảng Dliệu A','Bảng Dliệu B'], i=>{ bangNhom = 'AB'[i]; if(dl.nhom[bangNhom].length){ moDL(); return; } nhapH({t:'Dữ liệu ghép nhóm', hang:['Gtrị bđầu:','Độ rộng  :','Số nhóm  :'].map(l=>({l,v:R(1)})), ac:()=>chonTK(), xong(v){ const n = man; thu(()=>{ const [a,h] = v.map(L.thuc), k = L.nguyen(v[2]); if(h.x<=0 || k<1 || k>30) throw L.loi('Argument ERROR'); dl.nhom[bangNhom] = Array.from({length:k},(_,i)=>[add(a,mul(R(i),h)),add(a,mul(R(i+1),h)),R(1)]); luuDl(); moDL(); },n); }}); })], {lui}); }
function moDL(){ luu(); const p = m.phu, r = p==='nhom' ? dl.nhom[bangNhom] : dl[p]; man = {k:'b', rows:r, i:0, c:0, dau:p==='mot' ? ['x',...(m.tan?['Freq']:[])] : p==='hai' ? ['x','y',...(m.tan?['Freq']:[])] : ['[From','To)',...(m.tan?['Freq']:[])], moiDong:p==='mot' ? ()=>[O,R(1)] : p==='hai' ? ()=>[O,O,R(1)] : ()=>[O,O,R(1)], ac:()=>{ luuDl(); veGo(); }}; moi(); }
function soLieu(){ const g = f => { if(!f.length) throw L.loi('Math ERROR'); return f; }; if(m.phu==='mot') return L.thongKe(g(dl.mot).map(r=>({x:L.thuc(r[0]), n:m.tan ? r[1] : R(1)}))); if(m.phu==='hai') return L.hoiQuy(g(dl.hai).map(r=>({x:L.thuc(r[0]), y:L.thuc(r[1]), n:m.tan ? r[2] : R(1)}))); return L.ghepNhom(g(dl.nhom[bangNhom]).map(([u,v,n])=>({u,v,n:m.tan ? n : R(1)}))); }
const hoiQuyTK = () => L.hoiQuy7(dl.hai.map(r=>({x:L.thuc(r[0]), y:L.thuc(r[1]), n:m.tan ? r[2] : R(1)})), hq);
function tkTinh(t, x){
  if(x!==undefined){ if(t==='t'){ const k = soLieu(); return m.phu==='hai' ? div(sub(x,k.X.tb),k.X.dl) : div(sub(x,k.tb),k.dl); } const h = hoiQuyTK(); return t==='ŷ' ? h.y(x) : h.xs(x)[0]; }
  if(['a','b','c','r'].includes(t)){ const h = hoiQuyTK(); if(!h[t]) throw L.loi('Math ERROR'); return h[t]; }
  const k = soLieu(), v = m.phu==='hai' ? {'x̄':k.X.tb,'Σx':k.sx,'Σx2':k.sx2,'Σy':k.sy,'Σy2':k.sy2,'Σxy':k.sxy,'Σx3':k.sx3,'Σx2y':k.sx2y,'Σx4':k.sx4,'σ2x':k.X.ps,'σx':k.X.dl,'s2x':k.X.ps1,'sx':k.X.dl1,n:k.n,'ȳ':k.Y.tb,'σ2y':k.Y.ps,'σy':k.Y.dl,'s2y':k.Y.ps1,'sy':k.Y.dl1,'min(x)':k.minx,'max(x)':k.maxx,'min(y)':k.miny,'max(y)':k.maxy}[t]
    : {'x̄':k.tb,'Σx':k.sx,'Σx2':k.sx2,'σ2x':k.ps,'σx':k.dl,'s2x':k.ps1,'sx':k.dl1,n:k.n,'min(x)':k.min,'max(x)':k.max,med:k.med,Q1:k.q1,Q3:k.q3,Mode:k.mode}[t];
  if(!v) throw L.loi('Math ERROR'); return v;
}
function bangTK(cac){ const n = {k:'go'}; thu(()=>{ man = {k:'s', p:0, trang:cac.map(tr=>tr.map(t=>{ let v; try{ v = viet(tkTinh(t),'tp'); }catch(e){ if(!dl) throw e; v = 'Lỗi'; } return [t==='med'?'Med':t==='Mode'?'mode':TK[t]||t,v]; }))}; soLieu(); },n); }
function optnTK(lui){
  const ch = (ts,p) => muc(ts.map(t=>TK[t]||t), i=>{ veGoGiu(); go0('tk:'+ts[i]); }, p||0), con = (...tr) => () => { let d = 0; ds('', tr.map(t=>{ const r = ch(t,d); d += t.length; return r; }), {cot:2, lui:()=>optn()}); }, hai = m.phu==='hai';
  const tong = con(hai ? ['Σx','Σx2','Σy','Σy2','Σxy','Σx3','Σx2y','Σx4'] : ['Σx','Σx2']), bien = hai ? con(['x̄','σ2x','σx','s2x','sx','n','ȳ','σ2y'],['σy','s2y','sy']) : con(['x̄','σ2x','σx','s2x','sx','n']);
  const hq_ = () => { const ts = hq===2 ? ['a','b','c'] : ['a','b','r'], tf = ['x̂','ŷ']; ds('', [[...ch(ts), ...muc(tf.map(t=>TK[t]), i=>{ veGoGiu(); go0('tf:'+tf[i]); }, 3)]], {cot:2, lui:()=>optn()}); };
  if(m.phu==='nhom') return [muc(['Chọn kiểu tính','Tính ghép nhóm','Dữ liệu'], i=>[()=>chonTK(()=>optn()),()=>bangTK([['x̄','Σx','Σx2','σ2x','σx','s2x'],['sx','n','Q1','med','Q3','Mode']]),()=>chonBang(()=>optn())][i]()), muc(['Phép tính tổng','Biến thống kê','Med/Mode'], i=>[tong,bien,con(['Q1','med','Q3','Mode'])][i](),3)];
  if(!hai) return [muc(['Chọn kiểu tính','Tính 1-biến','Dữ liệu'], i=>[()=>chonTK(()=>optn()),()=>bangTK([['x̄','Σx','Σx2','σ2x','σx','s2x'],['sx','n','min(x)','Q1','med','Q3'],['max(x)']]),moDL][i]()), muc(['Phép tính tổng','Biến thống kê','Nhỏnhất/Lớnnhất','Phân phối chuẩn'], i=>[tong,bien,con(['min(x)','Q1','med','Q3','max(x)']),()=>ds('', [muc(['P(','Q(','R(','<i class="mt3">▸</i>t'], j=>{ veGoGiu(); go0(['P(','Q(','R(','tf:t'][j]); })], {cot:2, lui:()=>optn()})][i](),3)];
  return [muc(['Chọn kiểu tính','Tính 2-biến','Tính hồi quy','Dữ liệu'], i=>[()=>chonTK(()=>optn()),()=>bangTK([['x̄','Σx','Σx2','σ2x','σx','s2x'],['sx','n','ȳ','Σy','Σy2','σ2y'],['σy','s2y','sy','Σxy','Σx3','Σx2y'],['Σx4','min(x)','max(x)','min(y)','max(y)']]),()=>{ const n = {k:'go'}; thu(()=>{ const h = hoiQuyTK(); man = {k:'s', p:0, t:HQ[hq-1], trang:[['a','b','c','r'].filter(t=>h[t]).map(t=>['&emsp;&emsp;'+t,viet(h[t],'tp')])]}; },n); },moDL][i]()),
    muc(['Phép tính tổng','Biến thống kê','Nhỏnhất/Lớnnhất','Hồi quy'], i=>[tong,bien,con(['min(x)','max(x)','min(y)','max(y)']),hq_][i](),4)];
}

/* ---------- OPTN, SETUP, CONST, CONV, RESET ---------- */
let truocOptn = {k:'go'};
function veGoGiu(){ man = truocOptn; }
const chenOptn = t => () => { veGoGiu(); go0(...[].concat(t)); };
const KT = [['m','1E-3'],['µ','1E-6'],['n','1E-9'],['p','1E-12'],['f','1E-15'],['k','1E3'],['M','1E6'],['G','1E9'],['T','1E12'],['P','1E15'],['E','1E18']];
const optnChung = () => [{n:'x', t:'Hàm Hypebolic', f:()=>{ const h = ['sinh(','cosh(','tanh(','asinh(','acosh(','atanh(']; ds('', [muc(h.map(t=>(CHU[t]||t).slice(0,-1)), i=>chenOptn(h[i])())], {cot:2, lui:()=>optn()}); }},
  {n:'y', t:'Đơn vị góc', f:()=>ds('', [muc(['°','<sup>r</sup>','<sup>g</sup>'], i=>chenOptn('ᵒʳᵍ'[i])())], {cot:2, lui:()=>optn()})},
  {n:'z', t:'Ký hiệu kthuật', f:()=>ds('', [muc(KT.map(k=>`<b>${k[0]}</b>`), i=>chenOptn(`kt:${KT[i][0]}:${KT[i][1]}`)())], {cot:3, lui:()=>optn()})}];
function optn(){
  if(['go','calc','o','h','b','fx'].includes(man.k)) truocOptn = man; const ch = (t,...v) => muc(t, i=>chenOptn(v[i])());
  if(m.che==='he') return ds('', [muc(['and','or','xor','xnor','Not','Neg'], (i,t)=>chenOptn(t)()), muc(['d','h','b','o'], (i,t)=>chenOptn(t)(), 6)], {cot:2});
  if(m.che==='phuc') return ds('', [ch(['Acgumen','Số phức liên hợp','Phần thực','Phần ảo'],'Arg(','Conjg(','ReP(','ImP('), muc(['<i class="mt3">▸</i>r∠<i>θ</i>','<i class="mt3">▸</i>a+b<i>i</i>','Giải Ptrình'], i=>{ if(i===2) return giaiPhuc(); man = {k:'go'}; if(!kq && ed.row.length) bang(); if(kq && kq.v){ kq.cuc = i===0; } }, 4)]);
  if(m.che==='mt' || m.che==='vt'){ const [T,t] = TT(), v = m.che==='vt'; return ds('', [[...muc([`Tạo ${t}`,`Sửa ${t}`], i=>{ man = {go:1}; chonMT(i===1); }).map(x=>({...x,rong:1})), ...muc(['A','B','C','D'].map(c=>T+c), (i,x)=>chenOptn(x)(), 2)], muc([T+'Ans',...(v ? ['Tích vô hướng','Góc giữa 2vectơ','Vectơ đơn vị'] : ['Định thức','Mtrận chuyển vị','Ma trận đơn vị'])], i=>{ chenOptn([T+'Ans',...(v ? ['·','Angle(','UnitV('] : ['Det(','Trn(','Identity('])][i])(); }, 6), optnChung()], {cot:0}); }
  if(m.che==='sh' && m.phu==='tap') return ds('', [muc(['Tạo tập hợp','Chỉnh sửa'], i=>{ man = {go:1}; chonTap(i===1); })]);
  if(m.che==='tk' && m.phu) return ds('', [...optnTK(), optnChung()]);
  if(m.che==='hh' && m.phu){ const l = LOAI[m.phu]; return ds('', [[...muc([l[1],l[2]], i=>chonVat(()=>optn(),i===1)).map(x=>({...x,rong:1})), ...muc(l[3], (i,x)=>{ if(m.phu==='Point') chenOptn(x)(); else if(m.mt[x]) nhapVat(x); }, 2)], optnChung()], {cot:0}); }
  ds('', [optnChung()]);
}
function giaiPhuc(){ ds('', [muc(['az+b<i class="ng">z</i>=c','az²+bz+c=0'], i=>{ const t = ['az+b<i class="ng">z</i>=c','az²+bz+c=0'][i]; nhapH({t, hang:['a','b','c'].map(l=>({l:l+' =', v:O})), ac:()=>veGo(), xong([a,b,c]){ const n = man, ve = ()=>{ man = n; n.i = 0; }; thu(()=>{
    if(i===0){ const cj = z => L.tinh(['Conjg(','A',')'],{...may(),bien:{A:z}}), D = sub(mul(a,cj(a)),mul(b,cj(b))); if(Math.abs(D.x)<1e-12) throw L.loi('Math ERROR'); return kqs([{d:[], l:'z=', v:div(sub(mul(cj(a),c),mul(b,cj(c))),D)}],ve); }
    if(a.x===0 && a.y===0) throw L.loi('Math ERROR'); const s = sqrt(sub(sq(b),mul(R(4),mul(a,c)))), h = mul(R(2),a), nb = L.neg(b), z = [div(add(nb,s),h),div(sub(nb,s),h)]; kqs(s.x===0 && s.y===0 ? [{d:[t], l:'z=', v:z[0]}] : z.map((v,j)=>({d:[t], l:`z${DUOI[j+1]}=`, v})),ve); },n); }}); })], {lui:()=>optn()}); }
function caiDat(){
  const ve = f => () => { f(); luu(); if(coGo()) veGo(); else if(MO[m.che]) MO[m.che](); }, con = (t,ts,fs,o) => () => ds(t, [muc(ts, i=>ve(()=>fs(i))())], {lui:()=>caiDat(), ...o}), bat = (t,k,ts=['Mở','Tắt']) => con(t,ts,i=>{ m[k] = i===0; });
  const chonSo = [['Chọn stp:chọn 0~9',0,9,n=>['Fix',n]],['a×10ⁿ:chọn 0~9',0,9,n=>['Sci',n]],['Viết sbt:chọn 1~2',1,2,n=>['Norm',n]]], so_ = d => { const b = ['Chọn số tphân','Dạng a×10ⁿ','Viết sbt']; ds('', [muc(b,i=>so_(i))], {lui:()=>caiDat(), duoi:d===undefined ? '' : chonSo[d][0], phimSo:d===undefined ? null : n=>{ const c = chonSo[d]; if(n>=c[1] && n<=c[2]) ve(()=>{ m.so = c[3](n); })(); }}); };
  ds('', [
    muc(['Nhập/Xuất','Đơn vị góc','Định dạng số','Ký hiệu kthuật'], i=>[con('',['Stn vào/ra','Stn vào/Stp ra','Dòng vào/ra','Dòng vào/Stp ra'],j=>{ m.nx = j+1; }),con('',['Độ','Rađian','Grad'],j=>{ m.don = 'DRG'[j]; }),()=>so_(),bat('BẬT ký hiệu kth?','kt')][i]()),
    muc(['Kết quả phân số','Số phức','Thống kê','Ptrình/HệPtrình'], i=>[con('',['ab/c','d/c'],j=>{ m.hon = j===0; }),con('',['a+b<i>i</i>','r∠<i>θ</i>'],j=>{ m.cuc = j===1; }),bat('BẬT tần số?','tan'),bat('BẬT kquả số phức?','kph')][i]()),
    muc(['Bảng giá trị','Số tphân thoàn','Dấu thập phân','Dấu cách 3 chsố'], i=>[con('',['f(x)','f(x),g(x)'],j=>{ m.mg = j===1; }),bat('BẬT số tp thoàn?','th'),con('',['Chấm','Phẩy'],j=>{ m.phay = '.,'[j]; }),bat('BẬT dcách 3 chsố?','cach')][i]()),
    muc(['Sáng/tối Mhình','Đóng ngoặc','Ngôn ngữ'], i=>[()=>{ man = {k:'sang'}; },bat('','tuDong',['Sử dụng','Không sử dụng']),chonNN][i]())], {rieng:1});
}
/* Ngôn ngữ của máy: mặc định luôn là tiếng Việt, chỉ đổi khi em tự chọn ở SHIFT MENU ▲ 3. Các tiếng khác nằm trong ngon-ngu.js, lần đầu chọn mới tải. */
const TIENG = [['vi','Tiếng Việt'],['en','English'],['fr','Français'],['ja','日本語'],['zh','中文'],['ko','한국어']];
const PHIEN = (document.currentScript && document.currentScript.src.split('?')[1]) || '';
const NN = () => (m.ng && m.ng!=='vi' && window.MAY_NN && window.MAY_NN[m.ng]) || null;
let dangTai = null;
function taiNN(){ if(window.MAY_NN) return Promise.resolve(); return dangTai = dangTai || new Promise((ok,hong)=>{ const s = document.createElement('script'); s.src = '/may-tinh/ngon-ngu.js?'+PHIEN; s.onload = ok; s.onerror = ()=>{ dangTai = null; s.remove(); hong(); }; document.head.append(s); }); }
function chonNN(){ const f = i => { const ve = () => { m.ng = TIENG[i][0]; luu(); if(coGo()) veGo(); else MO[m.che](); veMan(); }; if(!i) return ve(); const x = man; taiNN().then(()=>{ if(man===x) ve(); },()=>{ if(man!==x) return; man = {k:'tin', giua:1, h:'Chưa tải được<br>ngôn ngữ này', co:caiDat, khong:caiDat}; veMan(); }); };
  ds('', [muc(TIENG.slice(0,4).map(t=>t[1]),f),muc(TIENG.slice(4).map(t=>t[1]),i=>f(i+4),4)], {lui:()=>caiDat()}); }
const HANG = [['Hằng số chung',[['h','6.62607004E-34'],['hg','1.0545718E-34'],['c0','299792458'],['e0','8.854187817E-12'],['mu0','1.2566370614E-6'],['Z0','376.730313461'],['G','6.67408E-11'],['lp','1.616229E-35'],['tp','5.39116E-44']]],
 ['Hằng số điện từ',[['muN','5.050783699E-27'],['muB','9.274009994E-24'],['e','1.6021766208E-19'],['phi0','2.067833831E-15'],['G0','7.748091731E-5'],['KJ','483597.8525E9'],['RK','25812.8074555']]],
 ['Hsố ntử & hnhân',[['mp','1.672621898E-27'],['mn','1.674927471E-27'],['me','9.10938356E-31'],['mmu','1.883531594E-28'],['a0','5.2917721067E-11'],['al','7.2973525664E-3'],['re','2.8179403227E-15'],['lc','2.4263102367E-12'],['gp','2.6752219E8'],['lcp','1.32140985396E-15'],['lcn','1.31959090481E-15'],['Ri','10973731.568508'],['mup','1.4106067873E-26'],['mue','-9.28476462E-24'],['mun','-9.662365E-27'],['mumu','-4.49044826E-26'],['mt','3.16747E-27']]],
 ['Hsố vlý-hhọc',[['u','1.66053904E-27'],['F','96485.33289'],['NA','6.022140857E23'],['k','1.38064852E-23'],['Vm','2.2413962E-2'],['R','8.3144598'],['c1','3.74177179E-16'],['c2','1.43877736E-2'],['sg','5.670367E-8']]],
 ['Gtrị thông qua',[['g','9.80665'],['atm','101325'],['RK9','25812.807'],['KJ9','483597.9E9']]], ['Khác',[['t','273.15']]]];
const haiChieu = l => l.flatMap(([a,b,n,d='1'])=>[[`${a}▸${b}`,n,d],[`${b}▸${a}`,d,n]]);
const DOI = [['Độ dài',haiChieu([['in','cm','2.54'],['ft','m','0.3048'],['yd','m','0.9144'],['mile','km','1.609344'],['n mile','m','1852'],['pc','km','3.085677581E13']])],['Diện tích',haiChieu([['acre','m²','4046.856'],])],['Thể tích',haiChieu([['gal(US)','L','3.785412'],['gal(UK)','L','4.54609']])],['Khối lượng',haiChieu([['oz','g','28.34952'],['lb','kg','0.45359237']])],
 ['Vận tốc',haiChieu([['km/h','m/s','5','18']])],['Áp suất',haiChieu([['atm','Pa','101325'],['mmHg','Pa','133.3224'],['kgf/cm²','Pa','98066.5'],['lbf/in²','kPa','6.894757']])],['Năng lượng',[...haiChieu([['kgf•m','J','9.80665']]),['J▸cal','1','4.1858'],['cal▸J','4.1858','1']]],['Công suất',haiChieu([['hp','kW','0.7457']])],['Nhiệt độ',[['°F▸°C','5','9','-160/9'],['°C▸°F','9','5','32']]]];
const nhoHTML = t => (HS[t]||t);
function hangSo(){ truocOptn = man; const f = i => ds('', [muc(HANG[i][1].map(h=>nhoHTML(h[0])), j=>{ const h = HANG[i][1][j]; chenOptn(`hs:${h[0]}:${h[1]}`)(); })], {cot:3, nho:1, lui:()=>{ man = truocOptn; hangSo(); }}); ds('', [muc(HANG.slice(0,4).map(h=>h[0]),f),muc(HANG.slice(4).map(h=>h[0]),i=>f(i+4),4)]); }
function doiDonVi(){ truocOptn = man; const f = i => ds('', [muc(DOI[i][1].map(d=>d[0].replace('▸','<i class="mt3">▸</i>')), j=>{ const d = DOI[i][1][j]; chenOptn(`dv:${d.join(':')}`)(); })], {cot:2, nho:1, lui:()=>{ man = truocOptn; doiDonVi(); }}); ds('', [0,4,8].map(k=>muc(DOI.slice(k,k+4).map(d=>d[0]),i=>f(i+k),k))); }
function xoaHet(){ const n = man; ds('Cài đặt lại?', [muc(['Thiết lập dliệu','Bộ nhớ','Khởi tạo tất cả'], (i,t)=>{ man = {k:'tin', h:`<div> Đgý cài đặt lại?</div><div>${t}</div><div>[=]   :Có</div><div>[AC]  :Hủy</div>`, co(){ if(i!==1){ m = {...m, ...datGoc()}; } if(i===2) m.ng = 'vi'; if(i){ m.bien = {}; m.ans = m.preans = O; m.mt = {}; m.tap = {}; m.su = []; dl = {mot:[],hai:[],nhom:{A:[],B:[]}}; MO.f = MO.g = MO.pv = null; luuDl(); } if(i!==1) m.che = 'tinh'; luu(); MO[m.che](); }, khong(){ man = n; if(!coGo()) MO[m.che](); }}; })]); }
/* Hướng dẫn trong máy (SHIFT 5). Mỗi mục: [tên, các phím mở thẳng tới mục này, từng dòng]. Phím kèm SHIFT ghi s:, kèm ALPHA ghi a:. Trong dòng, {CALC} vẽ thành một phím. Thêm, bớt, đổi thứ tự mục thì sửa cả HD trong ngon-ngu.js. Mỗi mục vừa 5 dòng màn hình. */
const LOP = 'Lớp Toán cấp 3 Thầy Minh Hoàng - K249/83/14 Hà Huy Tập Đà Nẵng - 0777999669';
const X_ = '<i>x</i>', mu_ = t => `<sup>${t}</sup>`;
const HDAN = [
 ['Cơ bản',[
  ['Thầy Hoàng hướng dẫn','',['{▼} {▲} xem từng mục. {◀} {▶} sang nhóm khác.','Bấm một phím bất kì, như {CALC} hay {SHIFT} {CALC}, để xem phím đó làm gì.','{AC} để thoát.']],
  ['MENU, SETUP, OPTN','menu optn s:menu',['{MENU} chọn loại toán: 5 vectơ, 6 thống kê, 8 bảng, 9 phương trình.','{SHIFT} {MENU} cài đặt máy.','{OPTN} các phép tính riêng của loại toán đó.']],
  ['Đổi ngôn ngữ của máy','',['{SHIFT} {MENU} {▲} {3}, rồi chọn Anh, Pháp, Nhật, Trung, Hàn. Hướng dẫn này cũng đổi theo.','Về tiếng Việt: vào lại mục đó, bấm {1}.']],
  ['Phân số, căn, luỹ thừa','ps can lt bp s:ps s:can s:lt s:bp a:can trai phai',['{▼} xuống mẫu, {▶} ra khỏi khung.',`{SHIFT} {√} căn bậc 3, {SHIFT} {${X_}${mu_('■')}} căn bậc n.`,'Gõ nhầm chỗ thì {◀} {▶} đưa con trỏ về sửa.']],
  ['Đổi phân số, số thập phân','sd s:sd bang s:bang',['Có kết quả rồi bấm {S⇔D}.','Đổi ra hỗn số: {SHIFT} {S⇔D}.','Ví dụ 7/3 đổi được 2.(3), 2.333333333 và 2⌟1⌟3.']],
  ['Số âm, 10 mũ, π, e','neg mu10 tru s:mu10 a:mu10 s:log',['{(−)} là dấu âm, {−} là phép trừ.',`{×10${mu_('x')}} gõ nhanh: 2 {×10${mu_('x')}} 6 là 2 triệu.`,`{SHIFT} {×10${mu_('x')}} ra π, {ALPHA} {×10${mu_('x')}} ra e.`]],
  ['Trị tuyệt đối','s:mo',['{SHIFT} {(} rồi gõ biểu thức bên trong.','Ví dụ |−3| = 3.']],
  ['sin, cos, tan và tìm góc','sin cos tan s:sin s:cos s:tan',['Tìm góc: {SHIFT} {sin}. Ví dụ sin⁻¹(0.5) = 30.',`cot ${X_} bấm là 1 ÷ tan ${X_}.`,'Trước khi bấm, xem màn hình ghi D (độ) hay R (rađian).']],
  ['Đổi độ, rađian','a:sin a:cos a:tan',['{SHIFT} {MENU} {2}, chọn {1} độ hoặc {2} rađian.','Đề cho góc có π thì để rađian. Đề cho 30°, 45° thì để độ.']],
  ['Độ, phút, giây','dms',['Gõ 30 {° ’ ”} 15 {° ’ ”} là 30°15’.','Có kết quả, bấm {° ’ ”} để đổi qua lại: 30°15’ = 30.25.']],
  ['Lôgarit','log ln s:neg s:ln',['{log■□}: gõ cơ số, {▶}, gõ số. Ví dụ log₂8 = 3.','{SHIFT} {(−)} là log cơ số 10.',`{ln} là cơ số e. {SHIFT} {ln} ra e${mu_('x')}.`]],
  ['Lưu số vào A, B, C','sto s:sto a:neg a:dms a:inv a:mo a:dong a:sd mo dong',['Có kết quả, bấm {STO} rồi phím có chữ. Ví dụ {STO} {(−)} là lưu vào A.','Gọi ra: {ALPHA} {(−)}.','Xem các số đã lưu: {SHIFT} {STO}.']],
  ['Cộng dồn với M+','mc s:mc a:mc cong',['{M+} cộng kết quả vào ô M.','{SHIFT} {M+} trừ bớt khỏi ô M.','Gọi ra: {ALPHA} {M+}.']],
  ['Phần trăm, lãi kép','s:ans nhan',['Dấu % là {SHIFT} {Ans}.',`Gửi 2 triệu, lãi 6% một năm, 5 năm: 2000000×(1+6%)${mu_('5')} = 2676451.155.`]],
  ['Làm tròn số thập phân','s:0 cham',['{SHIFT} {MENU} {3} {1} rồi bấm số chữ số cần giữ, ví dụ {2}.','Kết quả còn là phân số thì bấm {S⇔D} đến khi ra 0.33.','Về như cũ: {SHIFT} {MENU} {3} {3} {1}.']],
  ['Xoá, lấy lại, tắt máy','del ac s:del a:del s:ac s:9',['{DEL} xoá một chỗ, {ALPHA} {DEL} lấy lại. {AC} xoá cả dòng.','Đưa máy về như mới: {SHIFT} {9} {3} {=}.','{SHIFT} {AC} tắt máy, {ON} mở lại.']]]],
 ['Phương trình',[
  ['CALC: thay số vào hàm','calc x',[`Gõ hàm theo ${X_}, bấm {CALC}.`,'Nhập số, {=} để nhận, {=} lần nữa để ra kết quả.','Bấm tiếp {CALC} để thay số khác.']],
  ['Thử đáp án bằng CALC','',['Phương trình: chuyển hết về một vế, {CALC} từng đáp án. Ra 0 là nghiệm.',`Tập xác định: máy báo Lỗi phép tính thì ${X_} đó không thuộc tập xác định.`]],
  ['Hàm số chẵn hay lẻ','',[`{CALC} với ${X_} = 5 rồi ${X_} = −5.`,'Hai kết quả bằng nhau: chẵn.','Hai kết quả đối nhau: lẻ.','Cách này để dò trắc nghiệm, tự luận em vẫn phải chứng minh.']],
  ['SOLVE: dò nghiệm','s:calc a:calc',['Gõ phương trình, dấu = là {ALPHA} {CALC}.','{SHIFT} {CALC}, nhập số dự đoán, {=} {=}.','Mỗi lần ra một nghiệm. Đổi số dự đoán để dò nghiệm khác.']],
  ['Phương trình bậc 2, 3, 4','9',['{MENU} {9} {2}, bấm số bậc.','Nhập từng hệ số rồi {=}, thiếu thì nhập 0.','{=} để xem nghiệm tiếp theo.','Nghiệm có i không phải nghiệm thực.']],
  ['Hệ phương trình','',['{MENU} {9} {1}, bấm số ẩn 2, 3 hoặc 4.','Viết hệ về dạng ax + by = c rồi nhập từng hệ số, mỗi số một lần {=}.','{=} để xem ẩn tiếp theo.']],
  ['Bất phương trình','',['{MENU} {(−)}, bấm số bậc, chọn dấu.','Nhập từng hệ số rồi {=} {=}.',`Máy luôn để ẩn là ${X_}. Đề hỏi m thì em viết lại thành m.`]]]],
 ['Hàm số',[
  ['Giới hạn khi x ra vô cực','',[`+∞: {CALC} ${X_} = 10${mu_('10')}. −∞: {CALC} ${X_} = −10${mu_('10')}.`,'Ra 1.999999 hiểu là 2.',`Số nhân 10${mu_('−9')} hiểu là 0, số nhân 10${mu_('9')} hiểu là vô cực.`]],
  ['Giới hạn tại một điểm','',[`Tới 1⁺: {CALC} 1+0.001. Tới 1⁻: {CALC} 1−0.001.`,'Ra số rất lớn là +∞, số rất âm là −∞.',`(2${X_}−3)/(${X_}−1) tới 1⁺ ra −998, tức là −∞.`]],
  ['Tìm tiệm cận','',[`Ngang: giới hạn khi ${X_} ra vô cực.`,`Đứng: cho mẫu bằng 0, tính giới hạn tại ${X_} đó.`,`Xiên y = a${X_}+b: a là giới hạn của f(${X_})/${X_}, b là giới hạn của f(${X_})−a${X_}.`]],
  ['Đạo hàm tại một điểm','s:tp',[`{SHIFT} {∫}, gõ hàm, {▶}, nhập ${X_}.`,`Ví dụ ${X_}³ tại ${X_} = 2 ra 12.`,'Thử đáp án: lấy đạo hàm trừ đáp án tại cùng một điểm, ra 0 là đúng. Nên thử 2 điểm.']],
  ['Tích phân','tp',['{∫}, gõ hàm, {▶} cận dưới, {▶} cận trên, {=}.','Thử đáp án: lấy tích phân trừ từng đáp án, ra 0 là đúng.','Có sin, cos thì đổi sang rađian trước.']],
  ['Bảng giá trị (TABLE)','8',[`{MENU} {8}, nhập f(${X_}) {=}, bỏ trống g(${X_}) {=}.`,'Nhập số đầu, số cuối, bước nhảy.','Bước nhảy lấy (cuối − đầu) ÷ 20, muốn kĩ hơn thì chia 44.',`Tắt g(${X_}): {SHIFT} {MENU} {▼} {▼} {1} {1}.`]],
  ['Tìm max, min bằng bảng','',['Lập bảng trên đoạn đề cho, dò cột f(x).','Số lớn nhất gần với max, nhỏ nhất gần với min.','f(x) tăng rồi giảm là có cực đại, giảm rồi tăng là có cực tiểu.']],
  ['Đường qua 2 điểm cực trị','eng s:eng a:eng',['Hàm bậc 3: {MENU} {2}, gõ y − y’·y” ÷ (18a).',`{CALC}, nhập ${X_} = i (phím {ENG}), {=} {=}.`,`Thay i bằng ${X_}. Ví dụ ra 2−2i thì đường thẳng là y = 2 − 2${X_}.`]]]],
 ['Dãy số, xác suất',[
  ['Tính tổng, tích dãy số','s:x a:x',[`{SHIFT} {${X_}}, gõ số hạng theo ${X_}, {▶} số đầu, {▶} số cuối.`,'Ví dụ 1+2+…+100 = 5050.',`{ALPHA} {${X_}} là tính tích.`]],
  ['Dãy cho bằng hệ thức','ans a:ans',['{Ans} là kết quả vừa tính.','Ví dụ u₁ = 1, số sau bằng 2 lần số trước cộng 1: 1 {=}, 2 {Ans} {+} 1 {=} {=} {=}','Ra lần lượt 3, 7, 15.']],
  ['Giai thừa, tổ hợp','s:inv s:chia s:nhan inv',[`Giai thừa: 5 {SHIFT} {${X_}${mu_('−1')}} = 120.`,'Tổ hợp: 5 {SHIFT} {÷} 2 = 10.','Chỉnh hợp: 5 {SHIFT} {×} 2 = 20.','Số lớn bấm trước, số bé bấm sau.']],
  ['Chia dư, ƯCLN, BCNN','a:ps a:nhan a:chia s:dms chia s:dong',['Chia dư: 17 {ALPHA} {■/□} 5 ra 3 dư 2.','ƯCLN: {ALPHA} {×}, BCNN: {ALPHA} {÷}. Dấu phẩy là {SHIFT} {)}.','Phân tích ra thừa số: có kết quả, bấm {SHIFT} {° ’ ”}.']],
  ['Thống kê','6',['Bật cột tần số: {SHIFT} {MENU} {▼} {3} {1}.','{MENU} {6} {1}, nhập số, mỗi số một lần {=}. Xong bấm {AC} {OPTN} {2}.','<span class="ng">x</span> trung bình, σ² phương sai, σ độ lệch chuẩn. {▼} xem trung vị, Q₁, Q₃.']],
  ['Mẫu số liệu ghép nhóm','',['Bật cột tần số: {SHIFT} {MENU} {▼} {3} {1}.','{MENU} {6} {3} {1}, nhập số đầu, độ rộng, số nhóm, {=}.','{▶} {▶} sang cột tần số để nhập, xong bấm {AC} {OPTN} {2}.']],
  ['Tập hợp (lớp 10)','7',['{MENU} {7} {1}, chọn kiểu rồi nhập tập A.','Nhập tập B: {OPTN} {1} {2}.','{SHIFT} {OPTN} để lấy giao, hợp, hiệu.']],
  ['Hằng số, đổi đơn vị','s:7 s:8',['{SHIFT} {7} hằng số Vật lí, Hoá học.','{SHIFT} {8} đổi đơn vị, ví dụ km/h sang m/s.']]]],
 ['Hình học',[
  ['Nhập vectơ','5',['{MENU} {5} {1}, bấm {2} (Oxy) hoặc {3} (Oxyz), nhập toạ độ VtơA.','{AC} {OPTN} {1} {2} để nhập tiếp VtơB.','Gọi ra: {OPTN} {3} là VtơA, {OPTN} {4} là VtơB.']],
  ['Tích vô hướng, có hướng','',['Tích có hướng: VtơA {×} VtơB.','Tích vô hướng: VtơA {OPTN} {▼} {8} VtơB.','Hai phép này khác nhau, em đừng bấm nhầm.']],
  ['Góc giữa hai vectơ','',['{OPTN} {▼} {9} VtơA {SHIFT} {)} VtơB {)} {=}.','Ví dụ (1;−2;1) và (−2;1;1) ra 120°.','Đáp án có π thì đổi sang rađian trước.']],
  ['Điểm, đường, mặt phẳng','s:optn',['{MENU} {sin}, nhập điểm, đường thẳng, mặt phẳng.','Xong bấm {AC} {SHIFT} {OPTN}: 2 tương giao, 3 khoảng cách.','Trong bảng chọn, {▶} để đổi hình.']]]]];
const HD_ = HDAN.flatMap(([n,l],g)=>l.map(([t,p,d],i)=>({n,g,t,p:p.split(' '),d,so:`${i+1}/${l.length}`})));
function moHD(){ man = {k:'hd', i:0, ve:man}; }
function bamHD(k,s,a){ const n = HD_.length, x = HD_[man.i];
  if(k==='ac' || k==='on' || s && k==='5'){ man = man.ve; return; }
  if(!s && !a && (k==='xuong' || k==='len')){ man.i = (man.i+(k==='len'?n-1:1))%n; return; }
  if(!s && !a && (k==='phai' || k==='trai')){ const g = (x.g+(k==='trai'?HDAN.length-1:1))%HDAN.length; man.i = HD_.findIndex(y=>y.g===g); return; }
  const tim = t => HD_.findIndex(y=>y.p.includes(t)); let i = tim((s?'s:':a?'a:':'')+k); if(i<0) i = tim(k); if(i>=0) man.i = i;
}
const chuHD = s => s.replace(/_(\p{L})_/gu,'<i>$1</i>').replace(/\^\[(.+?)\]/g,'<sup>$1</sup>');
const veHD = () => { const nn = NN(); let x = HD_[man.i]; if(nn){ const [t,...d] = nn.hd[man.i]; x = {...x, t, n:nn.nhom[x.g], d:d.map(chuHD)}; } return `<div class="hdt"><b>${x.t}</b><span>${x.n} ${x.so}</span></div><div class="hdn">${x.d.map(d=>`<p>${d.replace(/\{(.+?)\}([.,:;)。、，：；]*)/g,'<span class="lien"><b>$1</b>$2</span>').replace(/x̄/g,'<span class="gtb">x</span>')}</p>`).join('')}</div>`; };
function recall(){ truocOptn = man; man = {k:'nho'}; }
/* ---------- Bấm phím ---------- */
const GO_DUOC = ['go','calc','h','fx'], NEN = ['go','calc','o','h','b','fx','c'];
let nen = null;                                                             // màn hình đang làm trước khi mở danh sách, AC thì về lại
const goDuoc = () => GO_DUOC.includes(man.k) || (man.k==='o' && !man.doc) || (man.k==='b' && (!man.chiX || man.c===0));
const dongNhap = () => motDong() || !['go','fx'].includes(man.k);           // chỗ này gõ trên một dòng hay gõ theo khuôn
const NOI = new Set(['+','−','×','÷','÷R','·','nPr','nCr','!','%','∠','ᵒ','ʳ','ᵍ','e10','=','and','or','xor','xnor','⌟','²','³','⁻¹','^(','ˣ√(']);
function batDauMoi(noiAns){   // sau khi ra kết quả: phím phép tính thì nối với Ans, phím khác thì gõ dòng mới
  if(man.k==='o' && man.doc){ const t = man.ten; veGo([]); if(noiAns){ ed.row.push(t); ed.cur.i = 1; } return; }
  if(man.k!=='go' || !kq) return;
  const co = noiAns && (kq.v || kq.he!==undefined || kq.giai); moi(co ? [m.che==='he' ? null : 'Ans'].filter(Boolean) : []);
  if(co && m.che==='he') them(...L.vietHe(kq.he,m.co).replace(/<[^>]*>|\s/g,'').split('').map(c=>c==='−'?'neg':c));
  kq = null; phan = null; suI = -1;
}
function go0(...t){ if(man.k==='o' && man.doc){ batDauMoi(NOI.has(t[0])); them(...t); return; } if(!goDuoc()) return; batDauMoi(NOI.has(t[0]) || /^(kt|dv|tf):/.test(t[0])); them(...t); }
const DONG1 = {frac:['⌟'], sqrt:['√('], root:['ˣ√('], logb:['log('], abs:['Abs('], int:['∫('], diff:['d/dx('], sum:['Σ('], prod:['Π(']};
function khuon(k, vao, gom){ if(!goDuoc() || m.che==='he') return; if(dongNhap()){ if(k.t==='root' && k.a[0].length) go0('³√('); else if(DONG1[k.t]) go0(...DONG1[k.t]); return; } batDauMoi(gom); themKhuon(k,vao,gom); }
function luyThua(ds, truoc){ if(!goDuoc() || m.che==='he') return;
  if(dongNhap()){ if(truoc) go0(truoc,'^('); else go0(!ds ? '^(' : ds.length>1 ? '⁻¹' : ds[0]==='2' ? '²' : '³'); return; }
  batDauMoi(!truoc); if(truoc) them(truoc); const k = K('pow',ds); ed.cur.r.splice(ed.cur.i,0,k); if(ds) ed.cur.i++; else ed.cur = {r:k.a[0], i:0}; }
function tiepKieu(v, kieu, hon){   // S⇔D: dạng đúng, số tuần hoàn, số thập phân
  if(!v || v.cap || v.chu) return kieu; const tp = viet(v,'tp'), d = viet(v,'dung');
  if(hon){ const h = viet(v,'hon'), g = viet(v,'gia'); if(h===g) return kieu; const dang = viet(v,kieu); return dang===h ? 'gia' : 'hon'; }
  const ds_ = [...(d!==tp?[m.hon?'dung':'gia']:[]), ...(m.th && L.tuanHoan(v)?['th']:[]), 'tp'], i = kieu==='th' ? ds_.indexOf('th') : kieu==='tp' ? ds_.length-1 : kieu==='dms' ? ds_.length-1 : d!==tp ? 0 : ds_.length-1; return ds_[(i+1)%ds_.length];
}
function doiKieu(hon){ if(man.k==='go' && kq && kq.v){ kq.h = undefined; kq.lech = undefined; kq.kieu = tiepKieu(kq.v,kq.kieu,hon); } else if(man.k==='go' && kq && kq.h && kq.goc_) kq.h = undefined; else if(man.k==='r'){ const x = man.d[man.i]; if(x.bpt) man.kieu = man.kieu==='tp' ? 'dung' : 'tp'; else man.kieu = tiepKieu(x.v,man.kieu,hon); } else if(man.k==='x' && man.v) man.kieu = tiepKieu(man.v,man.kieu,hon); }
function eng(d){ if(man.k==='go' && kq && kq.v && !kq.v.cap && !kq.v.y){ kq.lech = kq.lech===undefined ? (d>0?1:0) : kq.lech+d; L.PHAY.v = m.phay; kq.h = L.kyThuat(kq.v.x,kq.lech,may()); } }
function fact(){ if(man.k==='go' && kq && kq.v && Number.isInteger(kq.v.x) && kq.v.x>1 && kq.v.x<1e10) kq.h = kq.h ? undefined : vietTS(kq.v.x); }
function congM(d){ if(m.che==='he' || m.che==='ds') return; if(man.k!=='go') return; if(!kq){ if(!ed.row.length) return; const r = ed.row; bang(); if(!kq || !kq.v) return; kq.hau = d>0 ? 'M+' : 'M−'; ed.row = r; } else if(!kq.v) return; else kq.hau = d>0 ? 'M+' : 'M−'; m.bien.M = add(m.bien.M||O, d>0 ? kq.v : L.neg(kq.v)); luu(); }
function luuBien(b){
  cho = null; if(man.k!=='go') return; const cu = kq && kq.v; if(!cu){ if(!ed.row.length) return; bang(); if(!kq || !kq.v) return; }
  const v = kq.v.cap ? kq.v.cap[1] : kq.v; m.bien[b] = v; kq = {v, kieu:kieuGoc(), hau:'→'+(CHU[b]||b)}; if(cu){ moi(['Ans']); } luu();
}
const BIEN_PHIM = {neg:'A',dms:'B',inv:'C',sin:'D',cos:'E',tan:'F',mc:'M',x:'x',mo:'x',dong:'y',sd:'z'};
const huong = {
  trai(){ const k = man.k; if(k==='menu') man.i = (man.i+12)%13; else if(k==='ds' || k==='hoi'){ if(man.lui) man.lui(); } else if(k==='go' && kq){ if(kq.giai) return; kq = null; phan = null; ed.cur = {r:ed.row,i:ed.row.length}; } else if(k==='o' && !ed.row.length) man.i = Math.max(0,man.i-1); else if(k==='b' && !ed.row.length) man.c = Math.max(0,man.c-1); else if(k==='c'){ const h = man.hang[man.i]; h.i = (h.i+h.ds.length-1)%h.ds.length; } else if(k==='s') veTroGo(); else if(k==='sang') m.sang = Math.max(-3,m.sang-1); else if(goDuoc() && ed.row.length) buoc(-1); },
  phai(){ const k = man.k; if(k==='menu') man.i = (man.i+1)%13; else if(k==='go' && kq){ if(kq.giai) return; kq = null; phan = null; ed.cur = {r:ed.row,i:0}; } else if(k==='o' && !ed.row.length) man.i = Math.min(man.v.length-1,man.i+1); else if(k==='b' && !ed.row.length) man.c = Math.min(man.dau.length-1,man.c+1); else if(k==='c'){ const h = man.hang[man.i]; h.i = (h.i+1)%h.ds.length; } else if(k==='sang') m.sang = Math.min(3,m.sang+1); else if(goDuoc() && ed.row.length) buoc(1); },
  len(){ doc_(-1); }, xuong(){ doc_(1); }
};
function doc_(d){ const k = man.k;
  if(k==='menu'){ man.i = d>0 ? (man.i+4>12 ? (man.i>=12 ? 0 : man.i>8 ? 12 : man.i%4) : man.i+4) : man.i-4<0 ? (man.i===0 ? 12 : man.i+8) : man.i-4; }
  else if(k==='ds'){ man.p = (man.p+d+man.trang.length)%man.trang.length; }
  else if(k==='go'){ if(!kq && ed.row.length && ed.cur.r!==ed.row && lenXuong(d<0?'tren':'duoi')) return; if(kq && phan) return; if(kq || !ed.row.length) xemSu(kq && suI<0 ? 0 : d); }
  else if(k==='o' && !ed.row.length){ const n = man.i+d*man.cot; if(n>=0 && n<man.v.length) man.i = n; else if(d>0 && man.i<Math.floor((man.v.length-1)/man.cot)*man.cot) man.i = man.v.length-1; }
  else if(k==='h' && !ed.row.length){ man.i = Math.max(0,Math.min(soDong()-1,man.i+d)); }
  else if(k==='b' && !ed.row.length){ man.i = Math.max(0,Math.min(man.rows.length,man.i+d)); }
  else if(k==='c') man.i = Math.max(0,Math.min(man.hang.length-1,man.i+d));
  else if(k==='r') man.i = Math.max(0,Math.min(man.d.length-1,man.i+d));
  else if(k==='s') man.p = Math.max(0,Math.min(man.trang.length-1,man.p+d));
  else if(k==='x' && man.cac){ const i = Math.max(0,Math.min(man.cac.length-1,man.i+d)); Object.assign(man,{hai:undefined,trai:undefined,duoi:undefined},man.cac[i],{i}); }
}
const soDong = () => man.hang.length+(man.xn?1:0);
const veTroGo = () => { if(nen){ man = nen; nen = null; } else if(coGo()) veGo(); };
function dat(){   // cất số vừa gõ vào ô, dòng hay bảng đang chọn
  const n = man, r = ed.row; tai(r, v=>{ moi();
    if(n.k==='o'){ n.v[n.i] = v; if(n.luu) n.luu(n.v); n.i = Math.min(n.v.length-1,n.i+1); }
    else if(n.k==='h'){ n.hang[n.i].v = v; if(n.luu) n.luu(n.hang.map(h=>h.v)); n.i = Math.min(soDong()-1,n.i+1); }
    else if(n.chiX){ thu(()=>{ const x = L.thuc(v); if(n.i<n.rows.length || n.rows.length<45){ n.rows[n.i] = [x,...n.tinh1(x)]; n.i++; } },n); }
    else { if(n.i>=n.rows.length){ if(n.rows.length>=80) return; n.rows.push(n.moiDong()); if(n.dau[0]==='[From' && n.i) n.rows[n.i][0] = n.rows[n.i-1][1]; } const h = n.rows[n.i], freq = n.dau[n.c]==='Freq' ? h.length-1 : n.c; h[freq] = v; luuDl(); if(n.dau[0]==='[From' && n.c===0) n.c = 1; else { n.i++; if(n.dau[0]==='[From' && n.c===1) n.c = 0; } } });
}
function nutBang(tp){ const k = man.k;
  if(k==='menu') return moChe(TEN_CHE[man.i][0]); if(k==='tin') return man.co(); if(k==='loi') return;
  if(k==='calc') return calcXong(); if(k==='fx') return fxXong();
  if(k==='o'){ if(ed.row.length) return dat(); if(man.xong && !man.doc) man.xong(man.v); else if(!man.doc) man.i = Math.min(man.v.length-1,man.i+1); return; }
  if(k==='h'){ if(ed.row.length) return dat(); if(man.xn && man.i<man.hang.length){ man.i++; return; } if(man.xong) man.xong(man.hang.map(h=>h.v)); else man.i = (man.i+1)%soDong(); return; }
  if(k==='b'){ if(ed.row.length) return dat(); man.i = Math.min(man.rows.length,man.i+1); return; }
  if(k==='c') return man.xong(man.hang.map(h=>h.ds[h.i])); if(k==='r'){ if(man.i<man.d.length-1) man.i++; else man.xong(); return; }
  if(k==='x'){ if(man.cac && man.i<man.cac.length-1) doc_(1); else man.xong(); return; }
  if(k!=='go') return;
  if(phan && phan.i<phan.ds.length-1){ try{ kq = {...chayDong(phan.ds[++phan.i]), con:phan.i<phan.ds.length-1}; }catch(e){ phan = null; baoLoi(e,()=>veGo()); } return; }
  if(kq && kq.calc && !tp){ hoiBien(kq.calc===2); return; }
  bang(tp);
}
function nutAC(){ const k = man.k;
  if(k==='go') return veGo(); if(k==='loi') return man.ve('ac'); if(k==='tin') return man.khong(); if(k==='r' || k==='x') return man.xong();
  if(['ds','hoi','menu','nho','s','sang'].includes(k)){ if(k==='sang') luu(); return veTroGo(); }
  if(ed.row.length && k!=='calc'){ moi(); if(k==='fx') MO[man.ten] = []; return; }
  if(k==='calc') return ed.row.length ? moi() : veGo();
  if(k==='fx'){ if(man.ten==='g') MO.bang(); return; }
  if(man.ac) man.ac(); else if(k==='o'){ man.v = o0(man.v.length); man.i = 0; }
}
function nutDEL(){ const k = man.k;
  if(k==='go' && kq){ if(kq.giai) return; kq = null; phan = null; suI = -1; ed.cur = {r:ed.row,i:ed.row.length}; }
  if(!goDuoc()) return; if(k==='b' && !ed.row.length){ if(man.i<man.rows.length && !(man.chiX && man.rows.length<2)) man.rows.splice(man.i,1); luuDl(); return; }
  if(!ed.row.length) return; luiLai = chep(ed.row); if(ed.cur.r===ed.row && ed.cur.i===0) ed.row.splice(0,1); else xoa();
}
let luiLai = null;
/* phím: [chữ trên phím, chữ SHIFT, chữ ALPHA, việc thường, việc SHIFT, việc ALPHA] */
const c = (...t) => () => go0(...t);
const kh = (k,v,g) => () => khuon(k(),v,g);
const luong = t => [c(t+'('), c('a'+t+'(')];
const o1 = '<i class="v"></i>', o2 = '<i class="v r"></i>', ps_ = (a,b,l='') => `<span class="ps ${l}"><span>${a}</span><span>${b}</span></span>`;
const P = {
 calc:['CALC','SOLVE','=',()=>hoiBien(false),()=>hoiBien(true),c('=')],
 tp:[`<span class="kh">∫</span><span class="hv">${o2}${o2}</span>${o1}`,`${ps_('d','dx')}${o1}`,'<b>:</b>',kh(()=>K('int')),kh(()=>K('diff')),c(':')],
 x:['<i class="xx">x</i>',`<span class="tgk">${o2}Σ${o2}</span>${o1}`,`<span class="tgk">${o2}Π${o2}</span>${o1}`,c('x'),kh(()=>K('sum')),kh(()=>K('prod'))],
 optn:['OPTN','GEOM','',()=>optn(),()=>{ if(m.che==='sh' && m.phu==='tap') tapGeom(); else if(m.che==='hh' && m.phu) hinhGeom(); }],
 ps:[ps_(o1,o2,'to'),`${o1}${ps_(o2,o2)}`,'÷R',kh(()=>K('frac'),0,true),kh(()=>K('mix')),c('÷R')],
 can:[`√${o1}`,`<sup>3</sup>√${o1}`,`<b>(${o1})</b>`,kh(()=>K('sqrt')),kh(()=>K('root',['3']),1),()=>{ go0('(',')'); if(goDuoc()) ed.cur.i--; }],
 bp:['<i class="xx">x</i><sup>2</sup>','<i class="xx">x</i><sup>3</sup>','<u>DEC</u>',()=>luyThua(['2']),()=>luyThua(['3'])],
 lt:[`<i class="xx">x</i><sup>${o1}</sup>`,`<sup>${o1}</sup>√${o2}`,'<u>HEX</u>',()=>luyThua(),kh(()=>K('root'))],
 log:[`log<sub>${o1}</sub>${o2}`,`10<sup>${o1}</sup>`,'<u>BIN</u>',kh(()=>K('logb')),()=>luyThua(null,'⑩')],
 ln:['ln',`<i>e</i><sup>${o1}</sup>`,'<u>OCT</u>',c('ln('),()=>luyThua(null,'e')],
 neg:['(−)','log','<q>A</q>',c('neg'),c('log('),c('A')],
 dms:['<b>°</b> ’ ”','FACT','<q>B</q>',()=>{ if(kq && kq.v && man.k==='go'){ kq.h = undefined; kq.kieu = kq.kieu==='dms' ? 'tp' : 'dms'; } else go0('°'); },fact,c('B')],
 inv:['<i class="xx">x</i><sup>-1</sup>','<i class="xx">x</i>!','<q>C</q>',()=>luyThua(['neg','1']),c('!'),c('C')],
 sin:['sin','sin<sup>-1</sup>','<q>D</q>',...luong('sin'),c('D')], cos:['cos','cos<sup>-1</sup>','<q>E</q>',...luong('cos'),c('E')], tan:['tan','tan<sup>-1</sup>','<q>F</q>',...luong('tan'),c('F')],
 sto:['STO','RECALL','',()=>{ if(man.k==='go' && m.che!=='he') cho = 'sto'; },recall],
 eng:['ENG','<q class="cam">∠</q>←','<i class="cam xx">i</i>',()=>{ if(m.che==='phuc') go0('i'); else eng(-1); },()=>{ if(m.che==='phuc') go0('∠'); else eng(1); },()=>{ if(m.che==='phuc') go0('i'); }],
 mo:['(','Abs','<i class="xx">x</i>',c('('),kh(()=>K('abs')),c('x')], dong:[')','<b>,</b>','y',c(')'),c(','),c('y')],
 sd:['S⇔D',`a${ps_('b','c')}⇔${ps_('d','c')}`,'z',()=>doiKieu(),()=>doiKieu(true),c('z')],
 mc:['M+','M−','M',()=>congM(1),()=>congM(-1),c('M')],
 7:['7','CONST','',c('7'),hangSo], 8:['8','CONV','',c('8'),doiDonVi], 9:['9','RESET','',c('9'),xoaHet],
 4:['4','','',c('4')], 5:['5','<img class="mat-thay" src="/may-tinh/mat-thay-hoang.webp" alt="" width="96" height="96"><span class="chu-hd">Hướng dẫn</span>','',c('5')], 6:['6','','Mod',c('6'),null,c('Mod(')],
 nhan:['×','nPr','GCD',c('×'),c('nPr'),c('GCD(')], chia:['÷','nCr','LCM',c('÷'),c('nCr'),c('LCM(')],
 1:['1','','',c('1')], 2:['2','','',c('2')], 3:['3','','',c('3')],
 cong:['+','Pol','Int',c('+'),c('Pol('),c('Int(')], tru:['−','Rec','Intg',c('−'),c('Rec('),c('Intg(')],
 0:['0','Rnd','RanABC',c('0'),c('Rnd('),c('RanABC(')], cham:['<b class="phay">•</b>','Ran#','RanInt',c('.'),c('Ran#'),c('RanInt(')],
 mu10:['×10<sup><i>x</i></sup>','<i class="xx">π</i>','<i class="xx">e</i>',c('e10'),c('π'),c('e')], ans:['Ans','%','PreAns',c('Ans'),c('%'),c('PreAns')],
 bang:['=','≈','',()=>nutBang(),()=>{ if(man.k==='go' && kq && kq.v){ kq.h = undefined; kq.kieu = 'tp'; } else nutBang(true); }],
 del:['DEL','INS','UNDO',nutDEL,()=>{ chen = !chen; },()=>{ if(luiLai && goDuoc() && !kq){ const t = chep(ed.row); moi(luiLai); luiLai = t; } }],
 ac:['AC','OFF','',nutAC,()=>{ man = {k:'tat', chao:1}; const x = man; setTimeout(()=>{ if(man===x){ x.chao = 0; veMan(); } },4000); }]
};
const HE = {bp:10, lt:16, log:2, ln:8};
function bam(k){
  if(man.k==='tat'){ if(k==='on'){ if(coGo()) veGo(); else MO[m.che](); } veMan(); return; }
  if(cho){ if(BIEN_PHIM[k]){ luuBien(BIEN_PHIM[k]); S = A = false; veMan(); return; } if(k!=='alpha' && k!=='shift') cho = null; }
  if(k==='shift'){ S = !S; A = false; veMan(); return; } if(k==='alpha'){ A = !A; S = false; veMan(); return; }
  const s = S, a = A, mk = man.k, so_ = /^\d$/.test(k); S = A = false; if(NEN.includes(mk)) nen = man;
  if(mk==='hd') bamHD(k,s,a);
  else if(s && k==='5' && !['loi','tin'].includes(mk)) moHD();
  else if(k==='menu'){ if(s) caiDat(); else menu(); }
  else if(k==='on'){ nen = null; if(coGo()) veGo(); else MO[m.che](); }
  else if(s && k==='ac') P.ac[4]();
  else if(mk==='tin'){ if(k==='bang') man.co(); else if(k==='ac') man.khong(); }
  else if(mk==='loi'){ if(k==='ac') man.ve('ac'); else if(k==='trai' || k==='phai') man.ve(k); }
  else if(huong[k]) huong[k]();
  else if(mk==='menu'){ const i = so_ ? Number(k)-1 : 9+['neg','dms','inv','sin'].indexOf(k); if(k==='bang') nutBang(); else if(k==='ac') nutAC(); else if(so_ ? i>=0 : i>=9) moChe(TEN_CHE[i][0]); }
  else if(mk==='ds'){ if(k==='ac') nutAC(); else if(man.phimSo){ if(so_) man.phimSo(Number(k)); } else { const n = so_ ? k : BIEN_PHIM[k], f = t => t.find(x=>x.n===n), x = f(man.trang[man.p]) || (!man.rieng && f(man.trang.flat())); if(x) x.f(); } }
  else if(mk==='hoi'){ if(k==='ac') nutAC(); else if(so_ && Number(k)>=man.a && Number(k)<=man.b) man.f(Number(k)); }
  else if(mk==='nho'){ const b = BIEN_PHIM[k]; if(k==='ac') nutAC(); else if(b){ man = truocOptn; go0(b); } }
  else if(m.che==='he' && mk==='go' && HE[k] && !s && !a){ m.co = HE[k]; }
  else if(m.che==='he' && mk==='go' && m.co===16 && !s && 'ABCDEF'.includes(BIEN_PHIM[k]||'-')) go0(BIEN_PHIM[k]);
  else if(P[k]){ const f = P[k][s?4:a?5:3]; if(['r','x','s','sang','c'].includes(mk) && !(['bang','ac','sd'].includes(k) && !a)) { veMan(); return; } if(f) f(); }
  veMan();
}

/* ---------- Vẽ ---------- */
const HANG_PHIM = [['ps','can','bp','lt','log','ln'],['neg','dms','inv','sin','cos','tan'],['sto','eng','mo','dong','sd','mc'],['7','8','9','del','ac'],['4','5','6','nhan','chia'],['1','2','3','cong','tru'],['0','cham','mu10','ans','bang']];
const TEN_DOC = {ps:'Phân số',can:'Căn bậc hai',bp:'Bình phương',lt:'Luỹ thừa',tp:'Tích phân',log:'Lôgarit cơ số bất kì',neg:'Dấu âm',dms:'Độ phút giây',inv:'Nghịch đảo',cham:'Dấu chấm thập phân',mu10:'Nhân 10 mũ',sd:'Đổi phân số, thập phân',mo:'Mở ngoặc',dong:'Đóng ngoặc',nhan:'Nhân',chia:'Chia',cong:'Cộng',tru:'Trừ',bang:'Bằng',del:'Xoá một phím',ac:'Xoá hết',x:'x'};
const nut = k => { const p = P[k]; return `<button type="button" class="p p-${k}${/^\d$/.test(k)||['cham','mu10','ans','bang','cong','tru','nhan','chia'].includes(k)?' so':''}" data-mt="${k}"${TEN_DOC[k]?` aria-label="${TEN_DOC[k]}"`:''}><span class="ph" aria-hidden="true"><span class="s">${p[1]}</span><span class="a">${p[2]}</span></span><span class="mat"><span>${p[0]}</span></span></button>`; };
const canh = (k,t) => `<button type="button" class="d-${k}" data-mt="${k}" aria-label="${t}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 16l7-8 7 8"/></svg></button>`;
const troi = (k,t) => `<button type="button" class="tron t-${k}" data-mt="${k}"><span>${t}</span><i></i></button>`;
function veMay(){
  el.innerHTML = `<div class="mh10">
   <div class="hieu"><b>MINH HOÀNG<small>crushtoan.web.app</small></b><span>MH-10</span></div><div class="khung"><div class="lcd" aria-live="polite"></div></div>
   <div class="pb">${troi('shift','SHIFT')}${troi('alpha','ALPHA')}<div class="dpad">${canh('len','Lên')}${canh('trai','Trái')}${canh('phai','Phải')}${canh('xuong','Xuống')}</div>${troi('menu','<em>MENU</em> SETUP')}${troi('on','<em>ON</em>')}
    ${['optn','calc','tp','x'].map(nut).join('')}</div>
   ${HANG_PHIM.map(h=>`<div class="h${h.length}">${h.map(nut).join('')}</div>`).join('')}</div>`;
}
/* Biểu tượng trong MENU, tự vẽ trên lưới 24×18 */
const HV = {tinh:'<path d="M3 3l4 4M7 3L3 7M14 5h6M17 2.6v0M17 7.4v0M3 13h5M5.5 10.5v5M14 13h6"/>', phuc:'<path d="M2 3h20v12H2zM12 3v12"/><path d="M6 8v4M6 6v0M14.5 12.5h5M14.5 12.5l4-6"/>', he:'<text x="1" y="8">2 8</text><text x="1" y="17">10 16</text>', mt:'<path d="M6 2H3v14h3M18 2h3v14h-3"/><path d="M7.5 4.5h3v3h-3zM13.5 4.5h3v3h-3zM7.5 10.5h3v3h-3zM13.5 10.5h3v3h-3z"/>', vt:'<path d="M7 15V3M7 3L4.5 6M7 3l2.5 3M7 15h13M20 15l-3-2.4M20 15l-3 2.4M7 15l9-9M16 6h-3.4M16 6v3.4"/>', tk:'<path d="M3 2v14h18"/><path d="M6 16v-4h3v4M9 16V8h3v8M12 16V5h3v11M15 16v-6h3v6" /><path d="M5 5h3"/>', sh:'<path d="M7 5c-5 0-5 8 0 8 4 0 6-8 10-8 5 0 5 8 0 8-4 0-6-8-10-8z"/>', bang:'<path d="M2 2h20v14H2zM12 2v14M2 6h20M5 9.5h4M5 12.5h4M15 9.5h4M15 12.5h4"/>', pt:'<text x="3" y="8">x y</text><text x="3" y="17">= 0</text>', bpt:'<text x="3" y="8">x y</text><text x="3" y="17">&gt; 0</text>', ds:'<path d="M12 2v13M8 15h8M4 6l16-3M4 6l-2.5 6h5zM20 3l-2.5 6h5z"/>', tl:'<path d="M2 5h6v7H2zM16 5h6v7h-6M22 5v7"/><path d="M12 6.4v0M12 10.6v0"/>', hh:'<path d="M2 15L9 4v11L17 3v12h5"/>'};
const ICON = {can:'√<i>x</i>', pin:'<svg viewBox="0 0 16 8"><path d="M1 1h12v6H1zM13 3h2v2h-2z"/></svg>'};
const ngan = v => { if(!v) return 'Lỗi'; let t = viet(v,'tp',true).replace(/<span class="mm">×10<sup>(.*?)<\/sup><\/span>/,'E$1'); if(/<|⌟/.test(t)) t = String(v.x); if(t.includes('E')){ const [a,b] = t.split('E'); return a.slice(0,4).replace(/\.$/,'')+'E'+b; } const am = t.startsWith('−') ? 1 : 0; return t.length>6+am ? t.slice(0,6+am).replace(/[.,]$/,'') : t; };
const giaTri = (v,k) => { const h = viet(v,k||kieuGoc()); return `<div class="gt">${h}</div>`; };
function oSo(i, cls=''){ const v = man.v[i], t = ngan(v), am = t.startsWith('−') && man.loai!=='mt' && man.loai!=='tl'; return `<button type="button" class="oc ${cls}${i===man.i?' on':''}" data-mt="o:${i}"><i>${am?'−':cls.includes('dau')?'+':''}</i><b>${am?t.slice(1):t}</b></button>`; }
function veO(){ const n = man; let h = '';
  if(n.loai==='he'){ const k = n.cot; h = `<div class="cuonx"><div class="he" style="--n:${n.v.length/k}">${Array.from({length:n.v.length/k},(_,r)=>`<div>${Array.from({length:k},(_,j)=>oSo(r*k+j,j && j<k-1 ? 'dau' : '')+(j<k-1 ? 'xyzt'[j]+(j===k-2?'=':'') : '')).join('')}</div>`).join('')}</div></div>`; }
  else if(n.loai==='dt'){ const b = n.bac, it = n.v.map((_,i)=>oSo(i,i?'dau':'')+(MU[b-i])); if(n.dau) it[b] += `<span>${n.dau.replace('<','&lt;')}0</span>`; h = `<div class="nho">${n.t}</div><div class="dt"><div>${it.slice(0,3).join('')}</div><div>${it.slice(3).join('')}</div></div>`; }
  else if(n.loai==='mt') h = `<div class="nho">${n.t}</div><div class="mtk" style="grid-template-columns:repeat(${n.cot},max-content)">${n.v.map((_,i)=>oSo(i)).join('')}</div>`;
  else if(n.loai==='d') h = `<div class="nho">${n.t}</div><div class="he" style="--n:3">${[0,1,2].map(r=>`<div>${'xyz'[r]}=${oSo(r*2)}${oSo(r*2+1,'dau')}t</div>`).join('')}</div>`;
  else if(n.loai==='p') h = `<div class="nho">${n.t}</div><div class="dt"><div>${[0,1,2].map(i=>oSo(i,i?'dau':'')+'xyz'[i]).join('')}</div><div>${oSo(3,'dau')}<span>=0</span></div></div>`;
  else if(n.loai==='tl') h = `<div class="tl1">${oSo(0,'gc')}:${oSo(1,'gc')}=${n.kieu ? oSo(2,'gc')+':<span class="X">X</span>' : '<span class="X">X</span>:'+oSo(2,'gc')}</div>`;
  return `<div class="nhohon">${h}</div>${ed.row.length ? go1() : giaTri(n.v[n.i])}`;
}
const go1 = () => `<div class="go vao">${ve(ed.row,true)}</div>`;
function veH(){ const n = man, tong = soDong(), dau = n.nho ? Math.max(0,Math.min(n.i,tong-3)>0 && n.i>2 ? n.i-2 : 0) : 0, hg = n.hang.map((h,i)=>{ const on = i===n.i, dg = on && ed.row.length; return `<button type="button" class="dg1${on && !dg ? ' nguoc' : ''}" data-mt="h:${i}">${h.l}${dg ? `<span class="go gh">${ve(ed.row,true)}</span>` : h.v ? viet(h.v,'dung',true) : ''}</button>`; });
  if(n.xn){ while(hg.length<2) hg.push('<div class="dg1"></div>'); hg.push(`<button type="button" class="dg1${n.i===n.hang.length?' nguoc':''}" data-mt="h:${n.hang.length}">Xác nhận</button>`); }
  return `<div class="${n.nho?'nho dg0':'dg1'}">${n.t}</div>${(n.nho ? hg.slice(dau,dau+3) : hg).join('')}`; }
function veB(){ const n = man, d = Math.max(0,Math.min(n.i-3,n.rows.length-3)), tu = Math.min(d,Math.max(0,n.i-3)), h = Array.from({length:4},(_,j)=>tu+j), o = (r,c1) => { const x = n.rows[r]; if(!x) return ''; const v = n.dau[c1]==='Freq' ? x[x.length-1] : x[c1]; return v===null ? 'Lỗi' : ngan(v); };
  const x = n.rows[n.i], v = x && (n.dau[n.c]==='Freq' ? x[x.length-1] : x[n.c]);
  return `<table class="bg"><tr><th></th>${n.dau.map(t=>`<th>${t}</th>`).join('')}</tr>${h.map(r=>`<tr><th>${r+1}</th>${n.dau.map((_,c1)=>`<td><button type="button" class="${r===n.i && c1===n.c?'on':''}" data-mt="b:${r}.${c1}">${o(r,c1)}</button></td>`).join('')}</tr>`).join('')}</table>${ed.row.length ? go1() : v ? giaTri(v) : x && v===null ? '<div class="gt">Lỗi</div>' : ''}`; }
const thanh = (p,n) => n>1 ? `<i class="thanh" style="top:${8+p*(78/n)}%;height:${78/n}%"></i>` : '';
function than(){ const n = man, k = n.k;
  if(k==='go'){
    const luc = m.cuc; if(kq && kq.cuc!==undefined) m.cuc = kq.cuc;
    const goc_ = !ed.row.length || (!kq && JSON.stringify(ed.row)===JSON.stringify(dauDong())), r = !kq ? (goc_ && nhanDuoi() ? `<div class="gt nh2">${nhanDuoi()}</div>` : '') : kq.giai ? `<div class="gt gi"><div><span>${CHU[kq.giai.an]||kq.giai.an}=</span>${L.thapPhan(kq.giai.x,may())}</div><div><span>L−R=</span>${L.thapPhan(kq.giai.du,may())}</div></div>` : `<div class="gt">${kq.h || (kq.he!==undefined ? L.vietHe(kq.he,m.co) : viet(kq.v,kq.kieu))}</div>`; m.cuc = luc;
    return `${m.che==='he' ? `<div class="dg1">[${({10:'Dec',16:'Hex',2:'Bin',8:'Oct'})[m.co]}]</div>` : ''}<div class="go${motDong()?' dong':''}">${ve(phan ? phan.ds[phan.i] : ed.row, !kq)}${kq && kq.hau ? `<span>${kq.hau}</span>` : ''}</div>${r}`;
  }
  if(k==='calc') return `<div class="go">${ve(n.row,false)}</div><div class="cl dg1${ed.row.length?'':' nguoc'}">${CHU[n.bien[n.i]]||n.bien[n.i]} =${ed.row.length ? `<span class="go gh">${ve(ed.row,true)}</span>` : viet(m.bien[n.bien[n.i]]||O,'dung',true)}</div>`;
  if(k==='fx') return `<div class="go"><span>${n.ten}(<i>x</i>)=</span>${ve(ed.row,true)}</div>`;
  if(k==='menu'){ const h = Math.floor(n.i/4), tu = h===0 ? 0 : h>=3 ? 2 : h-1; return `<div class="mn">${TEN_CHE.slice(tu*4,tu*4+8).map(([c1],j)=>{ const i = tu*4+j; return `<button type="button" class="${i===n.i?'on':''}" data-mt="m:${i}" aria-label="${TEN_CHE[i][1]}"><svg viewBox="0 0 24 18">${HV[c1]}</svg><b>${nhanSo(i)}</b></button>`; }).join('')}</div><div class="mt1">${nhanSo(n.i)}:${TEN_CHE[n.i][1]}</div>`; }
  if(k==='ds'){ const t = n.trang[n.p]; return `${n.t?`<div class="dg1">${n.t}</div>`:''}<div class="ds c${n.cot}${n.nho?' nho':''}">${t.map((x,i)=>`<button type="button" class="${x.rong||(n.cot===0&&n.p)?'rong':''}" data-mt="i:${i}">${'xyz'.includes(x.n)?`<i>${x.n}</i>`:x.n}:${x.t}</button>`).join('')}</div>${n.duoi?`<div class="dg1">${n.duoi}</div>`:''}${thanh(n.p,n.trang.length)}`; }
  if(k==='hoi') return `${n.dong.map(d=>`<div class="dg1">${d}</div>`).join('')}<div class="mt1">Chọn ${n.a}~${n.b}</div>`;
  if(k==='tin') return n.giua ? `<div class="giua">${n.h}</div>` : `<div class="dgs">${n.h}</div>`;
  if(k==='loi') return `<div class="dg1">${n.t}</div><div class="dg1"></div><div class="dg1">[AC]  :Hủy</div><div class="dg1">[<i class="mt3">◂</i>][<i class="mt3">▸</i>]:Đi đến</div>`;
  if(k==='o') return veO(); if(k==='h') return veH(); if(k==='b') return veB();
  if(k==='c'){ const h = n.hang.map((x,i)=>`<button type="button" class="dg1" data-mt="c:${i}">${n.ngang?n.t:''}${x.l}<span class="${i===n.i?'nguoc2':''}">${x.ds[x.i]}</span></button>`); return (n.ngang ? '' : `<div class="dg1">${n.t}</div>`)+h.join(''); }
  if(k==='r'){ const x = n.d[n.i]; return `<div class="dgs">${x.d.map(d=>`<div>${d}</div>`).join('')}${x.l?`<div>${x.l}</div>`:''}</div>${x.bpt ? (n.kieu==='tp' ? `<div class="gt nho gi">${x.moc.map((v,i)=>`<div><span>${'abcdefgh'[i]}=</span>${viet(v,'tp')}</div>`).join('')}</div>` : `<div class="gt">${x.bpt(n.kieu)}</div>`) : `<div class="gt">${x.h || viet(x.v,n.kieu)}</div>`}`; }
  if(k==='s') return `<div class="nho sdt">${n.t?`<div>${n.t}</div>`:''}${n.trang[n.p].map(([a,b])=>`<div><span>${a}</span>=${b}</div>`).join('')}</div>${thanh(n.p,n.trang.length)}`;
  if(k==='x') return `<div class="dgs">${n.h}</div>${n.trai?`<div class="tr2">${n.trai}</div>`:''}<div class="gt gi">${n.hai ? n.hai.map(([a,v])=>`<div><span>${a}</span>${viet(v,'tp')}</div>`).join('') : n.v ? viet(n.v,n.kieu,false) : n.duoi||''}</div>`;
  if(k==='nho') return `<div class="nho nb">${L.BIEN.map(b=>`<button type="button" data-mt="${({A:'neg',B:'dms',C:'inv',D:'sin',E:'cos',F:'tan',M:'mc',x:'mo',y:'dong',z:'sd'})[b]}">${CHU[b]||b}=${viet(m.bien[b]||O,'tp',true)}</button>`).join('')}</div>`;
  if(k==='sang') return `<div class="dg1">Sáng/tối Mhình</div><div class="dg1"></div><div class="dg1"> Sáng     Tối</div><div class="dg1">  [<i class="mt3">◂</i>]      [<i class="mt3">▸</i>]</div>`;
  return '';
}
/* Tên dùng trong mã giữ như máy mẫu, hiện lên màn hình thì đổi sang tiếng Việt. Không thêm từ nào trùng với thẻ hay thuộc tính HTML. */
const VIET = [[/Point([A-D])/g,'Điểm$1'],['PointAns','ĐiểmAns'],[/Vct(?=[A-D]|Ans)/g,'Vtơ'],[/Mat(?=[A-D]|Ans)/g,'Mtr'],['Det(','Địnhthức('],['Trn(','Chuyểnvị('],['Identity(','Đơnvị('],['UnitV(','Vtđơnvị('],['Angle(','Góc('],['Conjg(','Liênhợp('],['ReP(','Phầnthực('],['ImP(','Phầnảo('],['Intersect(','Tương giao('],['>Freq<','>Tsố<'],['[From','[Từ'],['To)','Đến)'],['>Med<','>Tvị<'],[/\bmed\b/g,'Tvị'],[/\b[Mm]ode\b/g,'Mốt'],['GCD(','ƯCLN('],['LCM(','BCNN('],['FACT:','Ptích:']];
const dichViet = h => VIET.reduce((t,[a,b])=>typeof a==='string' ? t.split(a).join(b) : t.replace(a,b), h);
let khoaNN = null;                                                          // cụm dài tra trước, và chỉ khớp trọn từ
function dich(h){ const nn = NN(); if(!nn) return dichViet(h);
  if(!khoaNN){ const thoat = s => s.replace(/[.*+?^${}()|[\]\\/]/g,'\\$&'); khoaNN = new RegExp('(?<![\\p{L}\\d])('+Object.keys(nn.chu).sort((a,b)=>b.length-a.length).map(thoat).join('|')+')(?![\\p{L}])','gu'); }
  return h.split(/(<[^>]*>)/).map((x,i)=>i%2 ? x : x.replace(khoaNN,k=>nn.chu[k])).join(''); }
function bopChu(lcd){   // dòng chữ dài hơn màn hình thì bóp ngang cho vừa
  for(const e of lcd.querySelectorAll('.ds button,.th>.dg1,.dgs>div,.mt1,.nh2')){ const r = document.createRange(); r.selectNodeContents(e); const co = e.clientWidth, rong = r.getBoundingClientRect().width, het = e.matches('.nh2') ? co : Math.min(co, lcd.getBoundingClientRect().right-e.getBoundingClientRect().left-4); if(rong>het+1){ e.style.transform = `scaleX(${het/rong})`; e.style.transformOrigin = 'left'; e.style.overflow = 'visible'; } }
}
function veMan(){
  if(!el || !el.isConnected) return; const g = el.querySelector('.mh10'), lcd = el.querySelector('.lcd'), nn = NN(), k = man.k; dongVe = [];
  g.className = `mh10${S?' co-s':''}${A?' co-a':''}${m.che==='he'?' co-he':''}`; g.querySelector('.phay').textContent = m.phay==='.' ? '•' : ','; lcd.style.setProperty('--dam',1+m.sang*.13); lcd.lang = m.ng==='zh' ? 'zh-Hans' : nn ? m.ng : 'vi'; g.querySelector('.chu-hd').textContent = nn ? nn.chu['Hướng dẫn'] : 'Hướng dẫn';
  if(k==='tat'){ lcd.innerHTML = man.chao ? dich('<div class="giua chao">Toán không bao giờ<br>chê em đâu nha</div>') : ''; lcd.classList.toggle('tat',!man.chao); return; } lcd.classList.remove('tat');
  if(k==='hd'){ const c1 = `<span>${LOP}</span>`; lcd.innerHTML = `<div class="tt hdc"><div>${c1}${c1}</div>${S||A?`<b class="ng3">${S?'S':'A'}</b>`:''}</div><div class="th k-hd">${veHD()}</div>`; return; }
  const ds_ = ['ds','hoi','menu','s','nho','tin','sang'].includes(k), su = k==='go' && ['tinh','phuc','he','ds'].includes(m.che), n = m.su.length, i = suI<0 ? n : suI;
  const len_ = k==='menu' ? man.i>7 : k==='r' || k==='x' && man.cac ? man.i>0 : k==='calc' ? man.i>0 : k==='h' && man.nho ? man.i>0 : su && (kq || !ed.row.length) && i>0, xg = k==='menu' ? man.i<=7 : k==='r' ? man.i<man.d.length-1 : k==='x' && man.cac ? man.i<man.cac.length-1 : k==='calc' ? man.i<man.bien.length-1 : k==='h' && man.nho ? man.i<soDong()-1 : su && kq && suI>=0 && suI<n-1;
  const o = (x,t,b) => b ? `<span style="left:${x}%">${t}</span>` : '';
  const tt = `<div class="tt">${o(1.5,'<b class="ng3">S</b>',S)}${o(1.5,'<b class="ng3">A</b>',A)}${ds_ ? '' : o(11.5,'M',m.bien.M && m.bien.M.x)+o(13,'<span style="letter-spacing:-.14em">LƯU</span>',cho)+o(21.5,ICON.can,!motDong())+(m.che==='he' ? '' : `<button type="button" style="left:27.6%" data-mt="goc" aria-label="Đổi đơn vị góc"><b class="kh1">${m.don}</b></button>`)+o(39,m.so[0]==='Fix' ? 'TP' : '×10ⁿ',m.so[0]!=='Norm')+o(56,'<i>i</i>',m.che==='phuc'||m.che==='pt'&&k!=='ds')+o(47,'CHÈN',chen)+o(84,'<b class="kh1">&nbsp;</b>',kq && kq.con)+o(90,ICON.pin,1)}${o(68.5,'◂',(k==='ds'||k==='hoi')&&man.lui||k==='s')}${o(73,'▾',xg)}${o(78,'▴',len_)}</div>`;
  lcd.innerHTML = (NN() ? dich(tt) : tt)+`<div class="th k-${k}">${dich(than())}</div>`; if(NN()) bopChu(lcd);
  const t = lcd.querySelector('.tro'), go = t ? t.closest('.go') : lcd.querySelector('.go');
  if(go){ if(t){ const a = t.getBoundingClientRect(), b = go.getBoundingClientRect(); if(a.right>b.right-4) go.scrollLeft += a.right-b.right+10; if(a.bottom>b.bottom) go.scrollTop += a.bottom-b.bottom+4; }
    const mt = (c1,b) => { if(b && !go.classList.contains('gh')){ const s = document.createElement('i'); s.className = 'mui '+c1; s.textContent = c1==='mtr' ? '◂' : '▸'; go.after(s); } }; mt('mtr',go.scrollLeft>3); mt('mph',go.scrollWidth-go.clientWidth-go.scrollLeft>6); }
  const cx = lcd.querySelector('.cuonx'), on = cx && cx.querySelector('.on'); if(on){ const a = on.getBoundingClientRect(), b = cx.getBoundingClientRect(); if(a.right>b.right) cx.scrollLeft += a.right-b.right+2; }
}
function chamO(ev){   // chạm vào công thức để đặt con trỏ
  if(!goDuoc() || (kq && man.k==='go')) return; const g = ev.target.closest('.go'); if(!g || man.k==='calc' && !g.classList.contains('gh')) return;
  const o = ev.target.closest('[data-o]'), d = ev.target.closest('[data-r]');
  if(o && (!d || d.contains(o))){ const [r,i] = o.dataset.o.split('.').map(Number), b = o.getBoundingClientRect(); ed.cur = {r:dongVe[r], i:i+(ev.clientX>b.left+b.width/2?1:0)}; }
  else if(d){ const r = dongVe[Number(d.dataset.r)]; ed.cur = {r, i:r.length}; } else ed.cur = {r:ed.row, i:ed.row.length};
  veMan();
}
function click(ev){
  const b = ev.target.closest('[data-mt]'), mh = !b && man.k==='hd' && ev.target.closest('.lcd');
  if(mh){ const r = mh.getBoundingClientRect(); bam(ev.clientY>r.top+r.height*.4 ? 'xuong' : 'len'); return; }   // hướng dẫn: chạm phần dưới màn hình thì sang mục sau
  if(!b){ chamO(ev); return; } const k = b.dataset.mt, [l,x] = k.split(':');
  if(k==='goc'){ m.don = m.don==='D' ? 'R' : 'D'; luu(); if(kq && kq.v && man.k==='go')bang(); veMan(); return; }
  if(x===undefined) return bam(k); if(ev.target.closest('.go') && ed.row.length){ chamO(ev); return; }
  if(l==='i') man.trang[man.p][x].f(); else if(l==='m') moChe(TEN_CHE[x][0]); else if(ed.row.length) nutBang(); else if(l==='o' || l==='h' || l==='c') man.i = Number(x); else if(l==='b'){ const [r,c1] = x.split('.').map(Number); man.i = Math.min(r,man.rows.length); man.c = c1; }
  veMan();
}
const BAN = {'+':'cong','-':'tru','*':'nhan','/':'chia','.':'cham',',':'cham','(':'mo',')':'dong','Enter':'bang','=':'bang','Backspace':'del','Delete':'ac','ArrowLeft':'trai','ArrowRight':'phai','ArrowUp':'len','ArrowDown':'xuong','x':'x','^':'lt'};
document.addEventListener('keydown', ev => {
  if(!el || !el.isConnected || !el.offsetParent && getComputedStyle(el).position!=='fixed' || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  const a = document.activeElement; if(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return; if(document.querySelector('.modal.on')) return;
  const k = /^\d$/.test(ev.key) ? ev.key : BAN[ev.key]; if(!k) return; if(ev.key==='Enter' && a && a.tagName==='BUTTON' && !el.contains(a)) return;
  ev.preventDefault(); S = A = false; bam(k);
});
let mo_ = false;
return {gan(e){ if(m.ng!=='vi' && !window.MAY_NN) taiNN().then(()=>veMan(),()=>{}); if(el) el.innerHTML = ''; el = e; veMay(); if(!e.dataset.mh){ e.dataset.mh = 1; e.addEventListener('click',click); } if(!mo_){ mo_ = true; if(coGo()) veGo(); else MO[m.che](); } veMan(); }, bam, get man(){ return man; }};
})();
