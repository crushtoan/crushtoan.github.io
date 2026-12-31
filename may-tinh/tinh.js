/* MH-10, phần tính toán (không đụng tới giao diện, giao diện nằm ở may.js).
   Mỗi số là {x, e, y, f}: x phần thực, e dạng đúng của x (phân số, căn, π) hoặc null khi chỉ có số thập phân; y, f là phần ảo.
   Dạng đúng e là tổng các hạng tử {n/d · √r · π^k}, n và d là BigInt. Nhờ vậy 0,1+0,2 ra đúng 3/10, √8 ra 2√2, sin 60° ra √3/2.
   Ma trận và vectơ là {M:[[số]], vec:true nếu là vectơ}. */
window.MayTinhLoi = (() => {
'use strict';
const loi = t => { const e = new Error(t); e.may = t; return e; };
const MATH = 'Math ERROR', SYN = 'Syntax ERROR', DIM = 'Dimension ERROR', ARG = 'Argument ERROR', TIME = 'Time Out';

/* ---------- Dạng đúng ---------- */
const abs = a => a<0n ? -a : a;
const gcd = (a,b) => { a = abs(a); b = abs(b); while(b){ [a,b] = [b, a%b]; } return a; };
const TO = 10n**40n;
const ht = (n,d=1n,r=1,k=0) => { if(d<0n){ n = -n; d = -d; } const g = gcd(n,d)||1n; return {n:n/g, d:d/g, r, k}; };
const gon = ds => {   // gộp hạng tử giống nhau, quá lớn thì bỏ dạng đúng
  const m = new Map();
  for(const t of ds){ const key = t.r+'|'+t.k, c = m.get(key); m.set(key, c ? ht(c.n*t.d+t.n*c.d, c.d*t.d, t.r, t.k) : t); }
  const kq = [...m.values()].filter(t=>t.n!==0n).sort((a,b)=>b.k-a.k || a.r-b.r);
  return kq.length>4 || kq.some(t=>abs(t.n)>TO || t.d>TO || Math.abs(t.k)>4) ? null : kq;
};
const giaTri = e => e.reduce((s,t)=>s+Number(t.n)/Number(t.d)*Math.sqrt(t.r)*Math.PI**t.k, 0);
const eInt = n => [ht(BigInt(n))].filter(t=>t.n!==0n);
const eAdd = (a,b) => a && b && gon([...a,...b]);
const eNeg = a => a && a.map(t=>({...t, n:-t.n}));
const gcdN = (a,b) => { while(b) [a,b] = [b,a%b]; return a; };
const eMul = (a,b) => {
  if(!a || !b) return null;
  const kq = [];
  for(const p of a) for(const q of b){ const g = gcdN(p.r,q.r), r = p.r/g*(q.r/g); if(r>1e9) return null; kq.push(ht(p.n*q.n*BigInt(g), p.d*q.d, r, p.k+q.k)); }
  return gon(kq);
};
const eInv = a => {
  if(!a || !a.length) return null;
  if(a.length===1){ const t = a[0]; return gon([ht(t.d, t.n*BigInt(t.r), t.r, -t.k)]); }
  if(a.length===2 && a.every(t=>t.k===a[0].k)){ const lh = [a[0], {...a[1], n:-a[1].n}], m = eMul(a, lh); return m && m.length===1 && m[0].r===1 ? eMul(lh, eInv(m)) : null; }
  return null;
};
const laHuu = e => !!e && (e.length===0 || (e.length===1 && e[0].r===1 && e[0].k===0));   // số hữu tỉ
const huu = e => e.length ? e[0] : ht(0n);
const canNguyen = n => { if(n<0n) return null; if(n<2n) return n; let x = BigInt(Math.floor(Math.sqrt(Number(n)))); for(let i=0;i<60;i++){ const y = (x+n/x)/2n; if(abs(y-x)<=1n){ for(const z of [y-1n,y,y+1n,x]) if(z>=0n && z*z===n) return z; return null; } x = y; } return null; };
const eSqrt = e => {
  if(!e) return null;
  if(!e.length) return [];
  if(laHuu(e)){
    const {n,d} = e[0]; if(n<0n) return null;
    let m = n*d, ngoai = 1n;
    const c = canNguyen(m); if(c!==null) return gon([ht(c,d)]);
    if(m>10n**15n){ for(let p=2n;p<2000n && m>10n**9n;p++) while(m%(p*p)===0n){ m /= p*p; ngoai *= p; } }
    if(m>10n**12n) return null;
    let s = Number(m); for(let p=2;p*p<=s;p++) while(s%(p*p)===0){ s /= p*p; ngoai *= BigInt(p); }
    return s>1e9 ? null : gon([ht(ngoai,d,s)]);
  }
  if(e.length===1 && e[0].k%2===0){ const t = e[0]; if(t.r===1 && t.n>0n){ const c = eSqrt([ht(t.n,t.d)]); return c && c.map(u=>({...u, k:t.k/2})); } return null; }
  return null;
};

/* ---------- Số ---------- */
const so = (x,e) => { if(!Number.isFinite(x) || Math.abs(x)>=1e100) throw loi(MATH); return {x:x===0?0:x, e:e||null, y:0, f:null}; };
const tuE = e => so(giaTri(e), e);
const R = n => Number.isInteger(n) && Math.abs(n)<1e15 ? so(n, eInt(n)) : so(n, null);
const Q = (a,b) => tuE([ht(BigInt(a),BigInt(b))].filter(t=>t.n!==0n));
const PI = tuE([ht(1n,1n,1,1)]), E = so(Math.E), O = R(0), I = {x:0, e:[], y:1, f:eInt(1)};
const thuc = a => { if(a.M) throw loi(ARG); if(a.y!==0) throw loi(MATH); return a; };
const phuc = (a,b) => ({x:a.x, e:a.e, y:b.x, f:b.x===0?null:b.e});
const Re = a => ({x:a.x, e:a.e, y:0, f:null}), Im = a => a.y===0 ? O : {x:a.y, e:a.f, y:0, f:null};
const cong1 = (a,b) => { const e = eAdd(a.e,b.e); if(e) return tuE(e); const s = a.x+b.x; return so(Math.abs(s)<1e-14*Math.max(Math.abs(a.x),Math.abs(b.x)) ? 0 : s); };
const nhan1 = (a,b) => { if((a.e&&!a.e.length)||(b.e&&!b.e.length)) return O; const e = eMul(a.e,b.e); return e ? tuE(e) : so(a.x*b.x); };
const doi1 = a => ({x:a.x===0?0:-a.x, e:eNeg(a.e), y:0, f:null});
const chia1 = (a,b) => { if(b.x===0) throw loi(MATH); const v = eInv(b.e), e = v && eMul(a.e,v); return e ? tuE(e) : so(a.x/b.x); };
const each = (a,h) => ({...a, M:a.M.map(r=>r.map(h))});
const cung = (a,b) => { if(!a.M || !b.M || !!a.vec!==!!b.vec || a.M.length!==b.M.length || a.M[0].length!==b.M[0].length) throw loi(DIM); };
function add(a,b){
  if(a.M || b.M){ cung(a,b); return {...a, M:a.M.map((r,i)=>r.map((v,j)=>add(v,b.M[i][j])))}; }
  return a.y===0 && b.y===0 ? cong1(a,b) : phuc(cong1(Re(a),Re(b)), cong1(Im(a),Im(b)));
}
function neg(a){ if(a.M) return each(a,neg); return a.y===0 ? doi1(a) : phuc(doi1(Re(a)), doi1(Im(a))); }
const sub = (a,b) => add(a,neg(b));
function mul(a,b){
  if(a.M && b.M){
    if(a.vec && b.vec) return cross(a,b);
    if(a.vec || b.vec || a.M[0].length!==b.M.length) throw loi(DIM);
    return {M:a.M.map(r=>b.M[0].map((_,j)=>r.reduce((s,v,k)=>add(s,mul(v,b.M[k][j])),O)))};
  }
  if(a.M) return each(a,v=>mul(v,b));
  if(b.M) return each(b,v=>mul(a,v));
  if(a.y===0 && b.y===0) return nhan1(a,b);
  const [p,q,r,s] = [Re(a),Im(a),Re(b),Im(b)];
  return phuc(cong1(nhan1(p,r),doi1(nhan1(q,s))), cong1(nhan1(p,s),nhan1(q,r)));
}
function div(a,b){
  if(b.M) throw loi(DIM);
  if(a.M) return each(a,v=>div(v,b));
  if(a.y===0 && b.y===0) return chia1(a,b);
  const m = cong1(nhan1(Re(b),Re(b)),nhan1(Im(b),Im(b))), t = mul(a,conj(b));
  return phuc(chia1(Re(t),m), chia1(Im(t),m));
}
const conj = a => a.y===0 ? a : phuc(Re(a), doi1(Im(a)));
const sq = a => mul(a,a);
let phucOn = false;   // chỉ chế độ Số phức mới cho căn của số âm
function sqrt(a){
  if(a.M) throw loi(ARG);
  if(a.y===0){
    if(a.x<0){ if(!phucOn) throw loi(MATH); return phuc(O, sqrt(neg(a))); }
    const e = eSqrt(a.e); return e ? tuE(e) : so(Math.sqrt(a.x));
  }
  const m = mag(a), u = sqrt(div(add(m,Re(a)),R(2))), v = sqrt(div(sub(m,Re(a)),R(2)));
  return phuc(u, a.y<0 ? neg(v) : v);
}
function mag(a){
  if(a.M){ if(!a.vec) throw loi(ARG); return sqrt(a.M[0].reduce((s,v)=>add(s,sq(v)),O)); }
  if(a.y===0) return a.x<0 ? neg(a) : a;
  return sqrt(add(sq(Re(a)),sq(Im(a))));
}
/* Đoán dạng đúng của một số đo được bằng phép tính gần đúng (tích phân, nghiệm…): phân số mẫu nhỏ, rồi bội của π */
function lienPhan(x, mau, sai){
  const am = x<0; let v = Math.abs(x), a0 = 0, b0 = 1, a1 = 1, b1 = 0, t = v;
  for(let i=0;i<20;i++){
    const q = Math.floor(t); [a0,a1] = [a1,q*a1+a0]; [b0,b1] = [b1,q*b1+b0];
    if(b1>mau || a1>1e9) return null;
    if(Math.abs(v-a1/b1)<=sai*Math.max(1,v)) return a1===0 ? [0,1] : [am?-a1:a1,b1];
    t = 1/(t-q); if(!Number.isFinite(t)) return null;
  }
  return null;
}
function doan(v, sai=1e-12, mau=1000){
  if(v.e) return v;
  let p = lienPhan(v.x,mau,sai); if(p) return Q(...p);
  p = lienPhan(v.x/Math.PI,120,sai); if(p) return mul(Q(...p),PI);
  const s = v.x*v.x; if(s<1e6 && s>1e-6 && (p = lienPhan(s,400,sai*2))){ const c = sqrt(Q(...p)); return v.x<0 ? neg(c) : c; }
  return v;
}
const snap = x => { const p = lienPhan(x,12,1e-14); return p ? Q(...p) : so(x); };

/* ---------- Luỹ thừa, mũ, lôgarit ---------- */
function mu(a,b){
  if(b.M) throw loi(ARG);
  const n = laHuu(b.e) && huu(b.e).d===1n ? Number(huu(b.e).n) : null;
  if(a.M){
    if(a.vec || n===null || a.M.length!==a.M[0].length) throw loi(DIM);
    if(n<0) return mu(nghichDao(a), R(-n));
    let k = donVi(a.M.length); if(n>20) throw loi(ARG); for(let i=0;i<n;i++) k = mul(k,a); return k;
  }
  if(b.y!==0) throw loi(MATH);
  if(a.x===0 && a.y===0){ if(b.x<=0) throw loi(MATH); return O; }
  if(a===E) return so(Math.exp(b.x));
  if(n!==null && Math.abs(n)<=400 && (a.e || a.y!==0)){
    let k = R(1), g = a, m = Math.abs(n); while(m){ if(m&1) k = mul(k,g); m >>= 1; if(m) g = mul(g,g); }
    return n<0 ? div(R(1),k) : k;
  }
  thuc(a);
  if(n===null && laHuu(b.e)){   // mũ phân số: khai căn trước
    const {n:p,d:q} = huu(b.e); if(q<50n){ if(a.x<0 && q%2n===0n) throw loi(MATH); const c = can(a,Number(q)); if(c.e || a.x<0) return mu(c, tuE([ht(p)])); }
  }
  if(a.x<0 && n===null) throw loi(MATH);
  return so(a.x**b.x);
}
function can(a,q){   // căn bậc q nguyên dương
  thuc(a); if(q===2) return sqrt(a);
  if(a.x<0){ if(q%2===0) throw loi(MATH); return neg(can(neg(a),q)); }
  const x = Math.round(a.x**(1/q));
  if(laHuu(a.e)){ const {n,d} = huu(a.e), p = BigInt(Math.round(Number(n)**(1/q))), s = BigInt(Math.round(Number(d)**(1/q))); if(p**BigInt(q)===n && s**BigInt(q)===d) return tuE([ht(p,s)].filter(t=>t.n)); }
  return so(x && x**q===a.x ? x : q===3 ? Math.cbrt(a.x) : a.x**(1/q));
}
function canBac(q,a){
  thuc(q); if(q.x===0) throw loi(MATH);
  return Number.isInteger(q.x) && q.x>0 && q.x<100 ? can(a,q.x) : mu(a,div(R(1),q));
}
const duong = a => { thuc(a); if(a.x<=0) throw loi(MATH); return a.x; };
const ln = a => a===E ? R(1) : snap(Math.log(duong(a)));
const log10 = a => snap(Math.log10(duong(a)));
function logb(b,a){ const p = duong(b), q = duong(a); if(p===1) throw loi(MATH); return snap(Math.log(q)/Math.log(p)); }

/* ---------- Lượng giác ---------- */
// góc → số lần π (dạng đúng nếu được); don: 'D' độ, 'R' rađian, 'G' grad
const theoPi = (a,don) => don==='R' ? (a.e && a.e.every(t=>t.k===1&&t.r===1) ? (a.e.length ? [ht(a.e[0].n,a.e[0].d)] : []) : null) : laHuu(a.e) ? gon([ht(huu(a.e).n, huu(a.e).d*(don==='D'?180n:200n))]) : null;
const rad = (a,don) => don==='R' ? a.x : a.x*Math.PI/(don==='D'?180:200);
const BANG = {};   // sin của k·15°, k = 0…6
[['0'],[[-1,4,2],[1,4,6]],[[1,2,1]],[[1,2,2]],[[1,2,3]],[[1,4,2],[1,4,6]],[[1,1,1]]].forEach((v,k)=>{ BANG[k] = v[0]==='0' ? [] : v.map(([n,d,r])=>ht(BigInt(n),BigInt(d),r)); });
function sin(a,don){
  thuc(a); const p = theoPi(a,don);
  if(p){
    const {n,d} = p.length ? p[0] : ht(0n);
    if(12n%d===0n){ let k = Number(((n*(12n/d))%24n+24n)%24n), am = false; if(k>=12){ k -= 12; am = true; } if(k>6) k = 12-k; const e = BANG[k]; return tuE(am ? eNeg(e) : e); }
    return so(Math.sin(Number(((n%(2n*d)))) / Number(d) * Math.PI));
  }
  if(Math.abs(rad(a,don))>1e10) throw loi(MATH);
  return so(Math.sin(rad(a,don)));
}
const vuong = don => don==='R' ? div(PI,R(2)) : R(don==='D'?90:100);
const cos = (a,don) => { thuc(a); return theoPi(a,don) ? sin(add(a,vuong(don)),don) : so(Math.cos(rad(a,don))); };
const tan = (a,don) => { const c = cos(a,don); if(Math.abs(c.x)<1e-15) throw loi(MATH); return c.e ? div(sin(a,don),c) : so(Math.tan(rad(a,don))); };
function raGoc(x,don){   // x rađian → đơn vị đang dùng, góc đẹp thì ra dạng đúng
  const p = lienPhan(x/Math.PI,12,1e-14), q = p && Q(...p);
  return don==='R' ? (q ? mul(q,PI) : so(x)) : q ? mul(q,R(don==='D'?180:200)) : so(x*(don==='D'?180:200)/Math.PI);
}
const trong1 = a => { thuc(a); if(Math.abs(a.x)>1){ if(Math.abs(a.x)<1+1e-13) return Math.sign(a.x); throw loi(MATH); } return a.x; };
const asin = (a,don) => raGoc(Math.asin(trong1(a)),don), acos = (a,don) => raGoc(Math.acos(trong1(a)),don), atan = (a,don) => raGoc(Math.atan(thuc(a).x),don);
const arg = (a,don) => { if(a.x===0 && a.y===0) throw loi(MATH); return raGoc(Math.atan2(a.y,a.x),don); };

/* ---------- Số nguyên ---------- */
const nguyen = a => { thuc(a); if(!Number.isInteger(a.x) || Math.abs(a.x)>1e10) throw loi(MATH); return a.x; };
const lon = b => { const n = Number(b); return abs(b)<TO ? tuE(b===0n?[]:[ht(b)]) : so(n); };
function giaiThua(a){ const n = nguyen(a); if(n<0 || n>69) throw loi(MATH); let k = 1n; for(let i=2n;i<=BigInt(n);i++) k *= i; return lon(k); }
function chinhHop(a,b,to){
  const n = nguyen(a), r = nguyen(b); if(n<0 || r<0 || r>n) throw loi(MATH);
  let k = 1n; const m = to ? Math.min(r,n-r) : r; if(m>5000) throw loi(MATH);
  for(let i=0;i<m;i++){ k *= BigInt(n-i); if(to) k /= BigInt(i+1); } return lon(k);
}
const ucln = (...a) => R(a.map(nguyen).map(Math.abs).reduce(gcdN));
const bcnn = (...a) => R(a.map(nguyen).map(Math.abs).reduce((p,q)=>p&&q ? p/gcdN(p,q)*q : 0));
function phanTich(n){ const kq = []; for(let p=2;p*p<=n;p+=p===2?1:2){ let k = 0; while(n%p===0){ n /= p; k++; } if(k) kq.push([p,k]); } if(n>1) kq.push([n,1]); return kq; }
const sanN = a => laHuu(a.e) ? (()=>{ const {n,d} = huu(a.e); let q = n/d; if(n<0n && n%d!==0n) q -= 1n; return lon(q); })() : R(Math.floor(a.x));
const cat = a => { thuc(a); return a.x<0 ? neg(sanN(neg(a))) : sanN(a); };

/* ---------- Ma trận, vectơ ---------- */
const donVi = n => ({M:Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?R(1):O))});
const vuongMT = a => { if(!a.M || a.vec || a.M.length!==a.M[0].length) throw loi(DIM); return a.M; };
function det(a){
  const m = vuongMT(a).map(r=>[...r]), n = m.length; let k = R(1);
  for(let c=0;c<n;c++){
    let p = c; for(let i=c;i<n;i++) if(Math.abs(m[i][c].x)>Math.abs(m[p][c].x)) p = i;
    if(Math.abs(m[p][c].x)<1e-13) return O;
    if(p!==c){ [m[p],m[c]] = [m[c],m[p]]; k = neg(k); }
    k = mul(k,m[c][c]);
    for(let i=c+1;i<n;i++){ const t = div(m[i][c],m[c][c]); for(let j=c;j<n;j++) m[i][j] = sub(m[i][j],mul(t,m[c][j])); }
  }
  return k;
}
/* Khử Gauss–Jordan cho [A|B]; trả về ma trận đã rút gọn và các cột có phần tử trụ */
function khu(m, cot){
  m = m.map(r=>[...r]); const tru = []; let h = 0;
  for(let c=0;c<cot && h<m.length;c++){
    let p = h; for(let i=h;i<m.length;i++) if(Math.abs(m[i][c].x)>Math.abs(m[p][c].x)) p = i;
    if(Math.abs(m[p][c].x)<1e-12) continue;
    [m[p],m[h]] = [m[h],m[p]]; const t = m[h][c]; m[h] = m[h].map(v=>div(v,t));
    for(let i=0;i<m.length;i++) if(i!==h && m[i][c].x!==0){ const k = m[i][c]; m[i] = m[i].map((v,j)=>sub(v,mul(k,m[h][j]))); }
    tru.push(c); h++;
  }
  return {m, tru};
}
function nghichDao(a){ const n = vuongMT(a).length, I = donVi(n).M, k = khu(a.M.map((r,i)=>[...r,...I[i]]),n); if(k.tru.length<n) throw loi(MATH); return {M:k.m.map(r=>r.slice(n))}; }
const chuyenVi = a => { if(!a.M || a.vec) throw loi(DIM); return {M:a.M[0].map((_,j)=>a.M.map(r=>r[j]))}; };
const vt = a => { if(!a.M || !a.vec) throw loi(ARG); return a.M[0]; };
const vec = ds => ({M:[ds], vec:true});
const dot = (a,b) => { const p = vt(a), q = vt(b); if(p.length!==q.length) throw loi(DIM); return p.reduce((s,v,i)=>add(s,mul(v,q[i])),O); };
function cross(a,b){
  let p = vt(a), q = vt(b); if(p.length!==q.length) throw loi(DIM); if(p.length===2){ p = [...p,O]; q = [...q,O]; }
  const h = (i,j) => sub(mul(p[i],q[j]),mul(p[j],q[i])); return vec([h(1,2),h(2,0),h(0,1)]);
}
const gocVT = (a,b,don) => acos(div(dot(a,b),mul(mag(a),mag(b))),don);
const donViVT = a => { const m = mag(a); return div(a,m); };

