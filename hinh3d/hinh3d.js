/* Giao diện mục "Hình không gian 3D": danh sách bài và trang xem một bài. Hình vẽ ở khung.js, nội dung ở bai.js. */
(() => {
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const I = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC = { lui:I('<path d="M15 5l-7 7 7 7"/>'), chay:I('<path d="M8 5v14l11-7z" fill="currentColor"/>'), dung:I('<path d="M8 5v14M16 5v14" stroke-width="3.4"/>'),
  to:I('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'), nho:I('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'), ve:I('<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/>') };
const so = H3.so; const CAM = I('<path d="M4 7h3.5L9 4.5h6L16.5 7H20a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 19H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 7z"/><circle cx="12" cy="12.8" r="3.6"/>'), DOI = I('<path d="M4 10a8 8 0 0 1 14-4l2 2M20 4v4h-4M20 14a8 8 0 0 1-14 4l-2-2M4 20v-4h4"/>'), TAY = I('<path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11M11 10.5V4a1.5 1.5 0 0 1 3 0v6.5M14 11V5.5a1.5 1.5 0 0 1 3 0V14c0 4-2 7-6 7-3 0-4.5-1.5-6-4l-2-3.5a1.4 1.4 0 0 1 2.4-1.5L8 14.5"/>'), BUT = I('<path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 3L8 18.5 4 20zM14.5 6l3.5 3.5"/>'), MIC = I('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>'), DONG = I('<path d="M6 6l12 12M18 6 6 18"/>');
let ui = null, v = null, khung = null, bai = null, lop = 0, tt = false, chay = null, tuChay = null, daXoay = false; const anh = new Map();
const toi = () => { const c = getComputedStyle(document.body).color.match(/[\d.]+/g); return c ? +c[0]>128 : false; };
const loc = () => H3.BAI.filter(b=>(!lop||b.lop===lop) && (!tt||b.tt));

/* ---------- Danh sách ---------- */
function danhSach(){
  tatCam(); dong();
  v.innerHTML = `<div class="h3-dau"><h1>Hình không gian 3D</h1><p class="muted">Xoay hình, kéo thanh số, xem lời giải từng bước.</p>
    <button class="btn h3-mocam" data-h3cam>${CAM}Mở camera, đặt hình vào chỗ em ngồi</button>
    <button class="card h3-tv" data-h3="tu-ve">${BUT}<span><span class="nm">Tự vẽ hình theo ý em</span><span class="meta">Gõ hoặc nói đề bài, web dựng hình đúng số đo</span></span></button>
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
  dong(); bai = b; const ds = H3.BAI, sau = ds[(ds.indexOf(b)+1)%ds.length], tv = b===TV;
  v.innerHTML = `<div class="h3-xem"><div class="h3-tren"><button class="ib" data-h3ve aria-label="Về danh sách">${IC.lui}</button><div><h1>${esc(b.ten)}</h1><div class="meta">${tv?'Gõ hoặc nói, kéo số để đổi hình':`Toán ${b.lop} KNTT, bài ${b.sgk}${b.tt?' · Bài thực tế':''}`}</div></div></div>
   <div class="h3-san"><canvas tabindex="0" role="img" aria-label="Hình 3D: ${esc(b.ten)}. Dùng phím mũi tên để xoay, phím cộng trừ để phóng to, thu nhỏ."></canvas><div class="h3-chu" aria-hidden="true"></div>
     <button class="h3-cam" data-h3cam>${CAM}Camera</button><div class="h3-nut"><button data-h3to aria-label="Mở rộng hình">${IC.to}</button><button data-h3lai aria-label="Về góc nhìn ban đầu">${IC.ve}</button></div>
     <div class="h3-goc"><button data-h3goc="tren">Từ trên</button><button data-h3goc="truoc">Trước</button><button data-h3goc="ben">Bên</button><button data-h3dac aria-pressed="false">Khối đặc</button><button data-h3ten aria-pressed="true">Tên điểm</button></div>
     ${daXoay?'':'<div class="h3-goi">Kéo để xoay, chụm hai ngón để phóng to</div>'}</div>
   <div class="h3-ben${tv?' h3-tvb':''}" data-tab="${tv?'lenh':'chon'}"><div class="h3-tab" role="group" aria-label="Bảng bên dưới">${[['chon','Chọn hình'],...(tv?[['lenh','Nói, gõ'],['so','Số đo']]:[['so','Kéo số'],['buoc','Lời giải']])].map(([k,t])=>`<button data-h3tab="${k}" aria-pressed="${k===(tv?'lenh':'chon')}">${t}</button>`).join('')}</div><div class="h3-chon"></div>${tv?`<div class="card h3-mo">${khungLenh()}</div><div class="card h3-so"></div>`:`<div class="card h3-mo">${b.mo}</div>
     <div class="card h3-buoc"><div class="h3-bt"><b></b><span class="h3-cham" aria-hidden="true">${b.buoc.map(()=>'<i></i>').join('')}</span></div><div class="row"><button class="btn plain" data-h3b="-1">Lùi</button><button class="btn" data-h3b="1">Bước tiếp</button></div><div class="h3-loi" aria-live="polite"></div></div>
     <div class="card h3-so"><h2>Kéo để thay đổi</h2>${thanhKeo(b)}
       <dl class="h3-kq"></dl>${b.dothi?'<div class="h3-dt"></div>':''}</div>
     <button class="card h3-sau" data-h3="${sau.id}"><span class="meta">Bài tiếp theo</span><span class="nm">${esc(sau.ten)}</span></button>`}</div></div>`;
  if(!tv) ui.math(v.querySelector('.h3-mo'));
  const cv = v.querySelector('.h3-san canvas');
  try{ khung = new H3.Khung(cv, {lop:v.querySelector('.h3-chu')}); }catch(e){ console.warn(e); v.querySelector('.h3-san').innerHTML = '<p class="h3-loi3d">Trình duyệt này chưa mở được hình 3D. Em thử mở bằng Chrome hoặc Safari bản mới nha.</p>'; khung = null; }
  const p = dauTS(b); Object.assign(p, b.buoc[0].p); if(tv){ v.querySelector('.h3-o').value = cau; v.querySelector('.h3-o').onkeydown = e => { if(e.key==='Enter' && !e.shiftKey && !e.isComposing){ e.preventDefault(); veCau(); } }; }
  if(khung){ khung.toi = toi() || !!ar; khung.moiNhip = nhip; khung.khiCham = () => { daXoay = true; const g = v.querySelector('.h3-goi'); if(g) g.remove(); }; khung.mo(b,p,0); ro = new ResizeObserver(()=>khung&&khung.goi()); ro.observe(cv); }
  else khungSo = {p, buoc:0};
  if(tv){ if(ar) ganCam(); veCau(true); return; }
  hienBuoc(0); hienSo(); if(ar) ganCam();
}
const thanhKeo = b => b.ts.map(t=>`<div class="h3-ts"><label for="h3-${t.k}">${esc(t.ten)}</label><output data-so="${t.k}"></output>${t.chay?`<button class="h3-chay" data-h3chay="${t.k}" aria-label="Tự chạy">${IC.chay}</button>`:''}<input type="range" id="h3-${t.k}" data-ts="${t.k}" min="${t.tu}" max="${t.den}" step="${t.buoc}"></div>`).join('');
let ro = null, khungSo = null; const K = () => khung || khungSo;
function dong(){ thoiNghe(); if(ro){ ro.disconnect(); ro = null; } if(khung) khung.dong(); khung = null; khungSo = null; chay = tuChay = null; bai = null; if(!ar) document.body.classList.remove('h3-day'); if(chup) chup.huy = true; }
function hienBuoc(i){
  const o = v.querySelector('.h3-loi'), n = bai.buoc.length; v.querySelector('.h3-bt b').textContent = i ? `Bước ${i} / ${n-1}` : 'Quan sát'; o.innerHTML = bai.buoc[i].t; ui.math(o);
  v.querySelectorAll('.h3-cham i').forEach((c,j)=>c.classList.toggle('on',j<=i)); v.querySelector('[data-h3b="-1"]').disabled = !i; v.querySelector('[data-h3b="1"]').textContent = i===n-1 ? 'Xem lại từ đầu' : i ? 'Bước tiếp' : 'Xem lời giải';
}
function hienSo(){
  const p = K().p; for(const t of bai.ts){ const i = v.querySelector(`[data-ts="${t.k}"]`), c = t.hien ? t.hien(p[t.k]) : so(p[t.k], t.buoc<.1?2:1)+(t.dv ? (/^[%°]$/.test(t.dv)?'':' ')+t.dv : ''); if(+i.value!==p[t.k]) i.value = p[t.k]; i.style.setProperty('--di',(p[t.k]-t.tu)/(t.den-t.tu)*100+'%'); const o = v.querySelector(`[data-so="${t.k}"]`); if(o.textContent!==c){ o.textContent = c; i.setAttribute('aria-valuetext',c); } }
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

/* ---------- Tự vẽ hình: gõ hoặc nói ----------
   Câu được đọc ngay trên máy (dung.js). Giọng nói do trình duyệt (Google, Apple) đổi thành chữ. Chỉ khi em bấm "Nhờ Crush" thì câu mới gửi đi. */
const KHOA = 'ocb_h3tv', MAU = [['Hình chóp','Hình chóp S.ABCD có đáy là hình vuông cạnh 4, SA vuông góc với đáy, SA = 5. M là trung điểm của SC. Tính khoảng cách từ A đến (SBD)'],['Chóp đều','Hình chóp tứ giác đều S.ABCD cạnh đáy a, góc giữa mặt bên và đáy bằng 60 độ'],['Lăng trụ',"Lăng trụ đứng ABC.A'B'C' có đáy là tam giác vuông cân tại A, AB = a, AA' = 2a. Tính góc giữa A'B và (ABC)"],['Mặt cắt',"Hình lập phương ABCD.A'B'C'D' cạnh 4, M là trung điểm của AB, N là trung điểm của B'C', mặt phẳng (MNC) cắt hình lập phương"],['Nón','Hình nón bán kính đáy 3, chiều cao 4, thiết diện qua trục'],['Oxyz','Trong không gian Oxyz cho A(1;2;3) và mặt phẳng (P): 2x - y + 2z - 3 = 0. Tính khoảng cách từ A đến (P)']];
let cau = ''; try{ cau = localStorage.getItem(KHOA)||''; }catch(e){}
let dung = null, dungCu = null, khoaDung = '', R0 = 1, langNghe = null;
// Hình đang vẽ theo số trên thanh kéo; số không dựng được hình thì giữ hình gần nhất
const tinhDung = p => { const k = JSON.stringify(p); if(k!==khoaDung){ khoaDung = k; dung = H3.dung(cau,p); if(!dung.loi){ dungCu = dung; TV.tam = dung.bai.tam; TV.R = Math.max(R0, dung.bai.R); } } return dung.loi ? dungCu : dung; };
const TV = {id:'tu-ve', ten:'Tự vẽ hình theo ý em', R:1, tam:[0,0,0], cam:{az:-60,el:20}, ts:[], buoc:[{t:''}], kq:p=>{ const d = cau && tinhDung(p); return d ? dung.loi ? [['Số này không dựng được hình','']] : d.kq : []; }, ve(g,p){ const d = cau && tinhDung(p); if(d){ g.R = TV.R; d.bai.ve(g); } }};
const khungLenh = () => `<label for="h3-o">Em muốn vẽ hình gì?</label><textarea id="h3-o" class="h3-o" rows="3" maxlength="1500" enterkeyhint="go" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="Ví dụ: hình chóp S.ABCD đáy hình vuông cạnh 4, SA vuông góc với đáy, SA = 5"></textarea>
  <div class="row h3-lenh"><button class="btn plain" data-h3noi aria-pressed="false">${MIC}<span>Nói</span></button><button class="btn" data-h3ve3>Vẽ hình</button></div><div class="h3-bao" role="status"></div>
  <div class="h3-mau" role="group" aria-label="Câu mẫu">${MAU.map((m,i)=>`<button class="chip" data-h3mau="${i}">${m[0]}</button>`).join('')}<button class="chip" data-h3xoa>Xoá hết</button></div>
  <p class="meta">Muốn vẽ thêm thì nói hoặc gõ tiếp, ví dụ "nối AC", "N là trung điểm của SB". Khi em bấm Nói, trình duyệt (Google hoặc Apple) đổi giọng nói thành chữ, web không lưu giọng của em.</p>`;
const LOI = {trong:'Web chưa nhận ra hình nào trong câu này. Em bắt đầu bằng tên hình nha, ví dụ "hình chóp S.ABCD", "hình lập phương cạnh 4".', cut:'Web chưa vẽ được hình chóp cụt và hình nón cụt.', 'tam-giac':'Số đo này không tạo thành tam giác. Em xem lại độ dài các cạnh nha.', day:'Số đo của đáy chưa hợp lí. Em xem lại nha.', 'canh-ben':'Cạnh bên này ngắn quá, không dựng được hình. Em xem lại số đo nha.', tron:'Số đo này không dựng được hình. Em xem lại nha.', hong:'Câu này web chưa dựng được. Em thử viết ngắn lại nha.'};
function veCau(dau){
  const o = v.querySelector('.h3-o'), bao = v.querySelector('.h3-bao'), moi = o.value.trim(); if(!dau) o.blur();
  const d = moi ? H3.dung(moi) : null, ds = []; bao.textContent = '';
  if(d && d.loi && !dau) ds.push(['sai',LOI[d.loi]||LOI.hong]);
  if(!d || !d.loi){ const khac = moi!==cau || dau; cau = moi; khoaDung = ''; dung = dungCu = d; dungChay(); TV.ts = d ? d.bai.ts : []; if(d){ R0 = TV.R = d.bai.R; TV.tam = d.bai.tam; TV.cam = {...d.bai.cam, k:innerWidth<1000 && !ar ? .84 : 1}; }
    const p = dauTS(TV); if(khung){ khung.toi = toi() || !!ar; if(khac) khung.mo(TV,p,0); else { khung.p = p; khung.doi = true; khung.goi(); } if(ar) khung.cam.k *= .86; } else khungSo = {p, buoc:0};
    v.querySelector('.h3-so').innerHTML = `${TV.ts.length?'<h2>Kéo để thay đổi</h2>':''}${thanhKeo(TV)}<dl class="h3-kq"></dl>`; v.querySelector('.h3-so').hidden = !d; hienSo();
    try{ cau ? localStorage.setItem(KHOA,cau) : localStorage.removeItem(KHOA); }catch(e){} }
  if(d && !d.loi){ if(d.lech.length) ds.push(['sai','Chưa khớp với hình: '+d.lech.join('; ')+'. Em xem lại số đo nha.']); if(d.tuChon.length) ds.push(['', 'Câu chưa cho '+d.tuChon.join(', ')+' nên web tự chọn, kết quả tính theo số tự chọn đó.']); }
  if(d && d.chuaHieu.length && !d.loi) ds.push(['sai','Web chưa hiểu đoạn: '+d.chuaHieu.map(x=>`“${x}”`).join(', ')+'.']);
  if(d && d.hoi && !d.loi) ds.push(['','Web chỉ vẽ hình và tính số đo, phần câu hỏi trong đề em tự giải nha.']);
  for(const [k,t] of ds){ const e = document.createElement('p'); e.className = k; e.textContent = t; bao.append(e); }
  if(d && (d.loi && !/^(?:tam-giac|day|canh-ben|tron)$/.test(d.loi) || d.chuaHieu.length) && ui.hoiAI && ui.hoiAI() && !dau){ const b = document.createElement('button'); b.className = 'btn plain'; b.dataset.h3crush = ''; b.textContent = 'Nhờ Crush viết lại cho web hiểu'; bao.append(b); }
  canBang(); return d;
}
// Giọng nói
const mayNghe = window.SpeechRecognition || window.webkitSpeechRecognition, KHOI = /^ (?:(?:cho|ve|dung|em|toi|giup|mot|cai|moi|lai|trong|khong gian|voi|he|truc|hinh|khoi|mat) )*(?:chop|tu dien|lang tru|lap phuong|hop|non|tru|cau(?! (?:ngoai|noi))|oxyz) /;
function baoNoi(t, loi){ const o = v && v.querySelector('.h3-bao'); if(o){ o.textContent = ''; if(t){ const e = document.createElement('p'); e.className = loi?'sai':''; e.textContent = t; o.append(e); } canBang(); } }
function thoiNghe(){ const n = langNghe; langNghe = null; if(n) try{ n.abort(); }catch(e){} const b = v && v.querySelector('[data-h3noi]'); if(b){ b.setAttribute('aria-pressed','false'); b.lastElementChild.textContent = 'Nói'; } }
function nghe(){
  if(langNghe){ try{ langNghe.stop(); }catch(e){ thoiNghe(); } return; }
  if(!mayNghe){ baoNoi('Trình duyệt này chưa nghe được giọng nói. Em chạm vào ô chữ rồi bấm nút micro trên bàn phím, hoặc mở trang bằng Chrome, Safari nha.', 1); return; }
  const n = langNghe = new mayNghe(), o = v.querySelector('.h3-o'), truoc = o.value.trim(), b = v.querySelector('[data-h3noi]'); let chu = '', hong = '';
  n.lang = 'vi-VN'; n.interimResults = true; n.continuous = false; n.maxAlternatives = 1;
  const ghep = c => { const k = H3.tachCau(c).chuoi; return !truoc || KHOI.test(k) ? c : truoc.replace(/[\s,.;]+$/,'')+', '+c; };
  n.onresult = e => { if(langNghe!==n) return; chu = [...e.results].map(r=>r[0].transcript).join(' ').trim(); o.value = ghep(chu); };
  n.onerror = e => { hong = e.error; };
  n.onend = () => { if(langNghe!==n) return; thoiNghe(); if(chu){ const k = H3.tachCau(chu).chuoi.trim(); if(/^xoa (?:het|tat ca|hinh)$/.test(k)){ o.value = ''; veCau(); return; } if(/^(?:hoan tac|quay lai|xoa cau cuoi)$/.test(k)){ o.value = truoc.replace(/[,.;\n][^,.;\n]*$/,''); veCau(); return; } veCau(); return; }
    o.value = truoc; baoNoi(hong==='not-allowed'||hong==='service-not-allowed' ? 'Web chưa được phép dùng micro. Em bật quyền Micro cho trang này rồi bấm lại nha.' : hong==='network' ? 'Nghe giọng nói cần có mạng. Em kiểm tra mạng rồi thử lại, hoặc gõ chữ nha.' : hong==='audio-capture' ? 'Web không tìm thấy micro trên máy này.' : hong==='language-not-supported' ? 'Trình duyệt này chưa nghe được tiếng Việt. Em gõ chữ nha.' : 'Web chưa nghe rõ. Em bấm Nói rồi đọc lại nha.', 1); };
  try{ n.start(); }catch(e){ thoiNghe(); return; }
  b.setAttribute('aria-pressed','true'); b.lastElementChild.textContent = 'Đang nghe'; baoNoi('Em đọc đề đi, đọc rõ từng chữ cái: S, A, B, C, D. Đọc xong web tự vẽ.');
}
// Câu quá lạ thì nhờ Crush viết lại theo mẫu web hiểu, rồi web vẫn tự dựng hình và tự tính
const DAN = `Bạn đổi mô tả hình không gian của học sinh thành MỘT đoạn tiếng Việt ngắn theo đúng các mẫu câu dưới đây để máy dựng hình. Giữ nguyên mọi số đo và tên điểm, không thêm số liệu mới, không giải bài. Vật thực tế (lều, mái nhà, hộp quà...) thì đổi sang khối hình học tương ứng. Chỉ trả về đoạn đó, không giải thích, không dùng LaTeX, không markdown. Không vẽ được bằng các mẫu này thì trả về đúng chữ KHONG.
Mẫu: "Hình chóp S.ABCD có đáy là hình vuông cạnh 4" | đáy là hình chữ nhật AB = 3, AD = 4 | đáy là hình thoi cạnh a, góc BAD = 60 độ | đáy là hình thang vuông tại A và B | đáy là tam giác đều cạnh a | đáy là tam giác vuông tại B, AB = 3, BC = 4 | "Hình chóp tứ giác đều S.ABCD cạnh đáy 2, cạnh bên 3" | "Tứ diện đều ABCD cạnh 6" | "Lăng trụ đứng ABC.A'B'C'" | "Hình hộp chữ nhật ABCD.A'B'C'D' có AB = 3, AD = 4, AA' = 5" | "Hình lập phương ABCD.A'B'C'D' cạnh a" | "Hình nón bán kính đáy 3 chiều cao 4" | "Hình trụ bán kính 2 chiều cao 5" | "Mặt cầu tâm O bán kính 3" | "Oxyz, A(1;2;3), mặt phẳng (P): 2x - y + z - 3 = 0"
Thêm: SA vuông góc với đáy, SA = 5 | góc giữa SC và đáy bằng 60 độ | tam giác SAB đều và nằm trong mặt phẳng vuông góc với đáy | SA = SB = SC = 5 | M là trung điểm của SC | M thuộc SC sao cho SM = 2MC | G là trọng tâm tam giác ABC | O là giao điểm của AC và BD | H là hình chiếu của A lên SB | kẻ AH vuông góc với SB tại H | nối AC | mặt phẳng (ABM) cắt hình chóp | mặt phẳng qua M song song với (ABC) | tính khoảng cách từ A đến (SBC) | tính khoảng cách giữa AB và SC | tính góc giữa SC và (ABC) | tính góc giữa (SBC) và (ABC) | mặt cầu ngoại tiếp`;
async function nhoCrush(b){
  const o = v.querySelector('.h3-o'), c = o.value.trim(), f = ui.hoiAI && ui.hoiAI(); if(!f || !c) return; b.disabled = true; b.textContent = 'Crush đang đọc câu của em…';
  let t = ''; try{ const r = await f([{role:'user', content:c}], {system:DAN, viec:'dung-hinh'}); t = (r.text||'').replace(/\$|\*|`|\\/g,'').trim(); }catch(e){ console.warn(e); }
  if(!v.contains(o) || o.value.trim()!==c) return;
  if(!t || /^KHONG\b/.test(t) || t.length>1500 || H3.dung(t).loi){ baoNoi(t ? 'Crush cũng chưa đổi được câu này thành hình. Em thử viết theo các câu mẫu bên dưới nha.' : 'Crush đang bận, em thử lại sau nha.', 1); return; }
  o.value = t; veCau(); const e = document.createElement('p'); e.textContent = 'Crush đã viết lại câu của em. Em đọc lại xem đúng ý chưa nha.'; v.querySelector('.h3-bao').prepend(e); canBang();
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
  if(!bai) ui.mo(H3.BAI[1].id); else if(!v.querySelector('.h3-san video')){ v.querySelector('.h3-ben').dataset.tab = bai===TV ? 'lenh' : 'chon'; ganCam(); } else ar.vd.play().catch(()=>{});
}
// Gắn camera vào bài đang mở (đổi hình thì camera vẫn chạy tiếp)
function ganCam(){
  const san = v.querySelector('.h3-san'); document.body.classList.add('h3-day','h3-ar'); san.prepend(ar.vd); ar.vd.play().catch(()=>{});
  san.insertAdjacentHTML('beforeend', `<div class="h3-dk"><button data-h3tat aria-label="Tắt camera">${DONG}</button><button data-h3lat aria-label="Đổi camera trước, sau">${DOI}</button><button data-h3tay aria-pressed="${!!ar.tay}" aria-label="Điều khiển bằng tay">${TAY}<span>Dùng tay</span></button></div><div class="h3-tn" role="status"></div><i class="h3-ngon" hidden></i>`);
  const c = v.querySelector('.h3-chon'); c.innerHTML = `<button data-h3="tu-ve" aria-pressed="${bai===TV}"><i>${BUT}</i><span>Tự vẽ hình</span></button>`+H3.BAI.map(b=>`<button data-h3="${b.id}" aria-pressed="${b===bai}"><canvas data-anh="${b.id}" aria-hidden="true"></canvas><span>${esc(b.ten)}</span></button>`).join('');
  const t = c.querySelector('[aria-pressed=true]'); c.scrollLeft = ar.cuon!==undefined ? ar.cuon : t.offsetLeft-20; c.onscroll = () => { if(ar) ar.cuon = c.scrollLeft; }; chupAnh();
  if(khung){ khung.toi = khung.ar = true; khung.doi = true; khung.cam.k *= .86; } canBang();
  if(ar.tay) noi(ar.tay.san ? HUONG : 'Đang tải phần nhận bàn tay…'); else if(!ar.daNoi){ ar.daNoi = true; noi('Một ngón xoay, hai ngón phóng to và dời hình. Hình camera chỉ hiện trên máy em.'); setTimeout(()=>{ if(ar && !ar.tay) noi(''); },6000); }
}
const noi = t => { const o = v.querySelector('.h3-tn'); if(o) o.textContent = t; };
// Nâng hình lên phần trống phía trên bảng điều khiển
function canBang(){ const b = v.querySelector('.h3-ben'); b.querySelectorAll('[data-h3tab]').forEach(x=>x.setAttribute('aria-pressed',b.dataset.tab===x.dataset.h3tab)); if(!khung) return; khung.lech = ar ? (innerWidth<1000 ? b.offsetHeight-50 : Math.min(b.offsetHeight,160)) : bai===TV ? 58 : 40; khung.goi(); }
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
  if('h3ve3' in d) veCau();
  else if('h3noi' in d) nghe();
  else if('h3mau' in d){ v.querySelector('.h3-o').value = MAU[+d.h3mau][1]; veCau(); }
  else if('h3xoa' in d){ v.querySelector('.h3-o').value = ''; veCau(); v.querySelector('.h3-o').focus(); }
  else if('h3crush' in d) nhoCrush(t);
  else if('h3cam' in d) moCam();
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
  co: id => id==='tu-ve' || H3.BAI.some(b=>b.id===id),
  mo(o, id, u){ ui = u; if(v!==o){ v = o; v.addEventListener('click',bam); v.addEventListener('input',keo); } const b = id==='tu-ve' ? TV : H3.BAI.find(x=>x.id===id); if(b){ if(bai!==b) xem(b); else if(khung) khung.goi(); } else danhSach(); },
  roi(){ thoiNghe(); tatCam(); dungChay(); document.body.classList.remove('h3-day'); }, get khung(){ return khung; }
};
})();
