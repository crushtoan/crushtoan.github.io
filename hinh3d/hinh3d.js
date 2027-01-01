/* Giao diện mục "Hình không gian 3D": danh sách bài và trang xem một bài. Hình vẽ ở khung.js, nội dung ở bai.js. */
(() => {
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const I = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC = { lui:I('<path d="M15 5l-7 7 7 7"/>'), chay:I('<path d="M8 5v14l11-7z" fill="currentColor"/>'), dung:I('<path d="M8 5v14M16 5v14" stroke-width="3.4"/>'),
  to:I('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'), nho:I('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'), ve:I('<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/>') };
const so = H3.so; const CAM = I('<path d="M4 7h3.5L9 4.5h6L16.5 7H20a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 19H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 7z"/><circle cx="12" cy="12.8" r="3.6"/>'), DOI = I('<path d="M4 10a8 8 0 0 1 14-4l2 2M20 4v4h-4M20 14a8 8 0 0 1-14 4l-2-2M4 20v-4h4"/>'), TAY = I('<path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11M11 10.5V4a1.5 1.5 0 0 1 3 0v6.5M14 11V5.5a1.5 1.5 0 0 1 3 0V14c0 4-2 7-6 7-3 0-4.5-1.5-6-4l-2-3.5a1.4 1.4 0 0 1 2.4-1.5L8 14.5"/>'), DONG = I('<path d="M6 6l12 12M18 6 6 18"/>');
let ui = null, v = null, khung = null, bai = null, lop = 0, tt = false, chay = null, tuChay = null, daXoay = false; const anh = new Map();
const toi = () => { const c = getComputedStyle(document.body).color.match(/[\d.]+/g); return c ? +c[0]>128 : false; };
const loc = () => H3.BAI.filter(b=>(!lop||b.lop===lop) && (!tt||b.tt));

/* ---------- Danh sách ---------- */
function danhSach(){
  tatCam(); dong();
  v.innerHTML = `<div class="h3-dau"><h1>Hình không gian 3D</h1><p class="muted">Xoay hình, kéo thanh số, xem lời giải từng bước.</p>
    <button class="btn h3-mocam" data-h3cam>${CAM}Mở camera, đặt hình vào chỗ em ngồi</button>
    <div class="chips" role="group" aria-label="Lọc bài">${[[0,'Tất cả'],[11,'Lớp 11'],[12,'Lớp 12']].map(([k,t])=>`<button class="chip" data-h3lop="${k}" aria-pressed="${lop===k}">${t}</button>`).join('')}<button class="chip" data-h3tt aria-pressed="${tt}">Bài thực tế</button></div></div>
    <div class="h3-luoi">${loc().map(b=>`<button class="card h3-the" data-h3="${b.id}"><canvas data-anh="${b.id}" aria-hidden="true"></canvas><span class="nm">${esc(b.ten)}</span><span class="meta">Lớp ${b.lop}, bài ${b.sgk}${b.tt?' · Thực tế':''}</span></button>`).join('')}</div>`;
  chupAnh();
}
// Ảnh nhỏ do chính khung 3D vẽ, mỗi nhịp một ảnh cho khỏi giật, vẽ rồi thì giữ lại
let chup = null;
function chupAnh(){
  const dark = toi() || !!ar, o = [...v.querySelectorAll('canvas[data-anh]')];
  const dan = (c,k) => { c.width = k.width; c.height = k.height; c.getContext('2d').drawImage(k,0,0); };
  const cho = o.filter(c=>{ const k = anh.get(c.dataset.anh+dark); if(k) dan(c,k); return !k; }); if(!cho.length) return;
  if(chup) chup.huy = true; const viec = chup = {}; let K; try{ K = new H3.Khung(document.createElement('canvas'), {tinh:true}); }catch(e){ return; } K.toi = dark || !!ar; K.ti = 1.5; K.tiNet = .8;
  const lam = () => { const c = viec.huy ? null : cho.shift(); if(!c || !c.isConnected){ K.dong(); return; }
    const b = H3.BAI.find(x=>x.id===c.dataset.anh), p = dauTS(b), n = b.anh||0; for(let i=0;i<=n;i++) Object.assign(p,b.buoc[i].p); K.doi = true; K.mo(b,p,n); K.cam = {az:b.cam.az*Math.PI/180, el:b.cam.el*Math.PI/180, k:1.12}; K.ve(240,160);
    const k = document.createElement('canvas'); dan(k,K.cv); anh.set(b.id+dark,k); dan(c,k); requestAnimationFrame(lam); };
  requestAnimationFrame(lam);
}
const dauTS = b => Object.fromEntries(b.ts.map(t=>[t.k,t.dau]));

/* ---------- Một bài ---------- */
function xem(b){
  dong(); bai = b; const ds = H3.BAI, sau = ds[(ds.indexOf(b)+1)%ds.length];
  v.innerHTML = `<div class="h3-xem"><div class="h3-tren"><button class="ib" data-h3ve aria-label="Về danh sách">${IC.lui}</button><div><h1>${esc(b.ten)}</h1><div class="meta">Toán ${b.lop} KNTT, bài ${b.sgk}${b.tt?' · Bài thực tế':''}</div></div></div>
   <div class="h3-san"><canvas tabindex="0" role="img" aria-label="Hình 3D: ${esc(b.ten)}. Dùng phím mũi tên để xoay, phím cộng trừ để phóng to, thu nhỏ."></canvas><div class="h3-chu" aria-hidden="true"></div>
     <button class="h3-cam" data-h3cam>${CAM}Camera</button><div class="h3-nut"><button data-h3to aria-label="Mở rộng hình">${IC.to}</button><button data-h3lai aria-label="Về góc nhìn ban đầu">${IC.ve}</button></div>
     <div class="h3-goc"><button data-h3goc="tren">Từ trên</button><button data-h3goc="truoc">Trước</button><button data-h3goc="ben">Bên</button><button data-h3dac aria-pressed="false">Khối đặc</button><button data-h3ten aria-pressed="true">Tên điểm</button></div>
     ${daXoay?'':'<div class="h3-goi">Kéo để xoay, chụm hai ngón để phóng to</div>'}</div>
   <div class="h3-ben" data-tab="chon"><div class="h3-tab" role="group" aria-label="Bảng bên dưới">${[['chon','Chọn hình'],['so','Kéo số'],['buoc','Lời giải']].map(([k,t])=>`<button data-h3tab="${k}" aria-pressed="${k==='chon'}">${t}</button>`).join('')}</div><div class="h3-chon"></div><div class="card h3-mo">${b.mo}</div>
     <div class="card h3-buoc"><div class="h3-bt"><b></b><span class="h3-cham" aria-hidden="true">${b.buoc.map(()=>'<i></i>').join('')}</span></div><div class="row"><button class="btn plain" data-h3b="-1">Lùi</button><button class="btn" data-h3b="1">Bước tiếp</button></div><div class="h3-loi" aria-live="polite"></div></div>
     <div class="card h3-so"><h2>Kéo để thay đổi</h2>${b.ts.map(t=>`<div class="h3-ts"><label for="h3-${t.k}">${esc(t.ten)}</label><output data-so="${t.k}"></output>${t.chay?`<button class="h3-chay" data-h3chay="${t.k}" aria-label="Tự chạy">${IC.chay}</button>`:''}<input type="range" id="h3-${t.k}" data-ts="${t.k}" min="${t.tu}" max="${t.den}" step="${t.buoc}"></div>`).join('')}
       <dl class="h3-kq"></dl>${b.dothi?'<div class="h3-dt"></div>':''}</div>
     <button class="card h3-sau" data-h3="${sau.id}"><span class="meta">Bài tiếp theo</span><span class="nm">${esc(sau.ten)}</span></button></div></div>`;
  ui.math(v.querySelector('.h3-mo'));
  const cv = v.querySelector('.h3-san canvas');
  try{ khung = new H3.Khung(cv, {lop:v.querySelector('.h3-chu')}); }catch(e){ console.warn(e); v.querySelector('.h3-san').innerHTML = '<p class="h3-loi3d">Trình duyệt này chưa mở được hình 3D. Em thử mở bằng Chrome hoặc Safari bản mới nha.</p>'; khung = null; }
  const p = dauTS(b); Object.assign(p, b.buoc[0].p);
  if(khung){ khung.toi = toi() || !!ar; khung.moiNhip = nhip; khung.khiCham = () => { daXoay = true; const g = v.querySelector('.h3-goi'); if(g) g.remove(); }; khung.mo(b,p,0); ro = new ResizeObserver(()=>khung&&khung.goi()); ro.observe(cv); }
  else khungSo = {p, buoc:0};
  hienBuoc(0); hienSo(); if(ar) ganCam();
}
let ro = null, khungSo = null; const K = () => khung || khungSo;
function dong(){ if(ro){ ro.disconnect(); ro = null; } if(khung) khung.dong(); khung = null; khungSo = null; chay = tuChay = null; bai = null; if(!ar) document.body.classList.remove('h3-day'); if(chup) chup.huy = true; }
function hienBuoc(i){
  const o = v.querySelector('.h3-loi'), n = bai.buoc.length; v.querySelector('.h3-bt b').textContent = i ? `Bước ${i} / ${n-1}` : 'Quan sát'; o.innerHTML = bai.buoc[i].t; ui.math(o);
  v.querySelectorAll('.h3-cham i').forEach((c,j)=>c.classList.toggle('on',j<=i)); v.querySelector('[data-h3b="-1"]').disabled = !i; v.querySelector('[data-h3b="1"]').textContent = i===n-1 ? 'Xem lại từ đầu' : i ? 'Bước tiếp' : 'Xem lời giải';
}
function hienSo(){
  const p = K().p; for(const t of bai.ts){ const i = v.querySelector(`[data-ts="${t.k}"]`), c = so(p[t.k], t.buoc<.1?2:1)+(t.dv ? (/^[%°]$/.test(t.dv)?'':' ')+t.dv : ''); if(+i.value!==p[t.k]) i.value = p[t.k]; i.style.setProperty('--di',(p[t.k]-t.tu)/(t.den-t.tu)*100+'%'); const o = v.querySelector(`[data-so="${t.k}"]`); if(o.textContent!==c){ o.textContent = c; i.setAttribute('aria-valuetext',c); } }
  const kq = bai.kq(p).map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join(''), d = v.querySelector('.h3-kq'); if(d.kq!==kq) d.innerHTML = d.kq = kq;
  if(bai.dothi) doThi(p);
}
function doThi(p){
  const g = bai.dothi, o = v.querySelector('.h3-dt'), W = 320, H = 150, L = 10, D = 24, T = 14; let d = o.d;
  if(!d){ const ds = Array.from({length:81},(_,i)=>{ const x = g.tu+(g.den-g.tu)*i/80; return [x,g.f(x)]; }), y = ds.map(q=>q[1]), a = Math.min(...y), b = Math.max(...y); d = o.d = {X:x=>L+(x-g.tu)/(g.den-g.tu)*(W-2*L), Y:z=>H-D-(z-a)/(b-a)*(H-D-T)};
    o.innerHTML = `<div class="meta">${g.ten}</div><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Đồ thị ${g.ten}"><path class="truc" d="M${L} ${H-D}H${W-L}"/><path class="duong" d="M${ds.map(q=>d.X(q[0]).toFixed(1)+' '+d.Y(q[1]).toFixed(1)).join('L')}"/>${g.moc.map(([x,z,t])=>`<path class="moc" d="M${d.X(x)} ${d.Y(z)}V${H-D}"/><text x="${d.X(x)}" y="${H-7}" text-anchor="middle">${t}</text>`).join('')}<circle r="6"/></svg>`; }
  const c = o.querySelector('circle'), x = p[g.k]; c.setAttribute('cx',d.X(x)); c.setAttribute('cy',d.Y(g.f(x)));
}
// Mỗi nhịp vẽ: thanh số đang tự chạy
function nhip(dt){
  let co = false; const p = khung.p;
  if(tuChay){ let con = false; for(const k in tuChay){ const q = tuChay[k]; q.t = Math.min(1,q.t+dt/q.giay); const e = q.t*q.t*(3-2*q.t); p[k] = q.t<1 ? q.tu+(q.den-q.tu)*e : q.den; if(q.t<1) con = true; } if(!con) tuChay = null; co = true; }
  if(chay){ const t = bai.ts.find(x=>x.k===chay.k), d = (t.den-t.tu)/t.chay*dt; chay.x += d; if(chay.x>=t.den){ chay.x = t.den; p[t.k] = t.den; dungChay(); } else p[t.k] = Math.round(chay.x/t.buoc)*t.buoc; if(t.buoc>=1) p[t.k] = Math.round(p[t.k]); co = true; }
  if(co) hienSo(); return co;
}
function dungChay(){ if(!chay) return; const b = v.querySelector(`[data-h3chay="${chay.k}"]`); chay = null; if(b){ b.innerHTML = IC.chay; b.setAttribute('aria-label','Tự chạy'); } }
function denBuoc(i){
  dungChay(); if(khung) khung.khiCham(); const b = bai.buoc[i], k = K();
  if(b.p){ if(khung && !khung.nhe()){ tuChay = {}; for(const q in b.p) if(k.p[q]!==b.p[q]) tuChay[q] = {tu:k.p[q], den:b.p[q], t:0, giay:1.1}; } else Object.assign(k.p,b.p); }
  if(khung) khung.sangBuoc(i); else k.buoc = i; hienBuoc(i); hienSo();
  // Trên điện thoại: đưa lời giải lên ngay dưới hình
  if(innerWidth<1000 && !ar){ const y = v.querySelector('.h3-buoc').getBoundingClientRect().top - v.querySelector('.h3-san').getBoundingClientRect().bottom - 10; if(y>4 || y<-4) scrollBy({top:y, behavior:khung&&khung.nhe()?'auto':'smooth'}); }
}

/* ---------- Camera: hình 3D nằm trên khung cảnh thật ----------
   ar: {vd: thẻ video, s: luồng camera, truoc: camera trước, tay: phần nhận bàn tay}. Hình camera chỉ hiện trên máy, không lưu, không gửi. */
let ar = null, luot = 0;
const dungLuong = s => s && s.getTracks().forEach(t=>t.stop());
const trongApp = /FBAN|FBAV|FB_IAB|Zalo|Instagram|Line\//i.test(navigator.userAgent);
async function moCam(){
  const l = ++luot, cu = ar, truoc = cu ? cu.truoc : !matchMedia('(pointer:coarse)').matches;   // điện thoại: camera sau; máy tính: camera trước
  if(cu) dungLuong(cu.s);
  let s; try{
    if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error('khong ho tro');
    s = await navigator.mediaDevices.getUserMedia({audio:false, video:{facingMode:truoc?'user':'environment', width:{ideal:1280}, height:{ideal:720}, frameRate:{ideal:30}}});
  }catch(e){ if(l!==luot) return; console.warn(e);
    ui.toast(e.name==='NotAllowedError' ? 'Web chưa được phép dùng camera. Em bật quyền Máy ảnh cho trang này rồi bấm lại nha.' : e.name==='NotReadableError' ? 'Camera đang được ứng dụng khác dùng. Em tắt ứng dụng đó rồi thử lại.' : trongApp ? 'Ứng dụng này không cho web mở camera. Em mở trang bằng Chrome hoặc Safari nha.' : 'Web không mở được camera trên máy này.');
    if(cu) dongCam(); return; }
  if(l!==luot || !v || !v.offsetParent){ dungLuong(s); return; }   // đã rời mục trong lúc chờ cấp quyền
  if(!ar){ const vd = document.createElement('video'); vd.playsInline = vd.muted = vd.autoplay = true; vd.setAttribute('playsinline',''); ar = {vd}; }
  ar.s = s; ar.truoc = truoc; ar.vd.srcObject = s; ar.vd.classList.toggle('guong',truoc);
  s.getVideoTracks()[0].addEventListener('ended', ()=>{ if(ar && ar.s===s && !document.hidden) dongCam(); });
  if(!bai) ui.mo(H3.BAI[1].id); else if(!v.querySelector('.h3-san video')){ v.querySelector('.h3-ben').dataset.tab = 'chon'; ganCam(); } else ar.vd.play().catch(()=>{});
}
// Gắn camera vào bài đang mở (đổi hình thì camera vẫn chạy tiếp)
function ganCam(){
  const san = v.querySelector('.h3-san'); document.body.classList.add('h3-day','h3-ar'); san.prepend(ar.vd); ar.vd.play().catch(()=>{});
  san.insertAdjacentHTML('beforeend', `<div class="h3-dk"><button data-h3tat aria-label="Tắt camera">${DONG}</button><button data-h3lat aria-label="Đổi camera trước, sau">${DOI}</button><button data-h3tay aria-pressed="${!!ar.tay}" aria-label="Điều khiển bằng tay">${TAY}<span>Dùng tay</span></button></div><div class="h3-tn" role="status"></div><i class="h3-ngon" hidden></i>`);
  const c = v.querySelector('.h3-chon'); c.innerHTML = H3.BAI.map(b=>`<button data-h3="${b.id}" aria-pressed="${b===bai}"><canvas data-anh="${b.id}" aria-hidden="true"></canvas><span>${esc(b.ten)}</span></button>`).join('');
  const t = c.querySelector('[aria-pressed=true]'); c.scrollLeft = ar.cuon!==undefined ? ar.cuon : t.offsetLeft-20; c.onscroll = () => { if(ar) ar.cuon = c.scrollLeft; }; chupAnh();
  if(khung){ khung.toi = khung.ar = true; khung.doi = true; khung.cam.k *= .86; } canBang();
  if(ar.tay) noi(ar.tay.san ? HUONG : 'Đang tải phần nhận bàn tay…'); else if(!ar.daNoi){ ar.daNoi = true; noi('Một ngón xoay, hai ngón phóng to và dời hình. Hình camera chỉ hiện trên máy em.'); setTimeout(()=>{ if(ar && !ar.tay) noi(''); },6000); }
}
const noi = t => { const o = v.querySelector('.h3-tn'); if(o) o.textContent = t; };
// Nâng hình lên phần trống phía trên bảng điều khiển
function canBang(){ const b = v.querySelector('.h3-ben'); b.querySelectorAll('[data-h3tab]').forEach(x=>x.setAttribute('aria-pressed',b.dataset.tab===x.dataset.h3tab)); if(!khung) return; khung.lech = ar ? (innerWidth<1000 ? b.offsetHeight-50 : Math.min(b.offsetHeight,160)) : 40; khung.goi(); }
function tatCam(){ luot++; if(!ar) return; tatTay(); dungLuong(ar.s); ar.vd.srcObject = null; ar.vd.remove(); ar = null; document.body.classList.remove('h3-ar','h3-day'); }
function dongCam(){ tatCam(); if(!bai) return; v.querySelectorAll('.h3-dk,.h3-tn,.h3-ngon').forEach(x=>x.remove()); v.querySelector('.h3-chon').innerHTML = ''; v.querySelector('[data-h3to]').innerHTML = IC.to; if(khung){ khung.ar = false; khung.toi = toi(); khung.doiCho = [0,0]; khung.doi = true; khung.nhin({k:1, ...bai.cam, ...bai.buoc[khung.buoc].cam}); } canBang(); }
// Chuyển sang app khác thì nhả camera, quay lại thì mở tiếp
document.addEventListener('visibilitychange', ()=>{ if(!ar) return; if(document.hidden) dungLuong(ar.s); else moCam(); });

/* Dùng tay: chụm ngón cái với ngón trỏ rồi di chuyển để xoay, đưa tay lại gần để phóng to. Bộ nhận bàn tay (khoảng 17 MB) chỉ tải khi em bật, chạy ở luồng riêng (tay.js). */
const HUONG = 'Chụm ngón cái với ngón trỏ rồi di tay để xoay. Chụm và đưa tay lại gần camera để phóng to.';
function batTay(){
  if(ar.tay){ tatTay(); noi(''); return; }
  if(!window.Worker || !window.createImageBitmap){ noi('Máy này chưa dùng được phần nhận bàn tay. Em xoay bằng ngón tay trên màn hình nha.'); return; }
  const G = (/\.web\.app$/.test(location.hostname) ? 'https://crushtoan.github.io' : location.origin)+'/vendor/mediapipe/', w = new Worker('/hinh3d/tay.js?'+(ui.ban||'')), T = ar.tay = {w, san:false, ban:false, chum:false, mat:0};
  v.querySelector('[data-h3tay]').setAttribute('aria-pressed','true'); noi('Đang tải phần nhận bàn tay, lần đầu hơi lâu (khoảng 17 MB)…');
  const hong = () => { if(ar && ar.tay===T){ tatTay(); noi('Chưa bật được phần dùng tay. Em xoay bằng ngón tay trên màn hình nha.'); } };
  w.onerror = hong; w.onmessage = e => { if(!ar || ar.tay!==T) return; const d = e.data; if(d.loi){ console.warn(d.loi); hong(); } else if(d.san){ T.san = true; noi(HUONG); T.hen = setInterval(()=>guiAnh(T),55); } else { T.ban = false; nhanTay(T,d.tay); } };
  w.postMessage({mo:G});
}
function tatTay(){ const T = ar && ar.tay; if(!T) return; clearInterval(T.hen); T.w.terminate(); ar.tay = null; const b = v.querySelector('[data-h3tay]'), n = v.querySelector('.h3-ngon'); if(b) b.setAttribute('aria-pressed','false'); if(n) n.hidden = true; }
// Mỗi lần chỉ gửi một ảnh nhỏ, xử lý xong mới gửi ảnh sau
async function guiAnh(T){
  const d = ar && ar.vd; if(T.ban || !d || !d.videoWidth || document.hidden) return; T.ban = true;
  const W = 320, H = Math.round(W*d.videoHeight/d.videoWidth);
  try{ if(!T.cv){ T.cv = document.createElement('canvas'); } if(T.cv.width!==W || T.cv.height!==H){ T.cv.width = W; T.cv.height = H; } T.cv.getContext('2d').drawImage(d,0,0,W,H); const a = await createImageBitmap(T.cv); if(!ar || ar.tay!==T){ a.close(); return; } T.w.postMessage({anh:a, t:performance.now()}, [a]); }catch(e){ T.ban = false; }
}
function nhanTay(T, h){
  const n = v.querySelector('.h3-ngon'); if(!n || !khung) return;
  if(!h){ if(++T.mat>3){ n.hidden = true; T.chum = false; T.p = null; } return; } T.mat = 0;
  const d = ar.vd, W = d.clientWidth, H = d.clientHeight, t = Math.max(W/d.videoWidth, H/d.videoHeight), x = (((ar.truoc?1-h.x:h.x)-.5)*d.videoWidth*t)+W/2, y = (h.y-.5)*d.videoHeight*t+H/2;
  const p = T.p, q = p ? {x:p.x+(x-p.x)*.6, y:p.y+(y-p.y)*.6, l:p.l+(h.l-p.l)*.35} : {x,y,l:h.l};   // làm mượt cho đỡ rung
  const chum = T.chum ? h.c<.5 : h.c<.32;
  if(chum && T.chum){ const c = khung.dich || khung.cam, dx = q.x-p.x, dy = q.y-p.y; if(Math.hypot(dx,dy)>.6 || Math.abs(q.l/p.l-1)>.008){ const e = (khung.coDat?3:-60)*Math.PI/180; khung.dich = {az:c.az-dx*.011, el:H3.kep(c.el+dy*.011,e,1.565), k:H3.kep(c.k*Math.pow(q.l/p.l,1.3),.4,4)}; khung.toc = 14; khung.goi(); } }
  T.chum = chum; T.p = q; n.hidden = false; n.classList.toggle('giu',chum); n.style.transform = `translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px)`;
}
function bam(e){
  const t = e.target.closest('button'); if(!t || !v.contains(t)) return; const d = t.dataset;
  if('h3cam' in d) moCam();
  else if('h3tab' in d){ const o = v.querySelector('.h3-ben'); o.dataset.tab = o.dataset.tab===d.h3tab ? '' : d.h3tab; canBang(); }
  else if('h3tat' in d) dongCam();
  else if('h3lat' in d){ ar.truoc = !ar.truoc; moCam(); }
  else if('h3tay' in d) batTay();
  else if('h3lop' in d){ lop = +d.h3lop; danhSach(); }
  else if('h3tt' in d){ tt = !tt; danhSach(); }
  else if('h3' in d) ui.mo(d.h3);
  else if('h3ve' in d) ui.mo('');
  else if('h3b' in d){ const k = K(), n = bai.buoc.length; denBuoc(d.h3b==='-1' ? Math.max(0,k.buoc-1) : (k.buoc+1)%n); }
  else if(!khung) return;
  else if('h3chay' in d){ const dang = chay && chay.k===d.h3chay; dungChay(); tuChay = null; if(!dang){ const q = bai.ts.find(x=>x.k===d.h3chay), x = khung.p[q.k]; chay = {k:q.k, x:x>=q.den-q.buoc/2?q.tu:x}; t.innerHTML = IC.dung; t.setAttribute('aria-label','Dừng'); khung.goi(); } }
  else if('h3goc' in d) khung.nhin({tren:{az:-90,el:89.5,k:1}, truoc:{az:-90,el:khung.coDat?4:0,k:1}, ben:{az:0,el:khung.coDat?4:0,k:1}}[d.h3goc]);
  else if('h3lai' in d) khung.doiCho = [0,0], khung.nhin({k:1, ...bai.cam});
  else if('h3dac' in d){ khung.dac = !khung.dac; t.setAttribute('aria-pressed',khung.dac); khung.goi(); }
  else if('h3ten' in d){ khung.hienTen = !khung.hienTen; t.setAttribute('aria-pressed',khung.hienTen); khung.doi = true; khung.goi(); }
  else if('h3to' in d){ const b = document.body.classList.toggle('h3-day'); t.innerHTML = b?IC.nho:IC.to; t.setAttribute('aria-label',b?'Thu hình lại':'Mở rộng hình'); khung.goi(); }
}
function keo(e){ const k = e.target.dataset.ts; if(!k) return; dungChay(); if(tuChay) delete tuChay[k]; K().p[k] = +e.target.value; hienSo(); if(khung){ khung.doi = true; khung.goi(); } }
addEventListener('keydown', e=>{ if(e.key==='Escape' && ar) dongCam(); else if(e.key==='Escape' && document.body.classList.contains('h3-day')) v.querySelector('[data-h3to]').click(); });
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', ()=>{ if(khung){ khung.toi = toi() || !!ar; khung.doi = true; khung.goi(); } else if(v && v.querySelector('.h3-luoi') && v.offsetParent) chupAnh(); });
globalThis.Hinh3D = {
  co: id => H3.BAI.some(b=>b.id===id),
  mo(o, id, u){ ui = u; if(v!==o){ v = o; v.addEventListener('click',bam); v.addEventListener('input',keo); } const b = H3.BAI.find(x=>x.id===id); if(b){ if(bai!==b) xem(b); else if(khung) khung.goi(); } else danhSach(); },
  roi(){ tatCam(); dungChay(); document.body.classList.remove('h3-day'); }, get khung(){ return khung; }
};
})();