/* ---------- Giải tích số ---------- */
const GK = [[0.991455371120812639206854697526329,0.022935322010529224963732008058970,0],[0.949107912342758524526189684047851,0.063092092629978553290700663189204,0.129484966168869693270611432679082],[0.864864423359769072789712788640926,0.104790010322250183839876322541518,0],[0.741531185599394439863864773280788,0.140653259715525918745189590510238,0.279705391489276667901467771423780],[0.586087235467691130294144845693013,0.169004726639267902826583426598550,0],[0.405845151377397166906606412076961,0.190350578064785409913256402421014,0.381830050505118944950369775488975],[0.207784955007898467600689403773245,0.204432940075298892414161999234649,0],[0,0.209482141084727828012999174891714,0.417959183673469387755102040816327]];
function tichPhan(f,a,b){
  let dem = 0;
  const mot = (a,b) => { const c = (a+b)/2, h = (b-a)/2; let k = 0, g = 0; dem += 15; if(dem>60000) throw loi(TIME);
    for(const [t,w,v] of GK){ const s = t ? f(c-h*t)+f(c+h*t) : f(c); k += w*s; g += v*s; } return [k*h, Math.abs(k-g)*h, a, b]; };
  if(a===b) return 0; const am = a>b; if(am) [a,b] = [b,a];
  let ds = [mot(a,b)];
  for(let i=0;i<1500;i++){
    const tong = ds.reduce((s,d)=>s+d[0],0), sai = ds.reduce((s,d)=>s+d[1],0);
    if(sai<=1e-13*Math.max(1e-3,Math.abs(tong)) || (i>400 && sai<=1e-9*Math.max(1,Math.abs(tong)))) return am ? -tong : tong;
    let j = 0; ds.forEach((d,k)=>{ if(d[1]>ds[j][1]) j = k; }); const [,,p,q] = ds[j], c = (p+q)/2;
    if(c===p || c===q) break; ds.splice(j,1,mot(p,c),mot(c,q));
  }
  const tong = ds.reduce((s,d)=>s+d[0],0); if(ds.reduce((s,d)=>s+d[1],0)>1e-6*Math.max(1,Math.abs(tong))) throw loi(TIME);
  return am ? -tong : tong;
}
function daoHam(f,x){   // Ridders
  let h = Math.max(0.05,Math.abs(x)*0.02), tot = Infinity, kq = NaN; const A = [];
  const D = h => (f(x+h)-f(x-h))/(2*h);
  for(let i=0;i<14;i++,h/=1.6){
    let r; try{ r = [D(h)]; }catch(e){ if(e.may!==MATH) throw e; A.length = 0; tot = Infinity; continue; }
    const tr = A[A.length-1]; let m = 1.6**2;
    if(tr) for(let j=1;j<=tr.length;j++){ r[j] = (r[j-1]*m-tr[j-1])/(m-1); m *= 1.6**2; const s = Math.max(Math.abs(r[j]-r[j-1]),Math.abs(r[j]-tr[j-1])); if(s<=tot){ tot = s; kq = r[j]; } }
    A.push(r);
  }
  if(!Number.isFinite(kq) || tot>1e-5*Math.max(1,Math.abs(kq))) throw loi(MATH);
  return {x:kq, sai:tot};
}
/* SOLVE: tìm nghiệm gần x0 nhất có thể: Newton trước, không được thì dò đổi dấu quanh x0 */
function timNghiem(f,x0){
  const F = x => { try{ return f(x); }catch(e){ if(e.may===SYN || e.may===ARG) throw e; return NaN; } };
  const tot = x => { const v = F(x), t = Math.abs(F(x*(1+1e-9)+1e-9))+Math.abs(F(x*(1-1e-9)-1e-9)); return Math.abs(v)<=1e-9 || Math.abs(v)<=t; };
  const newton = x => { for(let i=0;i<80;i++){ const v = F(x); if(v===0) return x; if(!Number.isFinite(v)) return null; const h = 1e-6*Math.max(1,Math.abs(x)), d = (F(x+h)-F(x-h))/(2*h); if(!Number.isFinite(d) || d===0) return null; const n = x-v/d; if(Math.abs(n-x)<=1e-15*Math.max(1,Math.abs(n))) return n; x = n; if(Math.abs(x)>1e30) return null; } return Math.abs(F(x))<1e-11 ? x : null; };
  const chiaDoi = (a,b) => { let u = F(a); if(u===0) return a; for(let i=0;i<200;i++){ const c = (a+b)/2, v = F(c); if(v===0 || c===a || c===b) return c; if(!Number.isFinite(v)) return null; if(u*v<0) b = c; else { a = c; u = v; } } return (a+b)/2; };
  const don = r => { for(const k of [1e6,1e9]){ const g = Math.round(r*k)/k; if(Math.abs(F(g))<=Math.abs(F(r))) return g; } return r; };
  let r = newton(x0); if(r!==null && Math.abs(r)<1e12 && Number.isFinite(F(r)) && tot(r)) return don(r);
  for(const b of [0.1,0.5,3]) for(let i=0;i<400;i++) for(const s of [1,-1]){
    const p = x0+s*i*b, q = x0+s*(i+1)*b, u = F(p), v = F(q);
    if(u===0) return p; if(u*v<0){ const c = chiaDoi(Math.min(p,q),Math.max(p,q)); if(c!==null && Math.abs(F(c))<1e-6*(1+Math.min(Math.abs(u),Math.abs(v)))) return don(c); }
  }
  for(const s of [1,-1,0.5,2,-2,5,-5,10,-10,50,-50]){ r = newton(x0+s); if(r!==null && Math.abs(r)<1e12 && Math.abs(F(r))<1e-9) return don(r); }
  throw loi("Can't Solve");
}

