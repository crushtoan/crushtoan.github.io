/* Khung vẽ hình không gian (WebGL tự viết, không dùng thư viện ngoài) cho mục "Hình không gian 3D".
   Nhẹ nhờ ba điều: chỉ vẽ khi hình thay đổi, số nét vẽ tự giảm khi máy yếu, nét khuất do card hình tính chứ không dò từng cạnh.
   Trục z hướng lên, hệ trục thuận như Oxyz trong sách. Sửa tệp trong hinh3d/ thì tăng H3_BAN trong index.html. */
(() => {
/* ---------- Vectơ ---------- */
const V = {
  cong:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]], tru:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]], nhan:(a,k)=>[a[0]*k,a[1]*k,a[2]*k],
  cham:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2], cheo:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
  dai:a=>Math.hypot(a[0],a[1],a[2]), dv:a=>{ const l = Math.hypot(a[0],a[1],a[2])||1; return [a[0]/l,a[1]/l,a[2]/l]; },
  noi:(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],
  // Hai vectơ đơn vị vuông góc với d và với nhau
  co:d=>{ d = V.dv(d); const u = V.dv(Math.abs(d[2])>.9 ? V.cheo([0,1,0],d) : V.cheo([0,0,1],d)); return [u, V.cheo(d,u)]; },
  // Giữ phần của các mặt (đa giác lồi) nằm về phía n·P ≤ d; mặt cắt trả ở .cat, xếp theo vòng
  cat:(mat,n,d)=>{
    const ra = [], giao = [];
    for(const m of mat){ const k = [];
      m.forEach((A,i)=>{ const B = m[(i+1)%m.length], a = V.cham(n,A)-d, b = V.cham(n,B)-d; if(a<=1e-9) k.push(A); if(a*b<-1e-12){ const P = V.noi(A,B,a/(a-b)); k.push(P); giao.push(P); } else if(Math.abs(a)<1e-9) giao.push(A); });
      if(k.length>2) ra.push(k); }
    const g = giao.filter((P,i)=>giao.findIndex(Q=>V.dai(V.tru(P,Q))<1e-6)===i);
    ra.cat = [];
    if(g.length>2){ const O = V.nhan(g.reduce(V.cong),1/g.length), [u,v] = V.co(n), goc = P => { const q = V.tru(P,O); return Math.atan2(V.cham(q,v),V.cham(q,u)); }; ra.cat = g.sort((P,Q)=>goc(P)-goc(Q)); }
    return ra;
  },
  dienTich:m=>{ let s = [0,0,0]; for(let i=1;i<m.length-1;i++) s = V.cong(s, V.cheo(V.tru(m[i],m[0]),V.tru(m[i+1],m[0]))); return V.dai(s)/2; }
};
const kep = (x,a,b) => x<a?a:x>b?b:x;

/* ---------- Bảng màu: [nền sáng, nền tối] ---------- */
const MAU = {
  muc:['#1c2740','#e6ebfa'], mo:['#7d879c','#8e98b0'], xanh:['#2453d8','#7f9dff'], cam:['#e8590c','#ff9a5c'], la:['#138a4f','#4fd18e'], tim:['#8b3fd1','#c99bff'], do:['#d4313a','#ff7b81'], vang:['#d99a00','#ffcc4d'],
  nang:['#ffb300','#ffc53d'], khoi:['#6f93f5','#5f83ea'], nuoc:['#2f9be6','#3ea6ee'], kinh:['#8fc7e8','#7fbfe6'], tuong:['#f3e3c3','#d9c7a3'], ngoi:['#d9603b','#d2633f'], go:['#a8693c','#a8693c'], co:['#cfe3c0','#2c4034'], dat:['#e3dccb','#333a4d'], kim:['#b9c3d3','#9aa6ba'], toi:['#3c465c','#59647d'], trang:['#ffffff','#dfe5f2']
};

