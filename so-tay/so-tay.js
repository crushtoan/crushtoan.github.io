/* Sổ tay của em: việc cần làm, mục tiêu, chi tiêu.
   Sổ nằm trên máy (localStorage 'ocb_soTay'), mỗi tài khoản một cuốn. Em đã đăng nhập thì sổ còn được lưu lên tài khoản (bảng so_tay).
   {[mã tài khoản, khách là '']: {v:[việc], m:[mục tiêu], c:[khoản chi], hm:{n,t,h}, k, tu}}
   k[id] = [lúc sửa, 1 nếu chưa gửi lên]; có trong k mà không có trong sổ là đã xoá. tu: đã lấy từ kho tới số thứ tự nào
   việc {id,t,k:'n'|'t'|'h',d:'2027-01-01' là ngày đầu của ngày/tuần/tháng đó,x: lúc làm xong}
   mục tiêu {id,t,han,dich,co,dv,x}; khoản chi {id,a: số đồng,l: loại,n: ghi chú,d: ngày}
   Sửa tệp trong so-tay/ thì tăng ST_BAN trong index.html. */
(() => {
const KHO = 'ocb_soTay', AI = 'ocb_soTayAi';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const I = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const TICK = I('M5 12.5 10 17 19 7'), TRUOC = I('M15 5l-7 7 7 7'), SAU = I('M9 5l7 7-7 7');
const LOAI = {
  an:['Ăn uống','M7 3v7a2.5 2.5 0 0 1-5 0V3M4.5 3v18M17 3c-2.5 1-3.5 4-3.5 8H17zM17 3v18'],
  hoc:['Học tập','M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14'],
  di:['Đi lại','M6 20a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 20a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 17l4-8h6l2 8M10 9l3 8M14 5h2v4'],
  mua:['Mua sắm','M5 8h14l1 13H4zM8.5 11V7a3.5 3.5 0 0 1 7 0v4'],
  choi:['Vui chơi','M12 3l2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3 1.2-6.2L3 9.5l6.3-.8z'],
  khac:['Khác','M5 12h.01M12 12h.01M19 12h.01']
};
const KI = {n:'Ngày', t:'Tuần', h:'Tháng'}, NAY = {n:'hôm nay', t:'tuần này', h:'tháng này'}, TRC = {n:'hôm trước', t:'tuần trước', h:'tháng trước'};
const THU = ['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];

/* ---------- Lưu ---------- */
const docKho = () => { try{ return JSON.parse(localStorage.getItem(KHO)) || {}; }catch(e){ return {}; } };
const ai = () => { try{ return JSON.parse(localStorage.getItem(AI)) || ''; }catch(e){ return ''; } };
const so = () => Object.assign({v:[], m:[], c:[], hm:{}, k:{}, tu:0}, docKho()[ai()]);
// Trải sổ thành {id: {l: loại, d: nội dung}} để so và gửi từng dòng
const trai = s => { const r = {}; for(const l of ['v','m','c']) s[l].forEach(x=>{ r[x.id] = {l, d:{...x}}; }); for(const q in s.hm) r['hm-'+q] = {l:'hm', d:{a:s.hm[q]}}; return r; };
let ui = null, xinGiu = false;
// Đọc lại kho ngay trước khi ghi, để hai tab cùng mở không ghi đè lên nhau
function ghi(f){
  const k = docKho(), s = so(), truoc = ai() && trai(s); f(s); k[ai()] = s;
  if(truoc){ const sau = trai(s); for(const id of new Set([...Object.keys(truoc), ...Object.keys(sau)])) if(JSON.stringify(truoc[id])!==JSON.stringify(sau[id])) s.k[id] = [Math.max(Date.now(), ((s.k[id]||[0])[0])+1), 1, (sau[id]||truoc[id]).l]; }
  try{ localStorage.setItem(KHO, JSON.stringify(k)); }catch(e){ ui.toast('Máy không lưu được. Em kiểm tra bộ nhớ, hoặc tắt chế độ ẩn danh.'); return false; }
  if(!xinGiu && navigator.storage && navigator.storage.persist){ xinGiu = true; navigator.storage.persist().catch(()=>{}); }
  henGui(); return true;
}
const ma = () => Date.now().toString(36) + Math.random().toString(36).slice(2,7);

/* ---------- Lưu lên tài khoản ----------
   Gửi các dòng vừa sửa, nhận các dòng máy khác đã sửa. Lỗi thì sổ vẫn nằm trên máy, lần sau gửi tiếp. */
let dangGui = null, gui2 = false, hen = 0, kq = '';   // kq: '' chưa biết | 'ok' | 'loi'
function henGui(){ clearTimeout(hen); hen = setTimeout(dongBo, 1200); }
function dongBo(){ clearTimeout(hen); hen = 0; if(dangGui){ gui2 = true; return dangGui; } return dangGui = lamDongBo().catch(e=>{ console.warn(e); kq = 'loi'; }).finally(()=>{ dangGui = null; ghiChu(); if(gui2){ gui2 = false; dongBo(); } }); }
async function lamDongBo(){
  const id = ai(); if(!ui || !id || ui.uid()!==id) return;
  for(let lan = 0; lan<60; lan++){
    const s = so(), t = trai(s), k = s.k;
    for(const i in t) if(!k[i]) k[i] = [t[i].l==='hm' ? 1 : Date.now(), 1, t[i].l];   // ghi lúc chưa đăng nhập; mức chi thì ưu tiên mức đã có trong tài khoản
    const gui = Object.keys(k).filter(i=>k[i][1]).slice(0,200);
    const muc = gui.map(i=>({id:i, l:k[i][2], d:t[i]?t[i].d:null, u:k[i][0]}));
    const r = await ui.gui(s.tu, muc);
    const kho = docKho(), m = kho[id]; if(ui.uid()!==id) return;   // vừa đăng xuất thì thôi
    const moi = Object.assign({v:[], m:[], c:[], hm:{}, k:{}, tu:0}, m), cu = trai(moi), co = Object.fromEntries(muc.map(x=>[x.id,x.u]));
    for(const x of r.muc){
      const g = moi.k[x.id];
      if(g && g[1] && g[0]!==co[x.id]) continue;   // em vừa sửa tiếp trong lúc đang gửi: giữ bản trên máy, vòng sau gửi
      if(x.l==='hm'){ const q = x.id.slice(3); if(x.d) moi.hm[q] = x.d.a; else delete moi.hm[q]; }
      else { moi[x.l] = moi[x.l].filter(y=>y.id!==x.id); if(x.d) moi[x.l].push(x.d); }
      if(x.d) moi.k[x.id] = [x.u, 0, x.l]; else delete moi.k[x.id];
    }
    for(const l of ['v','m','c']) moi[l].sort((a,b)=>a.id<b.id?-1:1);   // id tăng theo lúc ghi
    for(const i of Object.keys(cu)) if(!moi.k[i] && trai(moi)[i]) moi.k[i] = [cu[i].l==='hm'?1:Date.now(), 1, cu[i].l];
    moi.tu = r.den; kho[id] = moi; localStorage.setItem(KHO, JSON.stringify(kho));
    kq = 'ok'; if(JSON.stringify(cu)!==JSON.stringify(trai(moi))) veSau();
    if(!r.con && !Object.values(moi.k).some(x=>x[1])) return;
  }
}
const nutDN = '<button type="button" class="linkbtn" data-go="me">Đăng nhập</button>';
function loiGhiChu(){
  if(ai()) return kq==='loi' ? 'Chưa lưu sổ lên tài khoản được. Sổ vẫn nằm trên máy này, lát nữa web tự gửi lại.' : 'Sổ lưu trong tài khoản của em, qua máy khác đăng nhập là thấy. Trang của thầy Hoàng không hiện sổ này.';
  const ip = /iPhone|iPad/.test(navigator.userAgent) && !navigator.standalone;
  return `Em chưa đăng nhập nên sổ chỉ nằm trên máy này, đổi máy hoặc xoá dữ liệu trình duyệt là mất. ${nutDN} để giữ sổ trong tài khoản nha.${ip?' Trên iPhone, lâu không mở web là Safari có thể tự xoá sổ.':''}`;
}
function ghiChu(){ const e = o && o.querySelector('.st-rieng'); if(e) e.innerHTML = loiGhiChu(); }

/* ---------- Ngày, tuần, tháng (tuần bắt đầu từ thứ Hai) ---------- */
const hai = n => String(n).padStart(2,'0');
const key = d => `${d.getFullYear()}-${hai(d.getMonth()+1)}-${hai(d.getDate())}`;
const ngay = k => { const [y,m,d] = k.split('-').map(Number); return new Date(y, m-1, d); };
const cong = (k,n) => { const d = ngay(k); d.setDate(d.getDate()+n); return key(d); };
const nay = () => key(new Date());
const dau = (ki,k) => ki==='n' ? k : ki==='t' ? cong(k, -((ngay(k).getDay()+6)%7)) : k.slice(0,8)+'01';
const buoc = (ki,k,n) => { if(ki==='n') return cong(k,n); if(ki==='t') return cong(k,7*n); const d = ngay(k); return key(new Date(d.getFullYear(), d.getMonth()+n, 1)); };
const nm = k => { const d = ngay(k); return `${d.getDate()}/${d.getMonth()+1}`; };
const nam = k => k.slice(0,4)===nay().slice(0,4) ? '' : '/'+k.slice(0,4);
const ten = (ki,k) => ki==='n' ? `${THU[ngay(k).getDay()]}, ${nm(k)}${nam(k)}` : ki==='t' ? `${nm(k)} đến ${nm(cong(k,6))}${nam(cong(k,6))}` : `Tháng ${ngay(k).getMonth()+1}/${k.slice(0,4)}`;
const hoa = s => s[0].toUpperCase()+s.slice(1);

/* ---------- Số và tiền ---------- */
const soVN = s => /^\d{1,3}(\.\d{3})+$/.test(s) ? Number(s.replace(/\./g,'')) : /^\d+([.,]\d+)?$/.test(s) ? Number(s.replace(',','.')) : null;
// '25k', '25.000', '25' (hiểu là 25 nghìn), '1tr2', '1,5 triệu' → số đồng; không hiểu thì null
function tien(s){
  s = s.toLowerCase().normalize('NFC').replace(/\s+/g,''); const co = s; s = s.replace(/(vnđ|vnd|đồng|đ)$/,'');
  const m = /^([\d.,]+)(k|nghìn|ngàn|ng|n|triệu|tr)?(\d{0,3})$/.exec(s); if(!m || (m[3] && !m[2])) return null;
  let n = soVN(/^\d{1,3}(,\d{3})+$/.test(m[1]) ? m[1].replace(/,/g,'.') : m[1]); if(n===null) return null;
  if(!m[2]) n = n<1000 && s===co ? n*1000 : n;   // ghi rõ '500đ' thì đúng là 500 đồng
  else { const dv = m[2][0]==='t' ? 1e6 : 1e3; n = n*dv + (m[3] ? Number(m[3].padEnd(3,'0'))*dv/1000 : 0); }
  n = Math.round(n); return n>0 && n<1e9 ? n : null;
}
const d3 = n => n.toLocaleString('vi-VN'), vnd = n => d3(n)+'đ';
const gon = n => String(Math.round(n*100)/100).replace('.',',').replace(/^\d{4,}(?=,|$)/, x=>x.replace(/\B(?=(\d{3})+$)/g,'.'));
const tong = l => l.reduce((t,x)=>t+x.a,0);

/* ---------- Trạng thái màn hình ---------- */
let o = null, tab = 'viec', ki = {viec:'n', tien:'n'}, moc = {viec:null, tien:null}, nhap = '', treMo = false, form = null;
const mocNay = t => dau(ki[t], moc[t] || nay());       // null là luôn theo hôm nay, kể cả khi qua nửa đêm
function datMoc(t, k){ moc[t] = k===dau(ki[t], nay()) ? null : k; }

const nut = (a,v,chu,them='') => `<button type="button" data-st="${a}" data-v="${esc(v)}" ${them}>${chu}</button>`;
const seg = (a,ds,on,nhan) => `<div class="st-seg" role="group" aria-label="${nhan}">${ds.map(([k,t])=>nut(a,k,t,`aria-pressed="${k===on}"`)).join('')}</div>`;
function lich(t){
  const k = mocNay(t), q = ki[t], day = k===dau(q,nay());
  return seg('ki', Object.entries(KI), q, 'Xem theo') + `<div class="st-lich">${nut('lui','-1',TRUOC,`class="mt" aria-label="${KI[q]} trước"`)}
    <div aria-live="polite"><b>${day?hoa(NAY[q]):ten(q,k)}</b>${day?`<span class="meta">${ten(q,k)}</span>`:nut('venay','','Về '+NAY[q],'class="st-ve"')}</div>${nut('lui','1',SAU,`class="mt" aria-label="${KI[q]} sau"`)}</div>`;
}
const thanh = (p,qua) => `<div class="st-thanh${qua?' qua':''}"><i style="width:${Math.min(100,Math.max(0,p*100))}%"></i></div>`;

/* ---------- Việc cần làm ---------- */
const hangViec = v => `<li class="${v.x?'st-xong':''}"><button type="button" class="st-tick" role="checkbox" aria-checked="${!!v.x}" aria-label="Xong: ${esc(v.t)}" data-st="xong" data-v="${v.id}"><i>${TICK}</i></button>${nut('suaviec',v.id,esc(v.t),'class="st-chu"')}</li>`;
function veViec(){
  const s = so(), q = ki.viec, k = mocNay('viec'), ds = s.v.filter(v=>v.k===q && v.d===k).sort((a,b)=>!!a.x-!!b.x), xong = ds.filter(v=>v.x).length;
  const tre = k===dau(q,nay()) ? s.v.filter(v=>v.k===q && v.d<k && !v.x) : [];
  const con = q==='n' ? [] : q==='t' ? [0,1,2,3,4,5,6].map(i=>['n',cong(k,i)]) : (()=>{ const r = []; for(let w = dau('t',k); w<buoc('h',k,1); w = cong(w,7)) r.push(['t',w]); return r; })();
  return lich('viec') + `<div class="card"><form class="st-them" id="stThem"><input class="st-in" id="stViec" maxlength="200" autocomplete="off" enterkeyhint="done" placeholder="Việc cần làm ${k===dau(q,nay())?NAY[q]:q==='n'?'ngày '+nm(k):q==='t'?'trong tuần':'trong tháng'}" aria-label="Việc cần làm" value="${esc(nhap)}"><button class="btn">Thêm</button></form>
    ${ds.length ? `<div class="row small muted" style="margin:14px 0 6px"><span style="flex:1">${xong===ds.length?'Xong hết rồi, giỏi lắm!':`Đã xong ${xong}/${ds.length} việc`}</span></div>${thanh(xong/ds.length)}<ul class="st-ds" style="margin-top:6px">${ds.map(hangViec).join('')}</ul>` : `<p class="st-trong">Chưa có việc nào. Em ghi việc đầu tiên ở ô trên nhé.</p>`}</div>
  ${tre.length ? `<div class="card"><details class="st-tre" ${treMo?'open':''}><summary>${tre.length} việc ${TRC[q]} chưa xong</summary><ul class="st-ds">${tre.map(hangViec).join('')}</ul></details>${nut('donviec','','Chuyển hết sang '+NAY[q],'class="btn ghost block" style="margin-top:8px"')}</div>` : ''}
  ${con.length ? `<div class="card"><h2>${q==='t'?'Việc từng ngày':'Việc từng tuần'}</h2><ul class="st-ds">${con.map(([c,d])=>{ const l = s.v.filter(v=>v.k===c && v.d===d), x = l.filter(v=>v.x).length;
      return `<li>${nut('moki',c+'|'+d,`<span class="gi">${ten(c,d)}${d===dau(c,nay())?`<small>${hoa(NAY[c])}</small>`:''}</span><span class="${l.length?'so':'muted'}">${l.length?`${x}/${l.length}`:'Trống'}</span>`,'class="st-hang"')}</li>`; }).join('')}</ul></div>` : ''}`;
}

/* ---------- Mục tiêu ---------- */
const GOI_Y = [{t:'Làm 30 đề Toán', dich:30, dv:'đề'}, {t:'Toán cuối kì từ 8,0 trở lên'}, {t:'Để dành 500.000đ', dich:500000, dv:'đồng'}];
const dat = m => m.dich ? (m.co||0)>=m.dich : !!m.x;
function hanMT(m){
  if(!m.han) return 'Không đặt hạn';
  const n = Math.round((ngay(m.han)-ngay(nay()))/864e5), t = `Hạn ${nm(m.han)}${nam(m.han)}`;
  return dat(m) ? t : n<0 ? `<span class="st-tre-han">${t}, quá hạn ${-n} ngày</span>` : n===0 ? `<span class="st-tre-han">${t}, hôm nay</span>` : `${t}, còn ${n} ngày`;
}
const theMT = m => `<div class="card st-mt"><div class="tren">${m.dich?'':`<button type="button" class="st-tick" role="checkbox" aria-checked="${dat(m)}" aria-label="Đạt: ${esc(m.t)}" data-st="dat" data-v="${m.id}"><i>${TICK}</i></button>`}<div><h3>${esc(m.t)}</h3><div class="meta">${hanMT(m)}</div></div>${nut('suamuc',m.id,'Sửa','class="st-ve" style="min-height:44px"')}</div>
  ${m.dich ? `${thanh((m.co||0)/m.dich)}<div class="duoi"><span><b>${gon(m.co||0)}/${gon(m.dich)}</b> ${esc(m.dv||'')} <span class="muted">(${Math.floor(Math.min(1,(m.co||0)/m.dich)*100)}%)</span></span>${dat(m)?'':m.dich<=100?nut('cong',m.id,'+1',`class="btn ghost" aria-label="Thêm 1: ${esc(m.t)}"`):nut('suaco',m.id,'Cập nhật','class="btn ghost"')}</div>` : ''}</div>`;
function veMuc(){
  const s = so(), sx = (a,b)=>(a.han||'9').localeCompare(b.han||'9'), dang = s.m.filter(m=>!dat(m)).sort(sx), roi = s.m.filter(dat);
  return `${nut('themmuc','','Đặt mục tiêu mới','class="btn block" style="margin-bottom:12px"')}
  ${s.m.length ? '' : `<div class="card"><h2>Em muốn đạt được điều gì?</h2><p class="muted" style="margin:0">Ghi ra mục tiêu, đặt hạn, rồi mỗi ngày tiến thêm một chút. Bấm thử một gợi ý:</p><div class="st-goi">${GOI_Y.map((g,i)=>nut('goiy',i,g.t)).join('')}</div></div>`}
  ${dang.map(theMT).join('')}${roi.length?`<h2 style="margin:20px 4px 8px">Đã đạt (${roi.length})</h2>${roi.map(theMT).join('')}`:''}`;
}

/* ---------- Chi tiêu ---------- */
const loai = l => LOAI[l] || LOAI.khac;
const hangChi = c => `<li>${nut('suachi',c.id,`<span class="bt">${I(loai(c.l)[1])}</span><span class="gi">${c.n?`<span translate="no">${esc(c.n)}</span>`:loai(c.l)[0]}${c.n?`<small>${loai(c.l)[0]}</small>`:''}</span><span class="so">${vnd(c.a)}</span>`,'class="st-hang"')}</li>`;
function bieuDo(ds, q, k, het){
  const ngs = []; for(let d = k; d<het; d = cong(d,1)) ngs.push(d);
  const t = ngs.map(d=>tong(ds.filter(c=>c.d===d))), max = Math.max(...t), i = t.indexOf(max);
  return `<div class="card"><h2>Chi từng ngày</h2><p class="meta" style="margin:0">Nhiều nhất: ${vnd(max)}, ${q==='t'?THU[ngay(ngs[i]).getDay()].toLowerCase()+' ':'ngày '}${nm(ngs[i])}. Bấm vào cột để xem ngày đó.</p>
    <div class="st-cot">${ngs.map((d,j)=>nut('moki','n|'+d,t[j]?`<i style="height:${Math.max(3,t[j]/max*100)}%"></i>`:'',`title="${nm(d)}: ${vnd(t[j])}" aria-label="${ten('n',d)}: ${vnd(t[j])}"`)).join('')}</div>
    <div class="st-nhan" aria-hidden="true">${ngs.map((d,j)=>`<span class="${d===nay()?'nay':''}">${q==='t'?(ngay(d).getDay()?'T'+(ngay(d).getDay()+1):'CN'):(j===0||(j+1)%5===0)&&j<30?j+1:''}</span>`).join('')}</div></div>`;
}
function veTien(){
  const s = so(), q = ki.tien, k = mocNay('tien'), het = buoc(q,k,1), trc = buoc(q,k,-1), trong = (a,b)=>s.c.filter(c=>c.d>=a && c.d<b);
  const ds = trong(k,het), T = tong(ds), cu = tong(trong(trc,k)), hm = s.hm[q], nhom = Object.keys(LOAI).map(l=>[l,tong(ds.filter(c=>(LOAI[c.l]?c.l:'khac')===l))]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);
  const ngs = [...new Set(ds.map(c=>c.d))].sort().reverse(), moi = [...ds].reverse();
  return lich('tien') + `<div class="card"><div class="meta">Đã chi</div><div class="st-tong">${vnd(T)}</div><div class="meta">${hoa(TRC[q])}: ${vnd(cu)}</div>
    ${hm ? `<div style="margin-top:14px">${thanh(T/hm, T>hm)}<div class="row small" style="margin-top:6px"><span style="flex:1">${T>hm?`<b class="st-tre-han">Vượt ${vnd(T-hm)}</b>`:`Còn <b>${vnd(hm-T)}</b>`} so với mức ${vnd(hm)}</span>${nut('hm','','Đổi mức','class="st-ve"')}</div></div>` : nut('hm','',`Đặt mức chi tối đa mỗi ${KI[q].toLowerCase()}`,'class="st-ve" style="padding:0;min-height:44px"')}
    ${nut('themchi','','Ghi khoản chi','class="btn block" style="margin-top:8px"')}</div>
  ${q!=='n' && T ? bieuDo(ds,q,k,het) : ''}
  ${nhom.length>1 ? `<div class="card"><h2>Tiền đi đâu</h2><ul class="st-ds">${nhom.map(([l,a])=>`<li style="display:block;padding:8px 0"><div class="row"><span style="flex:1">${LOAI[l][0]}</span><span class="muted small">${Math.round(a/T*100)}%</span><b>${vnd(a)}</b></div><div style="margin-top:4px">${thanh(a/T)}</div></li>`).join('')}</ul></div>` : ''}
  <div class="card"><h2>Các khoản đã chi</h2>${!ds.length ? '<p class="st-trong">Chưa có khoản nào.</p>' : q==='n' ? `<ul class="st-ds">${moi.map(hangChi).join('')}</ul>` : ngs.map(d=>{ const l = moi.filter(c=>c.d===d); return `<div class="st-ngay"><span>${ten('n',d)}</span><span>${vnd(tong(l))}</span></div><ul class="st-ds">${l.map(hangChi).join('')}</ul>`; }).join('')}</div>`;
}

/* ---------- Vẽ ---------- */
const TAB = [['viec','Việc cần làm'],['muc','Mục tiêu'],['tien','Chi tiêu']];
function ve(){
  if(!o) return;
  o.innerHTML = `<div class="st-bia"><h1>Sổ tay của em</h1><p>Ghi việc cần làm, đặt mục tiêu, coi lại tiền mình tiêu.</p>${seg('tab',TAB,tab,'Mục trong sổ')}</div>${tab==='viec'?veViec():tab==='muc'?veMuc():veTien()}
  <p class="st-rieng">${loiGhiChu()}</p>`;
}

// Vẽ lại do có dữ liệu mới từ nơi khác: em đang gõ ở ô thêm việc thì đợi gõ xong, kẻo mất dấu đang gõ dở
let choVe = false;
function veSau(){ if(!dangXem()) return; if(document.activeElement && document.activeElement.id==='stViec') choVe = true; else ve(); }
document.addEventListener('focusout', ev => { if(ev.target.id==='stViec' && choVe) setTimeout(()=>{ if(choVe){ choVe = false; veSau(); } }, 300); });

/* ---------- Các bảng nhập ---------- */
const nutDuoi = co => `<div class="row">${co?nut('xoa','','Xoá','class="btn plain xoa"'):'<button type="button" class="btn plain" data-close>Để sau</button>'}<button class="btn">Lưu</button></div>`;
const onho = s => { const e = document.querySelector('#stForm '+s); if(e){ e.focus(); if(e.select && e.type!=='date') e.select(); } };
function bangViec(v){
  form = {loai:'viec', id:v.id, k:v.k};
  ui.modal(`<form id="stForm"><h2>Sửa việc</h2><label>Việc cần làm<input class="st-in" name="t" maxlength="200" required autocomplete="off" value="${esc(v.t)}"></label>
   <fieldset>Làm trong${seg('fk',Object.entries(KI),v.k,'Làm trong')}</fieldset><label>Ngày (tuần, tháng có ngày này)<input class="st-in" type="date" name="d" required value="${v.k==='n'||dau(v.k,nay())!==v.d?v.d:nay()}"></label>${nutDuoi(true)}</form>`);
}
function bangMuc(m, o2){
  form = {loai:'muc', id:m.id};
  ui.modal(`<form id="stForm"><h2>${m.id?'Sửa mục tiêu':'Mục tiêu mới'}</h2><label>Em muốn đạt điều gì?<input class="st-in" name="t" maxlength="200" required autocomplete="off" placeholder="Ví dụ: làm 30 đề Toán" value="${esc(m.t||'')}"></label>
   <label>Hạn (không bắt buộc)<input class="st-in" type="date" name="han" value="${m.han||''}"></label>
   <div class="hai"><label>Con số cần đạt<input class="st-in" name="dich" inputmode="decimal" maxlength="12" autocomplete="off" placeholder="30" value="${m.dich?gon(m.dich):''}"></label><label>Đơn vị<input class="st-in" name="dv" maxlength="20" autocomplete="off" placeholder="đề" value="${esc(m.dv||'')}"></label></div>
   <label>Đã làm được<input class="st-in" name="co" inputmode="decimal" maxlength="12" autocomplete="off" placeholder="0" value="${m.co?gon(m.co):''}"></label>
   <p class="small muted" style="margin:0">Mục tiêu không đếm được thì để trống con số, khi nào đạt em đánh dấu.</p><span class="ra sai" id="stRa" role="alert"></span>${nutDuoi(!!m.id)}</form>`);
  if(o2==='co') onho('[name=co]'); else if(!m.id && !m.t) onho('[name=t]');
}
function bangChi(c){
  form = {loai:'chi', id:c.id, l:c.l||''};
  ui.modal(`<form id="stForm"><h2>${c.id?'Sửa khoản chi':'Ghi khoản chi'}</h2><label>Số tiền<input class="st-in lon" name="a" inputmode="text" maxlength="16" required autocomplete="off" placeholder="25k" value="${c.a?d3(c.a):''}"><span class="ra" id="stRa" aria-live="polite">${c.a?'':'Gõ 25k, 25.000 hoặc 1tr2 đều được.'}</span></label>
   <fieldset>Chi cho việc gì<div class="st-loai">${Object.entries(LOAI).map(([k,[t,h]])=>nut('fl',k,I(h)+t,`aria-pressed="${k===c.l}"`)).join('')}</div></fieldset>
   <div class="hai"><label>Ghi chú<input class="st-in" name="n" maxlength="80" autocomplete="off" placeholder="Trà sữa" value="${esc(c.n||'')}"></label><label>Ngày<input class="st-in" type="date" name="d" required value="${c.d}"></label></div>${nutDuoi(!!c.id)}</form>`);
  if(!c.id) onho('[name=a]');
}
function bangHM(){
  const q = ki.tien, hm = so().hm[q]; form = {loai:'hm', q};
  ui.modal(`<form id="stForm"><h2>Mức chi tối đa mỗi ${KI[q].toLowerCase()}</h2><label>Số tiền<input class="st-in lon" name="a" maxlength="16" required autocomplete="off" placeholder="${{n:'50k',t:'300k',h:'1tr'}[q]}" value="${hm?d3(hm):''}"><span class="ra" id="stRa" aria-live="polite"></span></label>${nutDuoi(!!hm)}</form>`);
  onho('[name=a]');
}
const bao = t => { const r = document.querySelector('#stRa'); r.textContent = t; r.classList.add('sai'); };
function luu(f){
  const g = n => f.elements[n] ? f.elements[n].value.trim() : '', dat1 = (ds,x) => { const i = ds.findIndex(y=>y.id===x.id); if(i<0) ds.push(x); else ds[i] = x; };
  let loi = '';
  const ok = ghi(s => {
    if(form.loai==='viec'){ const v = s.v.find(x=>x.id===form.id); if(v && g('t')) Object.assign(v, {t:g('t'), k:form.k, d:dau(form.k, g('d'))}); }
    if(form.loai==='muc'){
      const dich = g('dich') ? soVN(g('dich')) : null, co = g('co') ? soVN(g('co')) : 0;
      if(!g('t')){ loi = 'Em ghi mục tiêu đã nhé.'; return; }
      if((g('dich') && !dich) || co===null){ loi = 'Em nhập số thôi nhé, ví dụ 30 hoặc 8,5.'; return; }
      if(!dich && co){ loi = 'Em nhập thêm con số cần đạt nhé.'; return; }
      const cu = s.m.find(x=>x.id===form.id) || {id:ma()}; dat1(s.m, {id:cu.id, t:g('t'), han:g('han')||null, dich, co, dv:g('dv'), x:dich?null:cu.x||null});
    }
    if(form.loai==='chi' || form.loai==='hm'){
      const a = tien(g('a')); if(!a){ loi = 'Số tiền chưa đúng. Ví dụ: 25k, 25.000, 1tr2.'; return; }
      if(form.loai==='hm') s.hm = {...s.hm, [form.q]:a};
      else dat1(s.c, {id:form.id||ma(), a, l:form.l||'khac', n:g('n'), d:g('d')});
    }
  });
  if(loi){ bao(loi); return; }
  if(!ok) return;
  const chi = form.loai==='chi' && g('d'); if(chi && !form.id && (chi<mocNay('tien') || chi>=buoc(ki.tien,mocNay('tien'),1))) ui.toast('Đã ghi vào ngày '+nm(chi));
  ui.closeModal(); ve();
}

/* ---------- Bấm nút ---------- */
const LAM = {
  tab(v){ tab = v; ui.doiTab(v); },
  ki(v){ const t = tab, k = mocNay(t), het = buoc(ki[t],k,1), n = nay(); ki[t] = v; datMoc(t, dau(v, n>=k && n<het ? n : k)); },
  lui(v){ datMoc(tab, buoc(ki[tab], mocNay(tab), Number(v))); },
  venay(){ moc[tab] = null; },
  moki(v){ const [k,d] = v.split('|'); ki[tab] = k; datMoc(tab, d); window.scrollTo(0,0); },
  xong(v){ ghi(s=>{ const x = s.v.find(x=>x.id===v); if(x) x.x = x.x ? null : Date.now(); }); },
  donviec(){ const q = ki.viec, k = dau(q,nay()); ghi(s=>s.v.forEach(v=>{ if(v.k===q && v.d<k && !v.x) v.d = k; })); },
  suaviec(v){ const x = so().v.find(x=>x.id===v); if(x) bangViec(x); return 1; },
  themmuc(){ bangMuc({}); return 1; },
  goiy(v){ bangMuc(GOI_Y[v]); return 1; },
  suamuc(v){ const x = so().m.find(x=>x.id===v); if(x) bangMuc(x); return 1; },
  suaco(v){ const x = so().m.find(x=>x.id===v); if(x) bangMuc(x,'co'); return 1; },
  dat(v){ ghi(s=>{ const x = s.m.find(x=>x.id===v); if(x){ x.x = x.x ? null : Date.now(); if(x.x) ui.toast('Em đạt mục tiêu rồi, giỏi lắm!'); } }); },
  cong(v){ ghi(s=>{ const x = s.m.find(x=>x.id===v); if(x){ x.co = Math.round(((x.co||0)+1)*100)/100; if(dat(x)) ui.toast('Em đạt mục tiêu rồi, giỏi lắm!'); } }); },
  themchi(){ const q = ki.tien, k = mocNay('tien'); bangChi({d: q==='n' ? k : nay()>=k && nay()<buoc(q,k,1) ? nay() : k}); return 1; },
  suachi(v){ const x = so().c.find(x=>x.id===v); if(x) bangChi(x); return 1; },
  hm(){ bangHM(); return 1; },
  fk(v,b){ form.k = v; chon(b); return 1; },
  fl(v,b){ form.l = v; chon(b); return 1; },
  xoa(v,b){   // bấm hai lần mới xoá
    if(!b.dataset.chac){ b.dataset.chac = 1; b.textContent = 'Bấm lần nữa để xoá'; return 1; }
    ghi(s=>{ if(form.loai==='hm'){ s.hm = {...s.hm}; delete s.hm[form.q]; } else { const k = {viec:'v',muc:'m',chi:'c'}[form.loai]; s[k] = s[k].filter(x=>x.id!==form.id); } });
    ui.closeModal();
  }
};
const chon = b => [...b.parentNode.children].forEach(x=>x.setAttribute('aria-pressed', x===b));
document.addEventListener('click', ev => {
  const b = ev.target.closest && ev.target.closest('[data-st]'); if(!b || !o) return;
  const {st,v} = b.dataset, trong = o.contains(b);
  if(LAM[st](v,b)) return;
  ve();
  if(trong){ const n = [...o.querySelectorAll(`[data-st="${st}"]`)].find(x=>x.dataset.v===v); if(n) n.focus({preventScroll:true}); }   // vẽ lại thì nút cũ mất, trả con trỏ bàn phím về chỗ cũ
});
document.addEventListener('submit', ev => {
  if(ev.target.id==='stForm'){ ev.preventDefault(); luu(ev.target); }
  if(ev.target.id==='stThem'){ ev.preventDefault(); const t = ev.target.querySelector('input').value.trim(); if(t && ghi(s=>s.v.push({id:ma(), t, k:ki.viec, d:mocNay('viec'), x:null}))){ nhap = ''; ve(); } const e = document.querySelector('#stViec'); if(e) e.focus({preventScroll:true}); }
});
document.addEventListener('input', ev => {
  const e = ev.target; if(e.id==='stViec') nhap = e.value;
  if(e.name==='a' && e.form && e.form.id==='stForm'){ const a = tien(e.value), r = document.querySelector('#stRa'); r.classList.remove('sai'); r.textContent = a ? '= '+vnd(a) : ''; }
});
document.addEventListener('toggle', ev => { if(ev.target.classList && ev.target.classList.contains('st-tre')) treMo = ev.target.open; }, true);
const dangXem = () => o && o.classList.contains('on');
window.addEventListener('storage', ev => { if((ev.key===KHO || ev.key===AI) && dangXem()) veSau(); });
document.addEventListener('visibilitychange', () => { if(document.hidden){ if(hen) dongBo(); } else if(dangXem()){ veSau(); dongBo(); } });   // mở lại sau nửa đêm thì sang ngày mới
window.addEventListener('online', () => setTimeout(dongBo, 1500));

let nguoi = null;
window.SoTay = { mo(el, t, x){ const nhu = o===el && tab===t && nguoi===ai() && el.firstChild; if(nguoi!==ai()) kq = ''; o = el; ui = x; tab = t; nguoi = ai(); if(nhu) veSau(); else ve(); dongBo(); }, dongBo, tien };
})();