/* ---------- Đa thức ---------- */
/* Hệ số từ bậc cao xuống. Trả về nghiệm [{v, b: số lần lặp}] kể cả nghiệm phức, dạng đúng khi được. */
const bo0 = p => { p = [...p]; while(p.length>1 && p[0].x===0) p.shift(); return p; };
const dh = p => p.slice(0,-1).map((c,i)=>mul(c,R(p.length-1-i)));
const chiaDT = (a,b) => { a = [...a]; const q = []; while(a.length>=b.length){ const t = div(a[0],b[0]); q.push(t); for(let i=0;i<b.length;i++) a[i] = sub(a[i],mul(t,b[i])); a.shift(); } return [q, bo0(a.length?a:[O])]; };
const tinhDT = (p,x) => p.reduce((s,c)=>add(mul(s,x),c),O);
function bac2(a,b,c){
  const cu = phucOn; phucOn = true;
  try{ const D = sub(sq(b),mul(R(4),mul(a,c))), m = mul(R(2),a);
    if(D.x===0) return [{v:div(neg(b),m), b:2}];
    const s = sqrt(D), g = D.x>0 && !s.e && !a.e;
    let u = div(add(neg(b),s),m), v = div(sub(neg(b),s),m);
    if(D.x>0 && !s.e){ const q = b.x<0 ? add(neg(b),s) : sub(neg(b),s); u = div(q,m); v = div(mul(R(2),c),q); if(b.x>=0) [u,v] = [v,u]; }
    return [{v:u,b:1},{v,b:1}];
  } finally { phucOn = cu; }
}
function nghiemSo(p){   // Durand–Kerner rồi Newton
  const c = p.map(v=>v.x/p[0].x), n = c.length-1, bk = 1+Math.max(...c.slice(1).map(Math.abs));
  const M = (a,b) => [a[0]*b[0]-a[1]*b[1], a[0]*b[1]+a[1]*b[0]], D = (a,b) => { const m = b[0]**2+b[1]**2; return [(a[0]*b[0]+a[1]*b[1])/m,(a[1]*b[0]-a[0]*b[1])/m]; };
  const P = z => c.reduce((s,k)=>{ const t = M(s,z); return [t[0]+k,t[1]]; },[0,0]);
  let z = Array.from({length:n},(_,i)=>[bk*0.7*Math.cos(2*Math.PI*i/n+0.4),bk*0.7*Math.sin(2*Math.PI*i/n+0.4)]);
  for(let k=0;k<800;k++){ let d = 0; for(let i=0;i<n;i++){ let m = [1,0]; for(let j=0;j<n;j++) if(j!==i) m = M(m,[z[i][0]-z[j][0],z[i][1]-z[j][1]]); const t = D(P(z[i]),m); if(!Number.isFinite(t[0])) continue; z[i] = [z[i][0]-t[0],z[i][1]-t[1]]; d = Math.max(d,Math.hypot(...t)); } if(d<1e-15*bk) break; }
  return z.map(([a,b])=>{
    if(Math.abs(b)<1e-9*Math.max(1,Math.abs(a))){ for(let i=0;i<5;i++){ let v = 0, w = 0; for(const k of c){ w = w*a+v; v = v*a+k; } if(!w || !Number.isFinite(v/w)) break; a -= v/w; } b = 0; }
    if(Math.abs(a)<1e-13*bk) a = 0;
    return {x:a, e:null, y:b, f:null};
  });
}
function giaiDonGian(p){   // nghiệm đơn
  const n = p.length-1; if(n===0) return [];
  if(n===1) return [{v:div(neg(p[1]),p[0]),b:1}];
  if(n===2) return bac2(...p);
  if(p.every(c=>laHuu(c.e))){
    for(const z of nghiemSo(p)) if(z.y===0){ const q = lienPhan(z.x,1e6,1e-11); if(q){ const v = Q(...q); if(tinhDT(p,v).x===0) return [{v,b:1}, ...giaiDonGian(chiaDT(p,[R(1),neg(v)])[0])]; } }
    if(n===4){
      // tách thành tích hai tam thức hệ số đẹp: ghép từng cặp nghiệm
      const z = nghiemSo(p);
      for(const [i,j] of [[0,1],[0,2],[0,3]]){ const S = add(z[i],z[j]), T = mul(z[i],z[j]); if(Math.abs(S.y)>1e-9 || Math.abs(T.y)>1e-9) continue;
        const s = lienPhan(S.x,1000,1e-9), t = lienPhan(T.x,1000,1e-9); if(!s || !t) continue;
        const tt = [R(1),neg(Q(...s)),Q(...t)], [q,r] = chiaDT(p,tt); if(r.every(c=>c.x===0)) return [...bac2(...tt),...bac2(...q)]; }
      if(p[1].x===0 && p[3].x===0) return bac2(p[0],p[2],p[4]).flatMap(({v})=>{ const cu = phucOn; phucOn = true; try{ const c = sqrt(v); return [{v:c,b:1},{v:neg(c),b:1}]; } finally { phucOn = cu; } });
    }
  }
  return nghiemSo(p).map(v=>({v,b:1}));
}
function daThuc(p){
  p = bo0(p); if(p.length<2) throw loi(MATH);
  let kq = [];
  if(p.length>3 && p.every(c=>laHuu(c.e))){   // tách nghiệm bội trước
    const uc = (a,b) => { while(b.length>1 || b[0].x!==0) [a,b] = [b, chiaDT(a,b)[1]]; return a.map(c=>div(c,a[0])); };
    let g = uc(p,dh(p)), w = chiaDT(p,g)[0], i = 1;
    while(w.length>1){ const y = uc(w,g), z = chiaDT(w,y)[0]; if(z.length>1) kq.push(...giaiDonGian(z).map(r=>({v:r.v,b:i}))); w = y; g = chiaDT(g,y)[0]; i++; }
  } else kq = giaiDonGian(p);
  const n = p.length-1, trungPhuong = n===4 && p[1].x===0 && p[3].x===0;
  return kq.sort((a,b)=>(a.v.y!==0)-(b.v.y!==0) || (n>2 ? a.b-b.b : 0) || (trungPhuong ? Math.abs(b.v.x)-Math.abs(a.v.x) || b.v.x-a.v.x : n===4 ? a.v.x-b.v.x : b.v.x-a.v.x) || b.v.y-a.v.y);
}
/* Bất phương trình đa thức: dau là '>','<','≥','≤'. Trả về các khoảng [{a,b,ka,kb}], a hoặc b null là vô cực; điểm lẻ có a===b */
function batPT(p,dau){
  p = bo0(p); const lon = dau==='>'||dau==='≥', bang = dau==='≥'||dau==='≤', dung = x => { const v = tinhDT(p,x).x; return lon ? v>0 : v<0; };
  if(p.length<2){ return (p[0].x===0 ? bang : dung(O)) ? [{a:null,b:null}] : []; }
  const n = daThuc(p).filter(r=>r.v.y===0).map(r=>r.v).sort((a,b)=>a.x-b.x), kq = [];
  const moc = [null,...n,null];
  for(let i=0;i+1<moc.length;i++){
    const a = moc[i], b = moc[i+1], g = !a && !b ? 0 : !a ? b.x-1 : !b ? a.x+1 : (a.x+b.x)/2, ok = dung(so(g)), cuoi = kq[kq.length-1];
    if(ok){ if(cuoi && bang && cuoi.b===a) cuoi.b = b; else kq.push({a,b,k:bang}); }
    if(bang && b && !ok) kq.push({a:b,b,k:true});
  }
  return kq.filter((d,i)=>!(d.a && d.a===d.b && kq.some((x,j)=>j!==i && (x.a===d.a || x.b===d.a))));
}
/* Hệ bậc nhất: m là các dòng [hệ số…, vế phải] */
function he(m){
  const n = m.length, k = khu(m,n);
  if(k.tru.length===n) return {loai:1, x:k.m.map(r=>r[n])};
  return {loai: k.m.slice(k.tru.length).some(r=>Math.abs(r[n].x)>1e-12) ? 0 : 2};
}