/* ---------- Giỏ hình: mỗi bài gọi các hàm này để tả hình ---------- */
class Gio {
  constructor(b=0){ this.b = b; this.f = 1; this.luoiDs = []; this.net = []; this.chu = []; }
  // Từ bước i mới hiện (hiện dần). Hàm trả về mức hiện 0..1
  tu(i){ return this.f = kep(this.b-i+1,0,1); }
  // Chỉ hiện đến hết bước i
  den(i){ return this.f = kep(i+1-this.b,0,1); }
  luon(){ return this.f = 1; }
  them(v, mau, a, o={}){ if(this.f>0 && v.length) this.luoiDs.push({v, mau, a:a*this.f, ...o}); return this; }
  // Đa giác lồi phẳng
  mat(ds, mau='khoi', a=.22, o){
    if(ds.length<3) return this;
    let n = [0,0,0]; for(let i=1;i<ds.length-1;i++) n = V.cong(n, V.cheo(V.tru(ds[i],ds[0]),V.tru(ds[i+1],ds[0]))); n = V.dv(n);
    const v = []; for(let i=1;i<ds.length-1;i++) for(const P of [ds[0],ds[i],ds[i+1]]) v.push(...P,...n);
    return this.them(v, mau, a, o);
  }
  // Khối đa diện: các mặt và các cạnh (không lặp)
  daDien(mat, mau='khoi', a=.2, canh='muc', rong=2, o){
    mat.forEach(m=>this.mat(m, mau, a, {khoi:true, ...o}));
    if(canh){ const co = new Set(), k = P => P.map(x=>x.toFixed(4)).join();
      mat.forEach(m=>m.forEach((A,i)=>{ const B = m[(i+1)%m.length], q = [k(A),k(B)].sort().join('|'); if(!co.has(q)){ co.add(q); this.doan(A,B,canh,rong); } })); }
    return this;
  }
  hop(O, [dx,dy,dz], mau, a=1, canh=null, o){   // hộp có đáy tâm O
    const q = (i,j,k)=>[O[0]+i*dx/2,O[1]+j*dy/2,O[2]+k*dz], A=q(-1,-1,0),B=q(1,-1,0),C=q(1,1,0),D=q(-1,1,0),E=q(-1,-1,1),F=q(1,-1,1),G=q(1,1,1),H=q(-1,1,1);
    return this.daDien([[A,B,C,D],[E,F,G,H],[A,B,F,E],[B,C,G,F],[C,D,H,G],[D,A,E,H]], mau, a, canh, 1.4, o);
  }
  // Mặt cong: fn(u,v) với u, v từ 0 đến 1
  cong(fn, nu, nv, mau, a=.25, o={}){
    const P = [], N = [], e = 1e-3;
    for(let i=0;i<=nu;i++) for(let j=0;j<=nv;j++){ const u = i/nu, v = j/nv, p = fn(u,v); P.push(p);
      if(o.phap) N.push(o.phap(u,v)); else { const t = kep(v,.004,.996), du = V.tru(fn(Math.min(u+e,1),t),fn(Math.max(u-e,0),t)), dv = V.tru(fn(u,Math.min(t+e,1)),fn(u,Math.max(t-e,0))); N.push(V.dv(V.cheo(du,dv))); } }
    const r = [], q = (i,j)=>{ const k = i*(nv+1)+j; r.push(...P[k],...N[k]); };
    for(let i=0;i<nu;i++) for(let j=0;j<nv;j++){ q(i,j);q(i+1,j);q(i+1,j+1);q(i,j);q(i+1,j+1);q(i,j+1); }
    return this.them(r, mau, a, {rim:1, ...o});
  }
  // Mặt tròn xoay quanh trục qua O hướng d; r(v), z(v); quay từ góc 0 đến g
  xoay(O, d, r, z, mau, a, {g=2*Math.PI, nu=48, nv=1, g0=0, ...o}={}){
    d = V.dv(d); const [u,w] = V.co(d);
    return this.cong((s,t)=>{ const q = g0+s*g, R = r(t); return V.cong(V.cong(O,V.nhan(d,z(t))), V.cong(V.nhan(u,R*Math.cos(q)),V.nhan(w,R*Math.sin(q)))); }, nu, nv, mau, a, o);
  }
  tru(O, d, r, h, mau, a=.25, o={}){ this.xoay(O,d,()=>r,t=>t*h,mau,a,o); if(!o.ho){ this.dia(O,d,r,mau,a,o); this.dia(V.cong(O,V.nhan(V.dv(d),h)),d,r,mau,a,o); } return this; }
  non(O, d, r, h, mau, a=1, o={}){ this.xoay(O,d,t=>r*(1-t),t=>t*h,mau,a,{nu:20,...o}); return this.dia(O,d,r,mau,a,o); }
  cau(O, R, mau, a=.2, o={}){ const q = (u,v)=>{ const s = u*2*Math.PI, t = (v-.5)*Math.PI; return [Math.cos(t)*Math.cos(s),Math.cos(t)*Math.sin(s),Math.sin(t)]; }; const n = o.n||40; return this.cong((u,v)=>V.cong(O,V.nhan(q(u,v),R)), n, n>>1, mau, a, {phap:q,...o}); }
  vong(O, d, r, n=48, g0=0, g=2*Math.PI){ const [u,w] = V.co(d), ds = []; for(let i=0;i<=n;i++){ const q = g0+g*i/n; ds.push(V.cong(O,V.cong(V.nhan(u,r*Math.cos(q)),V.nhan(w,r*Math.sin(q))))); } return ds; }
  dia(O, d, r, mau, a=.25, o){ return r>1e-6 ? this.mat(this.vong(O,d,r,o&&o.nu||48).slice(0,-1), mau, a, o) : this; }
  tron(O, d, r, mau='muc', rong=2, kieu=''){ return this.cung(this.vong(O,d,r), mau, rong, kieu); }
  /* Đoạn thẳng. kieu: '' tự nét đứt chỗ bị khuất | 'dut' luôn nét đứt | 'noi' luôn thấy | 'ngoai' khuất thì mất.
     Đang hiện dần thì đoạn dài ra từ A đến B */
  doan(A, B, mau='muc', rong=2, kieu=''){ if(this.f>0) this.net.push({ds:[A,this.f<1?V.noi(A,B,this.f):B], mau, rong, kieu, a:1}); return this; }
  cung(ds, mau='muc', rong=2, kieu=''){ if(this.f>0) this.net.push({ds, mau, rong, kieu, a:this.f}); return this; }
  mui(A, B, mau='cam', rong=3, co=.05, kieu=''){
    const d = V.tru(B,A), l = V.dai(d); if(l<1e-6 || this.f<=0) return this;
    const E = V.noi(A,B,this.f), h = Math.min(co*this.R*1.6, l*.4), C = V.tru(E,V.nhan(d,h/l));
    this.net.push({ds:[A,C], mau, rong, kieu, a:1}); const f = this.f; this.f = 1; this.non(C,d,h*.36,h,mau,1,{rim:0,bong:0,nu:14}); this.f = f; return this;
  }
  /* Chữ. kieu: 'dinh' tên điểm (tự lùi ra ngoài hình) | 'so' số đo nằm giữa đoạn */
  nhan(P, t, kieu='dinh', mau='muc', lech){ if(this.f>.35) this.chu.push({P, t, kieu, mau, lech}); return this; }
  diem(P, t, mau='muc', lech){ if(this.f>0){ this.net.push({ds:[P,P], mau, rong:7, kieu:'noi', a:this.f}); if(t) this.nhan(P,t,'dinh',mau,lech); } return this; }
  soDo(A, B, t, mau='muc'){ return this.nhan(V.noi(A,B,.5), t, 'so', mau); }
  // Góc AOB: cung tròn, tô nhạt
  goc(O, A, B, r, mau='cam', t){
    const a = V.dv(V.tru(A,O)), b0 = V.dv(V.tru(B,O)), q = Math.acos(kep(V.cham(a,b0),-1,1)), b = V.dv(V.tru(b0,V.nhan(a,V.cham(a,b0)))), ds = [];
    if(q<1e-4) return this;
    for(let i=0;i<=20;i++){ const s = q*i/20*this.f; ds.push(V.cong(O,V.cong(V.nhan(a,r*Math.cos(s)),V.nhan(b,r*Math.sin(s))))); }
    this.mat([O,...ds], mau, .35, {tren:1}); this.cung(ds, mau, 2.5);
    if(t) this.nhan(V.cong(O,V.cong(V.nhan(a,r*1.5*Math.cos(q/2)),V.nhan(b,r*1.5*Math.sin(q/2)))), t, 'so', mau);
    return this;
  }
  vuong(O, A, B, r, mau='do'){ const a = V.nhan(V.dv(V.tru(A,O)),r), b = V.nhan(V.dv(V.tru(B,O)),r); return this.cung([V.cong(O,a),V.cong(O,V.cong(a,b)),V.cong(O,b)], mau, 2.2); }
  // Mặt đất tròn, mờ dần ở mép; vật đặc đổ bóng lên đó
  dat(r, mau='dat', O=[0,0,0]){ this.nen = {r, mau, O}; return this; }
  nguoi(P, cao=1.7, mau='xanh'){ const r = cao*.13; this.tru(P,[0,0,1],r,cao*.72,mau,1,{rim:0,nu:16}); return this.cau(V.cong(P,[0,0,cao*.86]),cao*.13,'tuong',1,{rim:0,n:16}); }
}

