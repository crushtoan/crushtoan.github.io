/* Giao diện mục "Hình không gian 3D": danh sách bài và trang xem một bài. Hình vẽ ở khung.js, nội dung ở bai.js. */
(() => {
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const I = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC = { lui:I('<path d="M15 5l-7 7 7 7"/>'), chay:I('<path d="M8 5v14l11-7z" fill="currentColor"/>'), dung:I('<path d="M8 5v14M16 5v14" stroke-width="3.4"/>'),
  to:I('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'), nho:I('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'), ve:I('<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/>') };
const so = H3.so; let ui = null, v = null, khung = null, bai = null, lop = 0, tt = false, chay = null, tuChay = null, daXoay = false; const anh = new Map();
const toi = () => { const c = getComputedStyle(document.body).color.match(/[\d.]+/g); return c ? +c[0]>128 : false; };
const loc = () => H3.BAI.filter(b=>(!lop||b.lop===lop) && (!tt||b.tt));

/* ---------- Danh sách ---------- */
function danhSach(){
  dong();
  v.innerHTML = `<div class="h3-dau"><h1>Hình không gian 3D</h1><p class="muted">Xoay hình, kéo thanh số, xem lời giải từng bước.</p>
    <div class="chips" role="group" aria-label="Lọc bài">${[[0,'Tất cả'],[11,'Lớp 11'],[12,'Lớp 12']].map(([k,t])=>`<button class="chip" data-h3lop="${k}" aria-pressed="${lop===k}">${t}</button>`).join('')}<button class="chip" data-h3tt aria-pressed="${tt}">Bài thực tế</button></div></div>
    <div class="h3-luoi">${loc().map(b=>`<button class="card h3-the" data-h3="${b.id}"><canvas data-anh="${b.id}" aria-hidden="true"></canvas><span class="nm">${esc(b.ten)}</span><span class="meta">Lớp ${b.lop}, bài ${b.sgk}${b.tt?' · Thực tế':''}</span></button>`).join('')}</div>`;
  chupAnh();
}
// Ảnh nhỏ do chính khung 3D vẽ, mỗi nhịp một ảnh cho khỏi giật, vẽ rồi thì giữ lại
let chup = null;
function chupAnh(){
  const dark = toi(), o = [...v.querySelectorAll('canvas[data-anh]')];
  const dan = (c,k) => { c.width = k.width; c.height = k.height; c.getContext('2d').drawImage(k,0,0); };
  const cho = o.filter(c=>{ const k = anh.get(c.dataset.anh+dark); if(k) dan(c,k); return !k; }); if(!cho.length) return;
  if(chup) chup.huy = true; const viec = chup = {}; let K; try{ K = new H3.Khung(document.createElement('canvas'), {tinh:true}); }catch(e){ return; } K.toi = dark; K.ti = 1.5; K.tiNet = .8;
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
     <div class="h3-nut"><button data-h3to aria-label="Mở rộng hình">${IC.to}</button><button data-h3lai aria-label="Về góc nhìn ban đầu">${IC.ve}</button></div>
     <div class="h3-goc"><button data-h3goc="tren">Từ trên</button><button data-h3goc="truoc">Trước</button><button data-h3goc="ben">Bên</button><button data-h3dac aria-pressed="false">Khối đặc</button><button data-h3ten aria-pressed="true">Tên điểm</button></div>
     ${daXoay?'':'<div class="h3-goi">Kéo để xoay, chụm hai ngón để phóng to</div>'}</div>
   <div class="h3-ben"><div class="card h3-mo">${b.mo}</div>
     <div class="card h3-buoc"><div class="h3-bt"><b></b><span class="h3-cham" aria-hidden="true">${b.buoc.map(()=>'<i></i>').join('')}</span></div><div class="row"><button class="btn plain" data-h3b="-1">Lùi</button><button class="btn" data-h3b="1">Bước tiếp</button></div><div class="h3-loi" aria-live="polite"></div></div>
     <div class="card h3-so"><h2>Kéo để thay đổi</h2>${b.ts.map(t=>`<div class="h3-ts"><label for="h3-${t.k}">${esc(t.ten)}</label><output data-so="${t.k}"></output>${t.chay?`<button class="h3-chay" data-h3chay="${t.k}" aria-label="Tự chạy">${IC.chay}</button>`:''}<input type="range" id="h3-${t.k}" data-ts="${t.k}" min="${t.tu}" max="${t.den}" step="${t.buoc}"></div>`).join('')}
       <dl class="h3-kq"></dl>${b.dothi?'<div class="h3-dt"></div>':''}</div>
     <button class="card h3-sau" data-h3="${sau.id}"><span class="meta">Bài tiếp theo</span><span class="nm">${esc(sau.ten)}</span></button></div></div>`;
  ui.math(v.querySelector('.h3-mo'));
  const cv = v.querySelector('.h3-san canvas');
  try{ khung = new H3.Khung(cv, {lop:v.querySelector('.h3-chu')}); }catch(e){ console.warn(e); v.querySelector('.h3-san').innerHTML = '<p class="h3-loi3d">Trình duyệt này chưa mở được hình 3D. Em thử mở bằng Chrome hoặc Safari bản mới nha.</p>'; khung = null; }
  const p = dauTS(b); Object.assign(p, b.buoc[0].p);
  if(khung){ khung.toi = toi(); khung.moiNhip = nhip; khung.khiCham = () => { daXoay = true; const g = v.querySelector('.h3-goi'); if(g) g.remove(); }; khung.mo(b,p,0); ro = new ResizeObserver(()=>khung&&khung.goi()); ro.observe(cv); }
  else khungSo = {p, buoc:0};
  hienBuoc(0); hienSo();
}
let ro = null, khungSo = null; const K = () => khung || khungSo;
function dong(){ if(ro){ ro.disconnect(); ro = null; } if(khung) khung.dong(); khung = null; khungSo = null; chay = tuChay = null; bai = null; document.body.classList.remove('h3-day'); if(chup) chup.huy = true; }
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
  if(innerWidth<1000){ const y = v.querySelector('.h3-buoc').getBoundingClientRect().top - v.querySelector('.h3-san').getBoundingClientRect().bottom - 10; if(y>4 || y<-4) scrollBy({top:y, behavior:khung&&khung.nhe()?'auto':'smooth'}); }
}
function bam(e){
  const t = e.target.closest('button'); if(!t || !v.contains(t)) return; const d = t.dataset;
  if('h3lop' in d){ lop = +d.h3lop; danhSach(); }
  else if('h3tt' in d){ tt = !tt; danhSach(); }
  else if('h3' in d) ui.mo(d.h3);
  else if('h3ve' in d) ui.mo('');
  else if('h3b' in d){ const k = K(), n = bai.buoc.length; denBuoc(d.h3b==='-1' ? Math.max(0,k.buoc-1) : (k.buoc+1)%n); }
  else if(!khung) return;
  else if('h3chay' in d){ const dang = chay && chay.k===d.h3chay; dungChay(); tuChay = null; if(!dang){ const q = bai.ts.find(x=>x.k===d.h3chay), x = khung.p[q.k]; chay = {k:q.k, x:x>=q.den-q.buoc/2?q.tu:x}; t.innerHTML = IC.dung; t.setAttribute('aria-label','Dừng'); khung.goi(); } }
  else if('h3goc' in d) khung.nhin({tren:{az:-90,el:89.5,k:1}, truoc:{az:-90,el:khung.coDat?4:0,k:1}, ben:{az:0,el:khung.coDat?4:0,k:1}}[d.h3goc]);
  else if('h3lai' in d) khung.nhin({k:1, ...bai.cam});
  else if('h3dac' in d){ khung.dac = !khung.dac; t.setAttribute('aria-pressed',khung.dac); khung.goi(); }
  else if('h3ten' in d){ khung.hienTen = !khung.hienTen; t.setAttribute('aria-pressed',khung.hienTen); khung.doi = true; khung.goi(); }
  else if('h3to' in d){ const b = document.body.classList.toggle('h3-day'); t.innerHTML = b?IC.nho:IC.to; t.setAttribute('aria-label',b?'Thu hình lại':'Mở rộng hình'); khung.goi(); }
}
function keo(e){ const k = e.target.dataset.ts; if(!k) return; dungChay(); if(tuChay) delete tuChay[k]; K().p[k] = +e.target.value; hienSo(); if(khung){ khung.doi = true; khung.goi(); } }
addEventListener('keydown', e=>{ if(e.key==='Escape' && document.body.classList.contains('h3-day')) v.querySelector('[data-h3to]').click(); });
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', ()=>{ if(khung){ khung.toi = toi(); khung.doi = true; khung.goi(); } else if(v && v.querySelector('.h3-luoi') && v.offsetParent) chupAnh(); });
globalThis.Hinh3D = {
  co: id => H3.BAI.some(b=>b.id===id),
  mo(o, id, u){ ui = u; if(v!==o){ v = o; v.addEventListener('click',bam); v.addEventListener('input',keo); } const b = H3.BAI.find(x=>x.id===id); if(b){ if(bai!==b) xem(b); else if(khung) khung.goi(); } else danhSach(); },
  roi(){ dungChay(); document.body.classList.remove('h3-day'); }, get khung(){ return khung; }
};
})();