/* ---------- Thống kê, phân phối ---------- */
function thongKe(ds){   // [{x,n}]
  ds = ds.filter(d=>d.n.x>0).sort((a,b)=>a.x.x-b.x.x);
  if(ds.some(d=>!Number.isInteger(d.n.x))) throw loi(ARG);
  const tong = h => ds.reduce((s,d)=>add(s,mul(d.n,h(d))),O), n = tong(()=>R(1)); if(!ds.length) throw loi(MATH);
  const sx = tong(d=>d.x), sx2 = tong(d=>sq(d.x)), tb = div(sx,n), ps = sub(div(sx2,n),sq(tb)), ps0 = ps.x<0 ? O : ps;
  const o = k => { for(const d of ds){ if(k<=d.n.x) return d.x; k -= d.n.x; } }, giua = (a,b) => { const m = b-a+1, k = a+Math.floor(m/2); return m%2 ? o(k) : div(add(o(k-1),o(k)),R(2)); };
  const N = n.x, nua = Math.floor(N/2), kq = {n, sx, sx2, tb, ps:ps0, dl:sqrt(ps0), min:o(1), med:giua(1,N), max:o(N)};
  kq.q1 = N>1 ? giua(1,nua) : o(1); kq.q3 = N>1 ? giua(N-nua+1,N) : o(1);
  if(N>1){ kq.ps1 = div(mul(ps0,n),sub(n,R(1))); kq.dl1 = sqrt(kq.ps1); }
  return kq;
}
function hoiQuy(ds){   // [{x,y,n}]: các tổng và số đặc trưng của hai biến
  ds = ds.filter(d=>d.n.x>0); if(!ds.length) throw loi(MATH);
  const T = h => ds.reduce((s,d)=>add(s,mul(d.n,h(d))),O), n = T(()=>R(1)), sx = T(d=>d.x), sy = T(d=>d.y), sxy = T(d=>mul(d.x,d.y)), sx2 = T(d=>sq(d.x)), sy2 = T(d=>sq(d.y)), sx3 = T(d=>mul(sq(d.x),d.x)), sx2y = T(d=>mul(sq(d.x),d.y)), sx4 = T(d=>sq(sq(d.x)));
  const mot = (s,s2) => { const tb = div(s,n), p = sub(div(s2,n),sq(tb)), ps = p.x<0 ? O : p, ps1 = n.x>1 ? div(mul(ps,n),sub(n,R(1))) : null; return {tb, ps, dl:sqrt(ps), ps1, dl1:ps1 && sqrt(ps1)}; };
  const X = ds.map(d=>d.x).sort((a,b)=>a.x-b.x), Y = ds.map(d=>d.y).sort((a,b)=>a.x-b.x);
  return {n, sx, sy, sxy, sx2, sy2, sx3, sx2y, sx4, X:mot(sx,sx2), Y:mot(sy,sy2), minx:X[0], maxx:X[X.length-1], miny:Y[0], maxy:Y[Y.length-1]};
}
function hoiQuy7(ds, loai){   // 7 kiểu hồi quy: a+bx, a+bx+cx², a+b·ln x, a·e^(bx), a·b^x, a·x^b, a+b/x
  const L_ = v => { if(v.x<=0) throw loi(MATH); return ln(v); }, fx = {3:L_,6:L_,7:v=>div(R(1),v)}[loai]||(v=>v), fy = [4,5,6].includes(loai) ? L_ : v=>v;
  if(loai===2){ const T = h => ds.reduce((s,d)=>add(s,mul(d.n,h(d))),O), P = k => T(d=>k ? mu(d.x,R(k)) : R(1)), Q_ = k => T(d=>k ? mul(mu(d.x,R(k)),d.y) : d.y), k = he([0,1,2].map(i=>[P(i),P(i+1),P(i+2),Q_(i)])); if(k.loai!==1) throw loi(MATH); const [a,b,c] = k.x;
    return {a, b, c, y:x=>add(a,mul(x,add(b,mul(c,x)))), xs:y=>bac2(c,b,sub(a,y)).map(r=>r.v)}; }
  const k = hoiQuy(ds.map(d=>({x:fx(d.x), y:fy(d.y), n:d.n}))), xx = sub(mul(k.n,k.sx2),sq(k.sx)), yy = sub(mul(k.n,k.sy2),sq(k.sy)), xy = sub(mul(k.n,k.sxy),mul(k.sx,k.sy)); if(xx.x===0) throw loi(MATH);
  const B = div(xy,xx), A = div(sub(k.sy,mul(B,k.sx)),k.n), a = [4,5,6].includes(loai) ? so(Math.exp(A.x)) : A, b = loai===5 ? so(Math.exp(B.x)) : B, r = yy.x===0 ? O : div(xy,sqrt(mul(xx,yy)));
  const nY = v => [4,5,6].includes(loai) ? so(Math.exp(v.x)) : v, nX = v => [3,6].includes(loai) ? so(Math.exp(v.x)) : loai===7 ? div(R(1),v) : v;
  return {a, b, r, y:x=>nY(add(A,mul(B,fx(x)))), xs:y=>[nX(div(sub(fy(y),A),B))]};
}
function ghepNhom(ds){   // [{u,v,n}]: các nhóm [u;v) tần số n; tứ phân vị và mốt theo SGK
  ds = ds.filter(d=>d.n.x>0 || true); const n = ds.reduce((s,d)=>add(s,d.n),O); if(n.x<=0) throw loi(MATH); const giua = d => div(add(d.u,d.v),R(2));
  const T = h => ds.reduce((s,d)=>add(s,mul(d.n,h(giua(d)))),O), sx = T(x=>x), sx2 = T(sq), tb = div(sx,n), p = sub(div(sx2,n),sq(tb)), ps = p.x<0 ? O : p, kq = {n, sx, sx2, tb, ps, dl:sqrt(ps)};
  const q = k => { const m = div(mul(n,R(k)),R(4)); let c = O; for(const d of ds){ const t = add(c,d.n); if(t.x>=m.x && d.n.x>0) return add(d.u,mul(div(sub(m,c),d.n),sub(d.v,d.u))); c = t; } }; kq.q1 = q(1); kq.med = q(2); kq.q3 = q(3);
  let j = 0; ds.forEach((d,i)=>{ if(d.n.x>ds[j].n.x) j = i; }); const m = ds[j].n, a = sub(m,j ? ds[j-1].n : O), b = sub(m,j+1<ds.length ? ds[j+1].n : O), t = add(a,b); kq.mode = t.x===0 ? giua(ds[j]) : add(ds[j].u,mul(div(a,t),sub(ds[j].v,ds[j].u)));
  if(n.x>1){ kq.ps1 = div(mul(ps,n),sub(n,R(1))); kq.dl1 = sqrt(kq.ps1); } return kq;
}
function phiChuan(z){   // hàm phân phối chuẩn tắc, sai số cỡ 1e-15
  const a = Math.abs(z); if(a>38) return z>0 ? 1 : 0;
  if(a<5){ let t = a, s = a; for(let k=1;k<200;k++){ t *= a*a/(2*k+1); s += t; if(t<1e-17*s) break; } const v = s*Math.exp(-a*a/2)/Math.sqrt(2*Math.PI); return z>=0 ? 0.5+v : 0.5-v; }
  let f = 0; for(let k=120;k>0;k--) f = k/(a+f); const v = Math.exp(-a*a/2)/Math.sqrt(2*Math.PI)/(a+f); return z>0 ? 1-v : v;
}
function chuanNguoc(p){ if(!(p>0 && p<1)) throw loi(ARG); let a = -40, b = 40; for(let i=0;i<200;i++){ const c = (a+b)/2; if(phiChuan(c)<p) a = c; else b = c; } return (a+b)/2; }
function nhiThuc(k,n,p){ const N = nguyen(n), K = nguyen(k); if(N<0 || thuc(p).x<0 || p.x>1) throw loi(ARG); if(K<0 || K>N) return O;
  const q = sub(R(1),p), m = (a,i) => i ? mu(a,R(i)) : R(1); return mul(chinhHop(n,k,true),mul(m(p,K),m(q,N-K))); }