/* ---------- Ma trận 4×4 (cột trước) ---------- */
const nhanMT = (a,b) => { const r = new Float32Array(16); for(let c=0;c<4;c++) for(let h=0;h<4;h++) r[c*4+h] = a[h]*b[c*4]+a[4+h]*b[c*4+1]+a[8+h]*b[c*4+2]+a[12+h]*b[c*4+3]; return r; };
const SANG = V.dv([.38,-.52,.77]), GOC_NHIN = 28*Math.PI/180;

const VS_MAT = `attribute vec3 P,N;uniform mat4 M;uniform float B;varying vec3 n,p;void main(){n=N;p=P;vec3 q=P;if(B>.5){q=P-vec3(${SANG.map(x=>(x/SANG[2]).toFixed(4)).join(',')})*P.z;q.z=0.;}gl_Position=M*vec4(q,1.);}`;
const FS_MAT = `precision mediump float;uniform vec4 C;uniform vec3 E,L;uniform float K,R;uniform vec4 T;varying highp vec3 n,p;
void main(){if(K>1.5){gl_FragColor=vec4(0.,0.,0.,C.a);return;}
vec3 m=normalize(n),v=normalize(E-p);float q=dot(m,v);if(q<0.){m=-m;q=-q;}
float s=.68+.36*max(dot(m,L),0.);vec3 c=C.rgb*s+.12*pow(max(dot(m,normalize(L+v)),0.),40.)*R;float a=C.a;
if(a<.995)a+=(1.-a)*R*.55*pow(1.-q,2.5);
if(K>.5){c=C.rgb;a*=1.-smoothstep(.55,1.,distance(p.xy,T.xy)/T.z);}
gl_FragColor=vec4(min(c,1.),a);}`;
const VS_NET = `attribute vec3 A,B;attribute vec3 c;attribute vec4 C;attribute vec2 w;uniform mat4 M;uniform vec2 S;uniform float D,Z;varying vec4 k;varying float y,s,h,t,z;
void main(){vec4 a=M*vec4(A,1.),b=M*vec4(B,1.);float e=.02;if(a.w<e&&b.w>e)a=mix(a,b,(e-a.w)/(b.w-a.w));if(b.w<e&&a.w>e)b=mix(b,a,(e-b.w)/(a.w-b.w));
vec2 d=(b.xy/b.w-a.xy/a.w)*S;float l=length(d);d=l>.01?d/l:vec2(1.,0.);h=w.x*D*.5;float r=h+1.;
vec4 q=c.y<.5?a:b;q.xy+=(vec2(-d.y,d.x)*c.x*r+d*(c.y*2.-1.)*(l>.01?h*.6:r))/S*q.w;q.z-=Z*q.w;y=c.x*r;z=l>.01?0.:(c.y*2.-1.)*r;s=c.z;k=C;t=w.y;gl_Position=q;}`;
const FS_NET = `precision mediump float;uniform float U,G;varying vec4 k;varying highp float y,s,h,t,z;
void main(){float a=k.a*clamp(h+.5-length(vec2(y,z)),0.,1.);bool dut=t>.5&&t<1.5;
if(G>1.5){if(t<1.5||t>2.5)discard;}else if(t>1.5&&t<2.5)discard;
if(G>.5&&G<1.5){if(t>2.5)discard;dut=true;a*=.62;}
if(dut&&fract(s/U)>.58)discard;gl_FragColor=vec4(k.rgb,a);}`;