function poisson(k,l){ const K = nguyen(k); if(K<0) return O; if(thuc(l).x<=0) throw loi(ARG); let t = -l.x; for(let i=1;i<=K;i++) t += Math.log(l.x/i); return so(Math.exp(t)); }

/* ---------- Đọc biểu thức ----------
   Biểu thức là mảng: chuỗi (một phím) hoặc khuôn {t, a:[mảng…]} như phân số, căn, tích phân. */
const lam5 = x => so(Number(x.toFixed(5)));
const HAM = {
  'sin(':[1,(a,m)=>sin(a,m.don)], 'cos(':[1,(a,m)=>cos(a,m.don)], 'tan(':[1,(a,m)=>tan(a,m.don)],
  'asin(':[1,(a,m)=>asin(a,m.don)], 'acos(':[1,(a,m)=>acos(a,m.don)], 'atan(':[1,(a,m)=>atan(a,m.don)],
  'sinh(':[1,a=>so(Math.sinh(thuc(a).x))], 'cosh(':[1,a=>so(Math.cosh(thuc(a).x))], 'tanh(':[1,a=>so(Math.tanh(thuc(a).x))],
  'asinh(':[1,a=>so(Math.asinh(thuc(a).x))], 'acosh(':[1,a=>so(Math.acosh(thuc(a).x))], 'atanh(':[1,a=>so(Math.atanh(thuc(a).x))],
  'ln(':[1,ln], 'log(':[[1,2],(a,b)=>b ? logb(a,b) : log10(a)],
  'Int(':[1,cat], 'Intg(':[1,a=>sanN(thuc(a))], 'Rnd(':[1,(a,m)=>R(Number(m.tron(thuc(a).x)))],
  'GCD(':[[2,3],(...a)=>ucln(...a)], 'LCM(':[[2,3],(...a)=>bcnn(...a)], 'Mod(':[2,(a,b)=>{ thuc(a); if(thuc(b).x===0) throw loi(MATH); return sub(a,mul(b,sanN(div(a,b)))); }],
  'RanInt(':[2,(a,b)=>{ const p = nguyen(a), q = nguyen(b); if(p>q) throw loi(ARG); return R(p+Math.floor(Math.random()*(q-p+1))); }],
  'Pol(':[2,(a,b,m)=>{ const z = phuc(thuc(a),thuc(b)); if(a.x===0 && b.x===0) throw loi(MATH); return {...mag(z), cap:['r',mag(z),'θ',arg(z,m.don)]}; }],
  'Rec(':[2,(a,b,m)=>{ const x = mul(a,cos(b,m.don)), y = mul(a,sin(b,m.don)); return {...x, cap:['x',x,'y',y]}; }],
  '√(':[1,a=>sqrt(a)], '³√(':[1,a=>canBac(R(3),a)], 'Abs(':[1,a=>mag(a)],
  'P(':[1,a=>lam5(phiChuan(thuc(a).x))], 'Q(':[1,a=>lam5(Math.abs(phiChuan(thuc(a).x)-0.5))], 'R(':[1,a=>lam5(1-phiChuan(thuc(a).x))],
  'RanABC(':[1,a=>{ const n = nguyen(a); if(n<2 || n>6) throw loi(ARG); const k = Math.floor(Math.random()*n); return {...R(k+1), chu:'ABCDEF'[k]}; }],
  'Arg(':[1,(a,m)=>arg(a,m.don)], 'Conjg(':[1,conj], 'ReP(':[1,Re], 'ImP(':[1,Im],
  'Det(':[1,det], 'Trn(':[1,chuyenVi], 'Identity(':[1,a=>{ const n = nguyen(a); if(n<1 || n>4) throw loi(ARG); return donVi(n); }], 'Angle(':[2,(a,b,m)=>gocVT(a,b,m.don)], 'UnitV(':[1,donViVT]
};
// 'log(' có 2 đối số thì đọc như máy cầm tay: log(cơ số; số)
const BIEN = ['A','B','C','D','E','F','M','x','y','z'];
const TEN = {...Object.fromEntries(BIEN.map(k=>[k,m=>m.bien[k]||O])), Ans:m=>m.ans, PreAns:m=>m.preans, 'π':()=>PI, 'e':()=>E, 'i':()=>{ if(!phucOn) throw loi(SYN); return I; }, 'Ran#':()=>Q(Math.floor(Math.random()*1000),1000),
  ...Object.fromEntries(['A','B','C','D','Ans'].flatMap(k=>[['Point'+k,m=>m.mt['Point'+k]||(()=>{ throw loi(DIM); })()],['Mat'+k,m=>m.mt['Mat'+k]||(()=>{ throw loi(DIM); })()],['Vct'+k,m=>m.mt['Vct'+k]||(()=>{ throw loi(DIM); })()]]))};
const CHUSO = /^[0-9.]$/, GOP = {'∫(':'int','d/dx(':'diff','Σ(':'sum','Π(':'prod'};   // GOP: viết trên một dòng, đối số đầu là biểu thức theo x
const he10 = s => { const m = /^(-?)(\d+)(?:\.(\d+))?(?:E(-?\d+))?$/.exec(s), b = m[3]||'', k = Number(m[4]||0)-b.length, t = BigInt(m[1]+m[2]+b); return Math.abs(k)>25 ? so(Number(s)) : k>=0 ? lon(t*10n**BigInt(k)) : tuE([ht(t,10n**BigInt(-k))]); };
function doc(row){
  let i = 0; const cur = () => row[i], la = t => row[i]===t;
  const khung = r => { if(!r.length) throw loi(SYN); const p = doc(r); if(p.bang) throw loi(SYN); return p.f; };
  const batDau = t => t!==undefined && (typeof t==='object' ? t.t!=='pow' : CHUSO.test(t) || t in HAM || t in GOP || t==='⑩' || t in TEN || t==='(' || t.startsWith('hs:') || t.startsWith('tk:'));
  function tong(){ let a = tich(); while(la('+')||la('−')){ const t = row[i++], p = a, q = tich(); a = t==='+' ? m=>add(p(m),q(m)) : m=>sub(p(m),q(m)); } return a; }
  function tich(){ let a = lien(); while(la('×')||la('÷')||la('÷R')||la('·')){ const t = row[i++], p = a, q = lien();
      a = t==='×' ? m=>mul(p(m),q(m)) : t==='÷' ? m=>div(p(m),q(m)) : t==='·' ? m=>dot(p(m),q(m)) : m=>{ const u = p(m), v = q(m); if(nguyen(v)<=0 || nguyen(u)<0) throw loi(MATH); const k = Math.floor(u.x/v.x); return {...R(k), cap:['',R(k),'R',R(u.x-k*v.x)]}; }; } return a; }
  function lien(){ let a = to(); while(batDau(cur())){ const p = a, q = to(); a = m=>mul(p(m),q(m)); } return a; }
  function to(){ let a = phanSo(); while(la('nPr')||la('nCr')||la('∠')){ const t = row[i++], p = a, q = phanSo(); a = t==='∠' ? m=>{ if(!phucOn) throw loi(SYN); const r = p(m), g = q(m); return phuc(mul(r,cos(g,m.don)),mul(r,sin(g,m.don))); } : m=>chinhHop(p(m),q(m),t==='nCr'); } return a; }
  function phanSo(){ const d = [dau()]; while(la('⌟')){ i++; d.push(dau()); } if(d.length>3) throw loi(SYN); return d.length===1 ? d[0] : d.length===2 ? m=>div(d[0](m),d[1](m)) : m=>{ const n = d[0](m), p = div(d[1](m),d[2](m)); return n.x<0 ? sub(n,p) : add(n,p); }; }
  function dau(){ if(la('neg')||la('−')){ i++; const p = dau(); return m=>neg(p(m)); } if(la('+')){ i++; return dau(); } return hau(); }
  function hau(){
    let a = goc();
    for(;;){ const t = cur(), p = a;
      if(t && t.t==='pow'){ i++; const q = khung(t.a[0]); a = m=>mu(p(m),q(m)); }
      else if(t==='²'||t==='³'||t==='⁻¹'){ i++; const q = R(t==='²'?2:t==='³'?3:-1); a = m=>mu(p(m),q); }
      else if(t==='^('||t==='ˣ√('){ i++; const q = tong(); if(la(')')) i++; else if(cur()!==undefined) throw loi(SYN); a = t==='^(' ? m=>mu(p(m),q(m)) : m=>canBac(p(m),q(m)); }
      else if(typeof t==='string' && t.startsWith('tf:')){ i++; a = m=>m.tk(t.slice(3),p(m)); }
      else if(typeof t==='string' && t.startsWith('kt:')){ i++; const k = he10(t.split(':')[2]); a = m=>mul(p(m),k); }
      else if(typeof t==='string' && t.startsWith('dv:')){ i++; const [,,n,d,c] = t.split(':'); a = m=>add(div(mul(p(m),he10(n)),he10(d)), c ? div(he10(c.split('/')[0]),he10(c.split('/')[1]||'1')) : O); }
      else if(t==='!'){ i++; a = m=>giaiThua(p(m)); }
      else if(t==='%'){ i++; a = m=>div(p(m),R(100)); }
      else if(t==='ᵒ'||t==='ʳ'||t==='ᵍ'){ i++; a = m=>{ const tu = t==='ᵒ'?'D':t==='ʳ'?'R':'G', v = p(m); if(tu===m.don) return v; const vong = {D:R(180),R:PI,G:R(200)}; return div(mul(v,vong[m.don]),vong[tu]); }; }
      else if(t==='°'){ i++; let k = 60, ds = [p]; while(k<=3600 && cur()!==undefined && typeof cur()==='string' && CHUSO.test(cur())){ ds.push(goc()); if(!la('°')) throw loi(SYN); i++; k *= 60; } a = m=>ds.map(f=>f(m)).reduce((s,v,j)=>add(s,div(v,R(60**j))),O); }
      else return a; }
  }
  const khuonTinh = (ten,b) => {
      switch(ten){
        case 'frac': return m=>div(b[0](m),b[1](m));
        case 'mix': return m=>{ const n = b[0](m), p = div(b[1](m),b[2](m)); return n.x<0 ? sub(n,p) : add(n,p); };
        case 'sqrt': return m=>sqrt(b[0](m));
        case 'root': return m=>canBac(b[0](m),b[1](m));
        case 'logb': return m=>logb(b[0](m),b[1](m));
        case 'abs': return m=>mag(b[0](m));
        case 'int': return m=>{ if(m.sau) throw loi(SYN); const u = thuc(b[1](m)), v = thuc(b[2](m)), f = x=>thuc(b[0]({...m, sau:1, bien:{...m.bien, x:so(x)}})).x; return doan(so(tichPhan(f,u.x,v.x))); };
        case 'diff': return m=>{ if(m.sau) throw loi(SYN); const u = thuc(b[1](m)), f = x=>thuc(b[0]({...m, sau:1, bien:{...m.bien, x:so(x)}})).x; f(u.x); const k = daoHam(f,u.x); return doan(so(Math.abs(k.x)<Math.max(1e-12,k.sai) ? 0 : k.x), Math.max(1e-12,Math.min(k.sai*4,1e-9)), 100); };
        case 'sum': case 'prod': return m=>{ if(m.sau) throw loi(SYN); const u = nguyen(b[1](m)), v = nguyen(b[2](m)); if(u>v) throw loi(ARG); if(v-u>1e5) throw loi(TIME); let k = R(ten==='sum'?0:1); for(let j=u;j<=v;j++){ const w = b[0]({...m, sau:1, bien:{...m.bien, x:R(j)}}); k = ten==='sum' ? add(k,w) : mul(k,w); } return k; };
      } throw loi(SYN); };
  function goc(){
    const t = cur(); if(t===undefined) throw loi(SYN);
    if(typeof t==='object'){ i++; return khuonTinh(t.t,t.a.map(khung)); }
    if(t in GOP){ i++; const b = [tong()]; while(la(',')){ i++; b.push(tong()); } if(la(')')) i++; else if(cur()!==undefined) throw loi(SYN); if(b.length!==(t==='d/dx(' ? 2 : 3)) throw loi(SYN); return khuonTinh(GOP[t],b); }
    if(t==='⑩'){ i++; return ()=>R(10); }
    if(CHUSO.test(t)){
      let s = ''; while(typeof cur()==='string' && CHUSO.test(cur())) s += row[i++];
      if(!/^(\d+\.?\d*|\.\d+)$/.test(s)) throw loi(SYN);
      const [a,b=''] = s.split('.'); let v = lon(BigInt((a||'0')+b)); if(b) v = b.length<30 ? div(v,tuE([ht(10n**BigInt(b.length))])) : so(Number(s));
      if(la('e10')){ i++; let am = false; if(la('neg')||la('−')){ am = true; i++; } else if(la('+')) i++; let k = ''; while(typeof cur()==='string' && /^\d$/.test(cur())) k += row[i++]; if(!k) throw loi(SYN); const n = Number(k); if(n>99) return ()=>{ throw loi(MATH); }; const m10 = n<30 ? tuE([ht(10n**BigInt(n))]) : so(10**n); v = am ? div(v,m10) : mul(v,m10); }
      return ()=>v; }
    if(t in HAM){ i++; const [so_,h] = HAM[t], ds = [tong()]; while(la(',')){ i++; ds.push(tong()); } if(la(')')) i++; else if(cur()!==undefined) throw loi(SYN);
      if(!(Array.isArray(so_) ? so_ : [so_]).includes(ds.length)) throw loi(SYN); return m=>h(...ds.map(f=>f(m)),...(Array.isArray(so_)?[]:[m])); }
    if(t==='('){ i++; const a = tong(); if(la(')')) i++; else if(cur()!==undefined) throw loi(SYN); return a; }
    if(t in TEN){ i++; return TEN[t]; }
    if(t.startsWith('tk:')){ i++; return m=>m.tk(t.slice(3)); }
    if(t.startsWith('hs:')){ i++; const v = he10(t.split(':')[2]); return ()=>v; }
    throw loi(SYN);
  }
  const a = tong(); let bang = null;
  if(la('=')){ i++; bang = tong(); }
  if(i<row.length) throw loi(SYN);
  return bang ? {f:a, bang} : {f:a};
}
function tach(row){ const kq = [[]]; for(const t of row) if(t===':') kq.push([]); else kq[kq.length-1].push(t); return kq; }
function bienTrong(row, ds=new Set(), trong){   // các biến chữ có trong biểu thức; x bên trong ∫, Σ, d/dx không tính
  for(const t of row) if(typeof t==='object') t.a.forEach((r,k)=>bienTrong(r, ds, trong || (k===0 && ['int','sum','prod','diff'].includes(t.t)))); else if(t in GOP) trong = true; else if(BIEN.includes(t) && !(t==='x' && trong)) ds.add(t);
  return ds;
}
const chay = (f, may) => { const cu = phucOn; phucOn = !!may.phuc; try{ return f(); }catch(e){ if(e instanceof RangeError) throw loi('Stack ERROR'); throw e; } finally { phucOn = cu; } };
const tinh = (row, may) => chay(()=>{ const p = doc(row); if(p.bang) throw loi(SYN); const v = p.f(may); if(!v.M && !Number.isFinite(v.x)) throw loi(MATH); return v; }, may);
function dungSai(row, may){ return chay(()=>{ const p = doc(row); if(!p.bang) throw loi(SYN); return Math.abs(sub(p.f(may),p.bang(may)).x)<1e-11*Math.max(1,Math.abs(p.f(may).x)); }, may); }
function giai(row, may, x0, an='x'){
  return chay(()=>{ const p = doc(row), f = x => { const m = {...may, bien:{...may.bien, [an]:so(x)}}, a = thuc(p.f(m)).x; return p.bang ? a-thuc(p.bang(m)).x : a; };
    const x = timNghiem(f,x0); let v = doan(so(x),1e-13); let du = 0; try{ du = f(v.x); }catch(e){} if(Math.abs(du)<1e-12) du = 0; return {v, du}; }, may);
}