class Khung {
  constructor(cv, {lop, tinh=false}={}){
    this.cv = cv; this.lop = lop; this.tinh = tinh; this.bai = null; this.p = {}; this.buoc = 0; this.b = 0; this.dac = false; this.hienTen = true;
    this.cam = {az:-1, el:.4, k:1}; this.dich = null; this.qt = [0,0]; this.ti = Math.min(devicePixelRatio||1, 2); this.cham = []; this.the = []; this.ar = false; this.lech = 40; this.doiCho = [0,0]; this.toc = 7;   // ar: nền là camera; lech: nâng hình lên bao nhiêu điểm ảnh; doiCho: chỗ em đã kéo hình tới
    this.khoiTao(); if(tinh) return;
    cv.addEventListener('webglcontextlost', e=>{ e.preventDefault(); this.mat = true; });
    cv.addEventListener('webglcontextrestored', ()=>{ this.mat = false; this.khoiTao(); this.doi = true; this.goi(); });
    this.dieuKhien();
  }
  khoiTao(){
    const o = {alpha:true, antialias:true, stencil:true, preserveDrawingBuffer:false, powerPreference:'default'}, gl = this.gl = this.cv.getContext('webgl',o);
    if(!gl) throw new Error('khong-webgl');
    const lam = (vs,fs,tt) => { const p = gl.createProgram(); for(const [k,s] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){ const h = gl.createShader(k); gl.shaderSource(h,s); gl.compileShader(h); if(!gl.getShaderParameter(h,gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p,h); }
      tt.forEach((n,i)=>gl.bindAttribLocation(p,i,n)); gl.linkProgram(p); const u = {}; for(let i=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)-1;i>=0;i--){ const n = gl.getActiveUniform(p,i).name; u[n] = gl.getUniformLocation(p,n); } return {p,u}; };
    this.pM = lam(VS_MAT,FS_MAT,['P','N']); this.pN = lam(VS_NET,FS_NET,['A','B','c','C','w']); this.bM = gl.createBuffer(); this.bN = gl.createBuffer();
  }
  mau(k){ const h = (MAU[k]||MAU.muc)[this.toi?1:0]; return [1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255); }
  mauChu(k){ return (MAU[k]||MAU.muc)[this.toi?1:0]; }
  mo(bai, p, buoc=0){ this.bai = bai; this.p = p; this.buoc = this.b = buoc; const c = {...bai.cam, ...(bai.buoc[buoc]||{}).cam}; this.cam = {az:c.az*Math.PI/180, el:c.el*Math.PI/180, k:c.k||1}; this.dich = null; this.qt = [0,0]; this.doi = true; this.goi(); }
  sangBuoc(i){ this.buoc = i; const c = this.bai.buoc[i].cam; if(c) this.nhin({k:1, ...this.bai.cam, ...c}); if(this.nhe()) this.b = i; this.doi = true; this.goi(); }
  nhe(){ return matchMedia('(prefers-reduced-motion:reduce)').matches; }
  nhin(c){ const q = 2*Math.PI, az = c.az*Math.PI/180; this.dich = {az:az+Math.round((this.cam.az-az)/q)*q, el:c.el*Math.PI/180, k:c.k||this.cam.k}; this.qt = [0,0]; this.toc = 7; if(this.nhe()){ this.cam = {...this.dich}; this.dich = null; } this.goi(); }
  xoayTay(dx,dy){ const e = (this.coDat ? 3 : -60)*Math.PI/180; this.cam.az -= dx; this.cam.el = kep(this.cam.el+dy, e, 1.565); this.dich = null; }
  phong(k){ this.cam.k = kep(this.cam.k*k,.4,4); this.dich = null; this.goi(); }
  goi(){ if(!this.tinh && !this.hen) this.hen = requestAnimationFrame(t=>this.nhip(t)); }
  nhip(t){
    this.hen = 0; if(!this.cv.isConnected || !this.cv.offsetParent){ this.truoc = 0; return; }
    const dtt = this.truoc ? t-this.truoc : 16, dt = Math.min(dtt,50)/1000; let tiep = false;
    if(this.b!==this.buoc){ const d = this.buoc-this.b, v = dt/.5*Math.max(1,Math.abs(d)); this.b = Math.abs(d)<=v ? this.buoc : this.b+Math.sign(d)*v; this.doi = true; tiep = true; }
    if(this.dich){ const c = this.cam, d = this.dich, k = 1-Math.exp(-dt*this.toc); let xa = 0; for(const q of ['az','el','k']){ c[q] += (d[q]-c[q])*k; xa = Math.max(xa,Math.abs(d[q]-c[q])); } if(xa<.002){ Object.assign(c,d); this.dich = null; } tiep = true; }
    if(!this.cham.length && (Math.abs(this.qt[0])>.02||Math.abs(this.qt[1])>.02)){ this.xoayTay(this.qt[0]*dt,this.qt[1]*dt); const k = Math.exp(-dt*4); this.qt = [this.qt[0]*k,this.qt[1]*k]; tiep = true; }
    if(this.moiNhip && this.moiNhip(dt)){ this.doi = true; tiep = true; }
    // Máy vẽ không kịp thì giảm độ nét một bậc, hình vẫn chạy mượt
    if(this.truoc && dtt<200){ this.tb = (this.tb||16)*.9+dtt*.1; this.dem = (this.dem||0)+1; if(this.dem>25 && this.tb>27 && this.ti>1){ this.ti = Math.max(1,this.ti-.4); this.dem = 0; this.tb = 16; } }
    this.ve(); this.truoc = tiep || this.cham.length ? t : 0; if(tiep) this.goi();
  }
  nap(){
    const g = new Gio(this.b); g.R = this.bai.R; this.bai.ve(g, this.p); this.g = g; this.coDat = !!g.nen;
    const gl = this.gl; let n = 0; if(g.nen){ g.f = 1; const {O,r} = g.nen; g.luoiDs.unshift({v:g.vong(O,[0,0,1],r).slice(0,-1).flatMap((P,i,a)=>[...O,0,0,1,...P,0,0,1,...a[(i+1)%a.length],0,0,1]), mau:g.nen.mau, a:1, nen:1}); }
    // Gộp các vật đặc cùng màu thành một lần vẽ
    const gop = new Map(); g.luoiDs = g.luoiDs.filter(m=>{ if(m.nen || m.a<.995) return true; const k = [m.mau,m.rim||0,m.bong].join(), c = gop.get(k); if(!c){ m.v = m.v.slice(); gop.set(k,m); return true; } for(const x of m.v) c.v.push(x); return false; });
    for(const m of g.luoiDs){ m.i = n/6; m.n = m.v.length/6; n += m.v.length; let c = [0,0,0]; for(let i=0;i<m.v.length;i+=6) c = [c[0]+m.v[i],c[1]+m.v[i+1],c[2]+m.v[i+2]]; m.tam = V.nhan(c,1/m.n); }
    const d = new Float32Array(n); n = 0; for(const m of g.luoiDs){ d.set(m.v,n); n += m.v.length; }
    gl.bindBuffer(gl.ARRAY_BUFFER,this.bM); gl.bufferData(gl.ARRAY_BUFFER,d,gl.DYNAMIC_DRAW);
    const q = []; for(const e of g.net){ const c = this.mau(e.mau), k = {dut:1,noi:2,ngoai:3}[e.kieu]||0; let s = 0;
      for(let i=0;i<e.ds.length-1;i++){ const A = e.ds[i], B = e.ds[i+1], l = V.dai(V.tru(B,A)); for(const [y,x] of [[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]]) q.push(...A,...B,y,x,s+x*l,...c,e.a,e.rong,k); s += l; } }
    this.soNet = q.length/15; gl.bindBuffer(gl.ARRAY_BUFFER,this.bN); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(q),gl.DYNAMIC_DRAW);
    if(this.lop) this.datChu(); this.doi = false;
  }
  datChu(){
    const ds = this.hienTen ? this.g.chu : [];
    while(this.the.length<ds.length){ const s = document.createElement('span'); this.lop.append(s); this.the.push(s); }
    this.the.forEach((s,i)=>{ const c = ds[i]; if(!c){ if(!s.hidden) s.hidden = true; return; } s.hidden = false; if(s.textContent!==c.t) s.textContent = c.t; if(s.className!==c.kieu) s.className = c.kieu; const m = this.mauChu(c.mau); if(s.m!==m) s.style.color = s.m = m; });
  }
  ve(rong,cao){
    const gl = this.gl, cv = this.cv; if(this.mat || !this.bai) return;
    const W = rong||cv.clientWidth, H = cao||cv.clientHeight, pw = Math.round(W*this.ti), ph = Math.round(H*this.ti); if(!W||!H) return;
    if(cv.width!==pw || cv.height!==ph){ cv.width = pw; cv.height = ph; }
    if(this.doi) this.nap();
    const {az,el,k} = this.cam, tl = W/H, f = 1/Math.tan(GOC_NHIN/2), xa = this.bai.R/Math.sin(Math.atan(Math.tan(GOC_NHIN/2)*Math.min(1,tl)))/k, T = this.bai.tam;
    const z = [Math.cos(el)*Math.cos(az),Math.cos(el)*Math.sin(az),Math.sin(el)], E = V.cong(T,V.nhan(z,xa)), x = [-Math.sin(az),Math.cos(az),0], y = V.cheo(z,x), ne = Math.max(xa-this.bai.R*2.4,xa*.06), fa = xa+this.bai.R*8;
    const M = this.M = nhanMT([f/tl,0,0,0, 0,f,0,0, this.tinh?0:-2*this.doiCho[0]/W,this.tinh?0:(2*this.doiCho[1]-this.lech)/H,(fa+ne)/(ne-fa),-1, 0,0,2*fa*ne/(ne-fa),0], [x[0],y[0],z[0],0, x[1],y[1],z[1],0, x[2],y[2],z[2],0, -V.cham(x,E),-V.cham(y,E),-V.cham(z,E),1]);
    gl.viewport(0,0,pw,ph); gl.clearColor(0,0,0,0); gl.depthMask(true); gl.colorMask(true,true,true,true); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT|gl.STENCIL_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.CULL_FACE);
    const u = this.pM.u; gl.useProgram(this.pM.p); gl.bindBuffer(gl.ARRAY_BUFFER,this.bM); for(let i=0;i<5;i++) i<2 ? gl.enableVertexAttribArray(i) : gl.disableVertexAttribArray(i);
    gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0); gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12); gl.uniformMatrix4fv(u.M,false,M); gl.uniform3fv(u.E,E); gl.uniform3fv(u.L,SANG); gl.uniform1f(u.B,0); gl.uniform1f(u.K,0);
    const ds = this.g.luoiDs, doDac = m => this.dac && m.khoi ? 1 : m.a, dac = ds.filter(m=>!m.nen && doDac(m)>=.995), mo = ds.filter(m=>!m.nen && doDac(m)<.995), ve = m => gl.drawArrays(gl.TRIANGLES,m.i,m.n), son = m => { gl.uniform4f(u.C,...this.mau(m.mau),doDac(m)); gl.uniform1f(u.R,m.rim||0); };
    gl.enable(gl.POLYGON_OFFSET_FILL);
    const nen = ds.find(m=>m.nen);
    if(nen){ const {O,r} = this.g.nen; gl.polygonOffset(3,6); gl.uniform1f(u.K,1); gl.uniform4f(u.T,O[0],O[1],r,0); gl.uniform4f(u.C,...this.mau(nen.mau),this.ar?.3:1); gl.uniform1f(u.R,0); ve(nen);
      const do_ = ds.filter(m=>!m.nen && m.bong!==0 && (m.a>=.5||m.khoi&&m.a>.15));
      if(do_.length && Math.abs(O[2])<1e-6){ gl.polygonOffset(2,3); gl.uniform1f(u.K,2); gl.uniform1f(u.B,1); gl.uniform4f(u.C,0,0,0,this.toi?.34:.15); gl.depthMask(false); gl.enable(gl.STENCIL_TEST); gl.stencilFunc(gl.EQUAL,0,255); gl.stencilOp(gl.KEEP,gl.KEEP,gl.INCR); do_.forEach(ve); gl.disable(gl.STENCIL_TEST); gl.depthMask(true); gl.uniform1f(u.B,0); } gl.uniform1f(u.K,0); }
    gl.polygonOffset(1,1); dac.forEach(m=>{ son(m); ve(m); });
    gl.depthMask(false); mo.forEach(m=>{ m.xa = m.tren ? -1e9 : -V.cham(z,m.tam); }); mo.sort((a,b)=>b.xa-a.xa);
    for(const m of mo){ son(m); if(m.rim){ gl.enable(gl.CULL_FACE); gl.cullFace(gl.FRONT); ve(m); gl.cullFace(gl.BACK); ve(m); gl.disable(gl.CULL_FACE); } else ve(m); }
    gl.depthMask(true); gl.colorMask(false,false,false,false); mo.forEach(m=>{ if(!m.tren && m.che!==0) ve(m); }); gl.colorMask(true,true,true,true); gl.disable(gl.POLYGON_OFFSET_FILL);
    if(this.soNet){ const n = this.pN.u; gl.useProgram(this.pN.p); gl.bindBuffer(gl.ARRAY_BUFFER,this.bN); let o = 0; [3,3,3,4,2].forEach((s,i)=>{ gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i,s,gl.FLOAT,false,60,o); o += s*4; });
      gl.uniformMatrix4fv(n.M,false,M); gl.uniform2f(n.S,pw/2,ph/2); gl.uniform1f(n.D,this.ti*(this.tiNet||1)); gl.uniform1f(n.Z,.008*this.bai.R*2*ne*fa/(fa-ne)/(xa*xa)); gl.uniform1f(n.U,xa*GOC_NHIN/H*11); gl.depthMask(false);
      const lan = (G,fn) => { gl.uniform1f(n.G,G); gl.depthFunc(fn); gl.drawArrays(gl.TRIANGLES,0,this.soNet); };
      if(!this.dac) lan(1,gl.GREATER); lan(0,gl.LEQUAL); lan(2,gl.ALWAYS); gl.depthMask(true); }
    if(this.lop && this.hienTen) this.chuyenChu(W,H);
  }
  chieu(P,W,H){ const m = this.M, w = m[3]*P[0]+m[7]*P[1]+m[11]*P[2]+m[15]; return [(m[0]*P[0]+m[4]*P[1]+m[8]*P[2]+m[12])/w*W/2+W/2, H/2-(m[1]*P[0]+m[5]*P[1]+m[9]*P[2]+m[13])/w*H/2]; }
  chuyenChu(W,H){
    const O = this.chieu(this.bai.tamChu||this.bai.tam,W,H);
    this.g.chu.forEach((c,i)=>{ let [x,y] = this.chieu(c.P,W,H);
      if(c.kieu==='dinh'){ if(c.lech){ x += c.lech[0]; y += c.lech[1]; } else { const dx = x-O[0], dy = y-O[1], l = Math.hypot(dx,dy); x += l>1?dx/l*15:0; y += l>1?dy/l*15:-15; } }
      this.the[i].style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`; });
  }
  // Một ngón hoặc chuột: xoay. Hai ngón hoặc con lăn: phóng to, thu nhỏ. Bàn phím: mũi tên, + và −
  dieuKhien(){
    const cv = this.cv, tim = e => this.cham.find(c=>c.id===e.pointerId), kc = () => Math.hypot(this.cham[0].x-this.cham[1].x,this.cham[0].y-this.cham[1].y);
    cv.addEventListener('pointerdown', e=>{ cv.setPointerCapture(e.pointerId); this.cham.push({id:e.pointerId,x:e.clientX,y:e.clientY}); this.qt = [0,0]; this.dich = null; this.luc = e.timeStamp; if(this.khiCham) this.khiCham(); });
    cv.addEventListener('pointermove', e=>{ const c = tim(e); if(!c) return;
      if(this.cham.length===2){ const a = kc(); if(this.ar){ this.doiCho[0] += (e.clientX-c.x)/2; this.doiCho[1] += (e.clientY-c.y)/2; } c.x = e.clientX; c.y = e.clientY; if(a>10) this.cam.k = kep(this.cam.k*kc()/a,.4,4); this.goi(); return; }
      if(this.cham.length>2) return;
      const dx = (e.clientX-c.x)*.0085, dy = (e.clientY-c.y)*.0085, dt = Math.max(e.timeStamp-this.luc,4)/1000; c.x = e.clientX; c.y = e.clientY; this.luc = e.timeStamp; this.xoayTay(dx,dy); this.qt = [this.qt[0]*.5+dx/dt*.5,this.qt[1]*.5+dy/dt*.5].map(v=>kep(v,-3.5,3.5)); this.goi(); });
    const tha = e => { const i = this.cham.findIndex(c=>c.id===e.pointerId); if(i<0) return; if(this.cham.length>1 || e.timeStamp-this.luc>80 || e.type==='pointercancel' || this.nhe()) this.qt = [0,0]; this.cham.splice(i,1); this.goi(); };
    cv.addEventListener('pointerup',tha); cv.addEventListener('pointercancel',tha);
    cv.addEventListener('wheel', e=>{ e.preventDefault(); this.phong(Math.exp(-e.deltaY*(e.deltaMode?.05:.0015))); }, {passive:false});
    cv.addEventListener('keydown', e=>{ const m = {ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key]; if(m){ this.xoayTay(...m); this.goi(); } else if(e.key==='+'||e.key==='=') this.phong(1.15); else if(e.key==='-') this.phong(1/1.15); else return; e.preventDefault(); });
  }
  dong(){ if(this.hen) cancelAnimationFrame(this.hen); this.bai = null; const x = this.gl.getExtension('WEBGL_lose_context'); if(x) x.loseContext(); }
}
globalThis.H3 = {V, Gio, Khung, kep};
})();