/* ---------- Hệ đếm ---------- */
function heDem(row, co){
  let i = 0; const dau = row.join('').replace(/neg/g,'−'); const s = dau.replace(/[()]/g,' $& ').replace(/(xnor|xor|and|or|Not|Neg|\+|−|×|÷)/g,' $1 ').trim().split(/\s+/);
  const M = 2n**32n, gon = v => { v = ((v%M)+M)%M; return v>=M/2n ? v-M : v; };
  const goc = () => { const t = s[i++]; if(t==='−' || t==='Neg') return -goc(); if(t==='Not') return ~goc(); const cs = /^([dhbo])(.+)$/.exec(t||''); if(cs){ const c = {d:10,h:16,b:2,o:8}[cs[1]]; return heDem([cs[2]],c); } if(t==='('){ const v = or(); if(s[i]===')') i++; return v; } if(!t || !(co===16?/^[0-9A-F]+$/:co===10?/^\d+$/:co===8?/^[0-7]+$/:/^[01]+$/).test(t)) throw loi(SYN); const v = BigInt((co===16?'0x':co===8?'0o':co===2?'0b':'')+t); if(v>=M || (co===10 && v>M/2n)) throw loi(MATH); return gon(v); };
  const nh = () => { let a = goc(); while(s[i]==='×'||s[i]==='÷'){ const t = s[i++], b = goc(); if(t==='÷' && b===0n) throw loi(MATH); a = t==='×' ? a*b : a/b; } return a; };
  const cg = () => { let a = nh(); while(s[i]==='+'||s[i]==='−') a = s[i++]==='+' ? a+nh() : a-nh(); return a; };
  const an = () => { let a = cg(); while(s[i]==='and'){ i++; a &= cg(); } return a; };
  const or = () => { let a = an(); while(s[i]==='or'||s[i]==='xor'||s[i]==='xnor'){ const t = s[i++], b = an(); a = t==='or' ? a|b : t==='xor' ? a^b : ~(a^b); } return a; };
  if(!row.length) throw loi(SYN); const v = or(); if(i<s.length) throw loi(SYN); if(v>=M/2n || v<-M/2n) throw loi(MATH); return v;
}
const vietHe = (v,co) => { if(co===10) return String(v).replace('-','−'); const t = (v<0n ? v+2n**32n : v).toString(co).toUpperCase().padStart(co===2?32:co===8?11:8,'0'); return co===2 ? `<span class="nhi">${t.replace(/(.{4})(?=.)/g,'$1 ').replace(/^(.{19}) /,'$1<br>')}</span>` : t; };

/* ---------- Viết kết quả ---------- */
const PHAY = {v:'.'};   // dấu thập phân
const muCao = n => `<span class="mm">×10<sup>${String(n).replace('-','−')}</sup></span>`;
function thapPhan(x, may){   // may.so: ['Norm',1|2] | ['Fix',n] | ['Sci',n]
  const [k,n] = may.so, a = Math.abs(x), v = s => s.replace('-','−').replace('.',PHAY.v);
  if(x===0) return k==='Fix' ? v((0).toFixed(n)) : '0';
  const khoa = d => { const [m,e] = x.toExponential(d).split('e'); return v(k==='Sci' ? m : m.replace(/\.?0+$/,''))+muCao(Number(e)); };
  if(k==='Sci') return khoa(n-1);
  if(k==='Fix' && a<1e10) return v(x.toFixed(n));
  const p = Number(x.toPrecision(10)), b = Math.abs(p);
  if(b>=1e10 || b<(n===1?1e-2:1e-9)) return khoa(9);
  const nguyen = Math.floor(b).toString().length, chu = b<1 ? Math.min(20,9-Math.floor(Math.log10(b))) : 10-nguyen;
  return v(p.toFixed(Math.max(0,Math.min(20,b<1&&n===2 ? Math.min(chu,12) : chu))).replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,''));
}
const DONG = {v:false};   // true: viết kết quả trên một dòng, kiểu 1⌟3
const ps = (a,b) => DONG.v ? `${a}⌟${b}` : `<span class="ps"><span>${a}</span><span>${b}</span></span>`;
const canHT = s => `<span class="cn"><span class="cs">√</span><span class="ct">${s}</span></span>`;
const vietPi = k => k===0 ? '' : 'π'+(k>1 ? `<sup>${k}</sup>` : '');
function dungHTML(e, hon){   // dạng đúng → chữ, null nếu quá dài thì hiện thập phân
  if(!e) return null; if(!e.length) return '0';
  const d = e.reduce((m,t)=>m/gcd(m,t.d)*t.d,1n), ds = e.map(t=>({n:t.n*(d/t.d), r:t.r, k:t.k})), coCan = e.some(t=>t.r>1);
  // giới hạn theo máy thật: tối đa 2 hạng tử, có căn thì các hệ số và mẫu không quá 99, số trong căn không quá 999; π chỉ đứng một mình
  if(e.length>2 || e.some(t=>t.k<0 || t.k>1 || t.k && (t.r>1 || e.length>1)) || coCan && (d>99n || ds.some(t=>abs(t.n)>99n || t.r>999))) return null;
  if(ds.reduce((s,t)=>s+String(abs(t.n)).length,0)+(d===1n?0:String(d).length)>10) return null;
  const mot = t => { const a = abs(t.n), duoi = (t.r>1?canHT(t.r):'')+vietPi(t.k); return (a===1n && duoi ? '' : a)+duoi; };
  if(ds.length===1){ const am = ds[0].n<0n ? '−' : '';
    if(DONG.v && (ds[0].r>1 || ds[0].k)) return null;
    if(d===1n) return am+mot(ds[0]);
    if(hon && ds[0].r===1 && ds[0].k===0 && abs(ds[0].n)>d){ const a = abs(ds[0].n); return am+(a/d)+(DONG.v?'⌟':'')+ps(a%d,d); }
    if(ds[0].k && ds[0].r===1) return am+ps(abs(ds[0].n),d)+vietPi(ds[0].k);
    return am+ps(mot(ds[0]),d); }
  if(DONG.v) return null;
  ds.sort((a,b)=>a.r===1 ? -1 : b.r===1 ? 1 : b.r-a.r);
  const tu = (ds[0].n<0n?'−':'')+mot(ds[0])+(ds[1].n<0n?'−':'+')+mot(ds[1]);
  return d===1n ? tu : ps(tu,d);
}
/* kieu: 'dung' dạng đúng nếu có, 'tp' thập phân, 'hon' hỗn số, 'dms' độ phút giây */
function viet(v, may, kieu='dung'){
  if(v.M) return `<span class="mt">${v.M.map(r=>`<span class="mr">${r.map(c=>`<span>${viet(c,may,kieu)}</span>`).join('')}</span>`).join('')}</span>`;
  if(v.cap) return v.cap[0]==='' ? `${viet(v.cap[1],may,kieu)},R=${viet(v.cap[3],may,kieu)}` : `${v.cap[0]}=${viet(v.cap[1],may,kieu)},${v.cap[2]}=${viet(v.cap[3],may,kieu)}`;
  if(v.chu) return v.chu;
  if(kieu==='th' && v.y===0){ const t = tuanHoan(v); if(t) return t; }
  if(kieu==='dms' && v.y===0){ let g = Math.round(Math.abs(v.x)*3600*100)/100; if(g<3.6e10){ const d = Math.floor(g/3600), p = Math.floor((g-d*3600)/60), s = Math.round((g-d*3600-p*60)*100)/100; return `${v.x<0?'−':''}${d}°${p}'${String(s).replace('.',PHAY.v)}"`; } }
  const mot = (x,e) => (kieu==='tp' ? null : dungHTML(e,kieu==='hon')) ?? thapPhan(x,may);
  if(v.y===0) return mot(v.x,v.e);
  if(may.cuc && kieu!=='tp0') return `${viet(mag(v),may,kieu)}∠${viet(arg(v,may.don),may,kieu)}`;
  let b = mot(Math.abs(v.y), v.f && (v.y<0 ? eNeg(v.f) : v.f)); if(b==='1') b = '';
  return (v.x===0 ? '' : mot(v.x,v.e))+(v.y<0 ? '−' : v.x===0 ? '' : '+')+b+'<i>i</i>';
}
function tuanHoan(v){   // số thập phân vô hạn tuần hoàn, 1/6 → 0.1(6); null nếu là số thập phân hữu hạn hoặc không phải phân số
  if(!v.e || v.e.length!==1 || v.e[0].r!==1 || v.e[0].k) return null; let {n,d} = v.e[0]; const am = n<0n; n = abs(n); let k = d; for(const p of [2n,5n]) while(k%p===0n) k /= p; if(k===1n) return null;
  let r = n%d, s = ''; const gap = new Map(); while(!gap.has(r)){ if(gap.size>60) return null; gap.set(r,s.length); r *= 10n; s += r/d; r %= d; }
  const i = gap.get(r); return `${am?'−':''}${n/d}${PHAY.v}${s.slice(0,i)}<i class="ckd">(</i>${s.slice(i)}<i class="ckd">)</i>`;
}
const coHai = (v,may) => v.M ? v.M.some(r=>r.some(c=>coHai(c,may))) : v.cap ? coHai(v.cap[1],may)||coHai(v.cap[3],may) : viet(v,may)!==viet(v,may,'tp');   // có cả dạng đúng và thập phân khác nhau
function kyThuat(x, lech, may){ const e = x===0 ? 0 : Math.floor(Math.log10(Math.abs(x))/3)*3+lech*3; return String(Number((x/10**e).toPrecision(10))).replace('-','−').replace('.',PHAY.v)+muCao(e); }
// Cất và lấy số trong localStorage
const cat_ = v => v.M ? {M:v.M.map(r=>r.map(cat_)), vec:v.vec} : {x:v.x, e:v.e&&v.e.map(t=>[String(t.n),String(t.d),t.r,t.k]), y:v.y, f:v.f&&v.f.map(t=>[String(t.n),String(t.d),t.r,t.k])};
const lay_ = o => o.M ? {M:o.M.map(r=>r.map(lay_)), ...(o.vec?{vec:true}:{})} : {x:o.x, e:o.e&&o.e.map(([n,d,r,k])=>({n:BigInt(n),d:BigInt(d),r,k})), y:o.y||0, f:o.f&&o.f.map(([n,d,r,k])=>({n:BigInt(n),d:BigInt(d),r,k}))};

return {loi, so, R, Q, O, PI, E, add, sub, mul, div, neg, sq, sqrt, mag, mu, dot, cross, vec, det, doan, sin, cos, asin, acos, gocVT, thuc, nguyen, daThuc, dh, tinhDT, batPT, he, thongKe, hoiQuy, phiChuan, chuanNguoc, nhiThuc, poisson, phanTich, doc, tach, tinh, giai, dungSai, tuanHoan, DONG, ghepNhom, hoiQuy7, bienTrong, heDem, vietHe, viet, thapPhan, coHai, kyThuat, PHAY, BIEN, HAM, cat:cat_, lay:lay_, chay};
})();
