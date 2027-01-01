/* Dịch giao diện web sang tiếng em chọn. Chỉ tải khi em chọn tiếng khác tiếng Việt, nên bản tiếng Việt không đổi gì.
   index.html vẫn viết tiếng Việt. Tệp này nhìn chữ vừa hiện trên trang, tra trong ngon-ngu/<mã>.json rồi thay. Câu nào chưa có trong bảng thì giữ tiếng Việt.
   Khoá của bảng là câu tiếng Việt: {0}, {1}… là phần thay đổi, <0>…</0> là thẻ in đậm, liên kết… nằm trong câu, <0/> là xuống dòng.
   Trong bản dịch, {0#question#questions} chọn số ít, số nhiều theo {0}.
   Đề thi, đáp án, lời giải, tên riêng và chữ em tự gõ KHÔNG dịch: xem BO. Chỗ mới không muốn dịch thì thêm translate="no" vào thẻ. */
(() => {
const BO = '[translate="no"],svg,script,style,textarea,.katex,.av,.may-o,.qtext,.opt>span,.tok,.blank,.ddb,.qfig,.anhde,.chung,.tly,.tlb,.pa,.rq .q,.xl details>div,.tnx>div,.ctx>div:not(.meta),.caude,.ghichude,.phande,.tf>div:first-child,.bars .r,.ts-b tbody,.st-chu,.st-mt h3,.h3-mo,.h3-loi,.h3-kq,.h3-dt,.h3-chu,.h3-the .nm,.h3-sau .nm,.h3-ts label,.h3-tren h1,#v-class,#v-bao';
const LAY = '.chung>.meta,.pa>i,.caude>.nm,.tncau>.nm,.tfb,.sarow';   // nằm trong BO nhưng là chữ của web
const NHAN = new Set(['Đáp án:','Lời giải','Ghi chú của web, không có trong đề:','Hình vẽ','Lưu ý để không mất điểm']);   // nhãn in đậm đứng giữa đề và lời giải
const CHAT = '.m';   // tin nhắn: chỉ dịch câu soạn sẵn, không động vào lời AI và lời em gõ
const CHEN = new Set(['B','I','EM','STRONG','SMALL','U','S','SUP','SUB','A','SPAN','BR','CODE','KBD','MARK','TIME']);
const THUOC = ['placeholder','aria-label','title','alt'];
const coChu = s => /\p{L}/u.test(s);

/* ---------- Tra câu ---------- */
const TEN_DE = /^(?:(?:Giữa|Cuối) kì \d (?:– )?Toán \d|[CG]K\d Toán|(?:THPT(?: QG)?|TSA|HSA|V-ACT) – |Đề chính thức TN|Tuyển sinh 10 .+ \d{4}|(?:Đề (?:thi thử|tham khảo|đề nghị|đề xuất) )?(?:HSG Toán \d|vào 10 – ))/;   // tên đề giữ tiếng Việt
let bang = new Map(), mau = [], nho = new Map();
const thoat = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const boRia = s => s.replace(/^(?:\s*\{\d+\}\s*)+|(?:\s*\{\d+\}\s*)+$/g, '');
function nap(tu){
  const co = new Set();
  const them = (k, v) => {
    if(!/\{\d+\}|<\d+/.test(k)){ if(!bang.has(k)) bang.set(k, v); return; }
    if(co.has(k)) return; co.add(k);
    const nhom = [];   // mỗi nhóm bắt: ['{',n] là phần thay đổi, ['<',n] là số của thẻ
    const re = k.split(/(\{\d+\}|<\/?\d+\/?>)/).map(p => {
      let m; if(m = /^\{(\d+)\}$/.exec(p)){ const i = nhom.findIndex(x=>x[0]==='{' && x[1]===m[1]); if(i>=0) return '\\'+(i+1); nhom.push(['{',m[1]]); return '([\\s\\S]*?)'; }
      if(m = /^<(\/?)(\d+)(\/?)>$/.exec(p)){ if(m[1]) return '<\\/\\d+>'; nhom.push(['<',m[2]]); return '<(\\d+)'+(m[3]?'\\/':'')+'>'; }
      return thoat(p); }).join('');
    const chu = k.replace(/\{\d+\}|<[^>]*>/g, '');
    mau.push({re:new RegExp('^'+re+'$','u'), nhom, v, dai:chu.length, moc:chu && k.split(/\{\d+\}|<[^>]*>/).reduce((a,b)=>b.length>a.length?b:a,'')});
  };
  for(const k in tu) them(k, tu[k]);
  // Biểu tượng hay khoảng trống ở đầu, cuối câu: lúc hiện có thể không còn là chữ, nên thêm bản bỏ phần rìa
  for(const k in tu){ const a = boRia(k), ra = k.match(/\{\d+\}/g)||[]; let b = tu[k], c; const bo = m => a.includes(m.trim()) ? m : ''; while((c = b.replace(/^\s*\{\d+\}\s*/, bo).replace(/\s*\{\d+\}\s*$/, bo))!==b) b = c; if(a!==k && coChu(a) && !ra.some(x=>!a.includes(x) && b.includes(x.slice(0,-1)))) them(a, b); }
  mau.sort((a,b)=>b.dai-a.dai);
}
const soIt = t => NGON_NGU==='fr' ? /^[\d,]+$/.test(t.trim()) && parseFloat(t)<2 : t.trim()==='1';
function dien(v, lay){
  return v.replace(/\{(\d+)(?:#([^#}]*)#([^}]*))?\}/g, (_,n,mot,nhieu) => mot===undefined ? dichPhan(lay['{'+n]||'') : soIt(lay['{'+n]||'') ? mot : nhieu)
    .replace(/<(\/?)(\d+)(\/?)>/g, (_,a,n,b) => `<${a}${lay['<'+n] ?? n}${b}>`);
}
// Trả về câu đã dịch, hoặc null. chat: câu có phần thay đổi thì phải đủ dài mới dịch
function tra(s, chat){
  if(/^[\d.]+đ$/.test(s) && document.querySelector('#v-st.on')) return s;   // trong sổ tay, đ là đồng chứ không phải điểm
  const k0 = (chat===true?'1':chat?'2':'0')+s; if(nho.has(k0)) return nho.get(k0);
  let r = TEN_DE.test(s) && !/<| · /.test(s) ? s : chat===true && s.length<12 && !/^Bước \d+[:.]$/.test(s) ? null : bang.get(s) ?? null;
  if(r===null) for(const m of mau){ if(chat && m.dai<15 && !/^Bước \d+[:.]$/.test(s)) break; if(!s.includes(m.moc)) continue; const x = m.re.exec(s); if(!x) continue;
    const lay = {}; m.nhom.forEach(([l,n],i)=>{ lay[l+n] = x[i+1]; });
    if(m.dai<12 && Object.entries(lay).some(([k,v])=>k[0]==='{' && laCau(v))) continue;
    if(!the(s, lay) || (m.dai<40 && Object.entries(lay).some(([k,v])=>k[0]==='{' && /[.!?] \S/.test(v)))) continue;   // mẫu ngắn không được nuốt cả câu khác
    r = dien(m.v, lay); break; }
  if(r===null && !chat && /<\d+\/>/.test(s)){ const p = s.split(/(<\d+\/>)/), q = p.map((x,i)=>i%2 || !coChu(x) ? null : tra(x.trim())); if(q.some(x=>x!==null)) r = p.map((x,i)=>q[i]??x).join(''); }   // từng dòng một
  if(r===null && !chat && /[.!?] \S/.test(s)){   // nhiều câu ghép lại: dịch từng câu, câu nào chưa có thì giữ
    const p = s.split(/(?<=[.!?](?:<\/\d+>)?) (?=\S)/), q = p.map(cau);
    if(p.length>1 && q.some(x=>x!==null)) r = q.map((x,i)=>x===null?p[i]:x).join(/^(?:ja|zh)$/.test(NGON_NGU)?'':' '); }
  if(r===null && !chat) for(const ng of [' · ',' • ',' › ',', ']) if(s.includes(ng) && !(ng.length===2 && (s.length>200 || /[.!?] \S/.test(s)))){
    const p = s.split(ng), q = p.map(x=>coChu(x) ? tra(x.trim()) : x); if(q.some((x,i)=>x!==null && x!==p[i]) && (ng.length===3 || q.every(x=>x!==null))){ r = q.map((x,i)=>x===null?p[i]:x).join(ng); break; } }
  if(r===null && !chat){ const m = /^(\p{Extended_Pictographic}\uFE0F?\s+)(.+)$/su.exec(s), x = m && tra(m[2]); if(x) r = m[1]+x; }   // biểu tượng đứng trước câu
  if(nho.size>4000) nho.clear();
  nho.set(k0, r); return r;
}
// Mẫu rất ngắn ("{0} và {1}", "Toán {0}"…) chỉ nhận số, tên riêng, hoặc cụm đã có bản dịch
const laCau = v => { const c = v.replace(/<[^>]*>/g,'').trim(); return /(^|\s)\p{Ll}|[‹“]/u.test(c) && dichPhan(v)===v; };
const cau = x => { const r = tra(x); if(r!==null || !x.endsWith('.')) return r; const b = tra(x.slice(0,-1)); return b===null ? null : b+(/^(?:ja|zh)$/.test(NGON_NGU)?'。':'.'); };
// Phần thay đổi chứa thẻ thì thẻ mở, đóng phải đủ cặp
const the = (s, lay) => Object.entries(lay).every(([k,v])=>{ if(k[0]==='<' || !v.includes('<')) return true; const mo = (v.match(/<\d+>/g)||[]).map(x=>x.slice(1)).sort().join(), dong = (v.match(/<\/\d+>/g)||[]).map(x=>x.slice(2)).sort().join(); return mo===dong; });
function dichPhan(s){
  if(!coChu(s.replace(/<[^>]*>/g,''))) return s;
  const d = /^\s*/.exec(s)[0], c = /\s*$/.exec(s)[0], g = s.trim(), r = tra(g);
  if(r!==null) return d+r+c;
  return /<\/?\d+\/?>/.test(s) ? s.split(/(<\/?\d+\/?>)/).map((p,i)=>i%2?p:dichPhan(p)).join('') : s;
}

/* ---------- Thay chữ trên trang ---------- */
const chen = n => n.nodeType===3 || (n.nodeType===1 && CHEN.has(n.nodeName) && !n.matches(BO) && !n.matches(LAY) && [...n.childNodes].every(c=>c.nodeType===8 || chen(c)));
function chuoi(ds, els){
  let s = '';
  for(const n of ds){ if(n.nodeType===3) s += n.data.replace(/[<>]/g, x=>x==='<'?'‹':'›');
    else if(n.nodeType===1){ const k = els.push(n)-1; s += n.nodeName==='BR' ? `<${k}/>` : `<${k}>${chuoi(n.childNodes, els)}</${k}>`; } }
  return s;
}
function dung(s, els){   // chuỗi đã dịch thành các nút, dùng lại đúng thẻ cũ
  const goc = document.createDocumentFragment(), dong = [goc];
  for(const p of s.split(/(<\/?\d+\/?>)/)){
    const m = /^<(\/?)(\d+)(\/?)>$/.exec(p);
    if(!m){ if(p) dong.at(-1).append(p); continue; }
    if(m[1]){ if(dong.length>1) dong.pop(); continue; }
    const e = els[m[2]]; if(!e) continue;
    dong.at(-1).append(e); if(!m[3]){ e.replaceChildren(); dong.push(e); }
  }
  return goc;
}
const thuong = new WeakMap();   // chữ web vừa dịch xong, khỏi tra lại
function dichDoan(ds, chat){
  while(ds.length && ds[0].nodeType===3 && !ds[0].data.trim()) ds = ds.slice(1);
  if(!ds.length) return;
  if(chat && ds.some(n=>n.nodeName==='BR')){ let d = []; for(const n of [...ds, null]){ if(n && n.nodeName!=='BR') d.push(n); else { dichDoan(d, chat); d = []; } } return; }
  const le = ds.length>1 || ds[0].nodeType===1;
  if(ds.every(n=>n.nodeType===3 && thuong.get(n)===n.data)) return;
  const els = [], s0 = chuoi(ds, els); if(!coChu(s0.replace(/<[^>]*>/g,''))) return;
  const s = s0.replace(/\s+/g,' ').trim(), coChuNgoai = ds.some(n=>n.nodeType===3 && coChu(n.data));
  if(chat){ const m = ds[0].parentNode && ds[0].parentNode.closest(CHAT); if(m && m.textContent.replace(/\s+/g,' ').trim()===s0.replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim()) chat = 'ca'; }   // cả tin nhắn là một câu
  const r = coChuNgoai || !le ? tra(s, chat) : null;
  if(r!==null){
    if(r===s) return;
    const d = /^\s/.test(s0)?' ':'', c = /\s$/.test(s0)?' ':'';
    if(!le){ ds[0].data = d+r+c; thuong.set(ds[0], ds[0].data); return; }
    const cho = document.createComment(''); ds[0].before(cho); const moi = dung(d+r+c, els);
    const danh = document.createTreeWalker(moi, 4); while(danh.nextNode()) thuong.set(danh.currentNode, danh.currentNode.data);
    ds.forEach(n=>{ if(n.parentNode===cho.parentNode) n.remove(); }); cho.replaceWith(moi); return;
  }
  if(chat || !le){ if(!chat && window.DICH_THIEU) window.DICH_THIEU.add(s); return; }
  for(const n of ds) n.nodeType===3 ? dichDoan([n]) : di(n, true, false);
}
function thuocTinh(e){ for(const a of THUOC) if(e.hasAttribute(a)){ const v = e.getAttribute(a).trim(); if(!coChu(v)) continue; const r = tra(v.replace(/\s+/g,' ')); if(r!==null && r!==v) e.setAttribute(a, r); else if(r===null && window.DICH_THIEU) window.DICH_THIEU.add(v); } }
function di(e, bat, chat){
  if(e.nodeType===1){
    if(e.matches(LAY)) bat = true; else if(e.matches(BO)){ bat = false; if(e.nodeName==='svg' || e.nodeName==='SCRIPT' || e.nodeName==='STYLE' || e.classList.contains('katex') || e.classList.contains('may-o')) return; if(!e.closest('[lang=vi]')) e.lang = 'vi'; }
    if(!bat && e.nodeName==='B' && NHAN.has(e.textContent.trim())){ e.textContent = tra(e.textContent.trim()) ?? e.textContent; return; }
    if(e.matches(CHAT)) chat = true;
    if(bat){ thuocTinh(e); if(e.nodeName==='OPTION' && !e.hasAttribute('value')) e.setAttribute('value', e.value); }
  }
  let ds = []; const xa = () => { if(ds.length && bat) dichDoan(ds, chat); ds = []; };
  for(const c of [...e.childNodes]){ if(c.nodeType===8) continue; if(bat && chen(c)){ ds.push(c); if(c.nodeType===1) thuocCon(c); continue; } xa(); if(c.nodeType===1) di(c, bat, chat); }
  xa();
}
const thuocCon = e => { thuocTinh(e); for(const c of e.children) thuocCon(c); };
function batO(e){ for(let p = e; p && p.nodeType===1; p = p.parentNode){ if(p.matches(LAY)) return true; if(p.matches(BO)) return false; } return true; }
// Chữ nằm trong thẻ in đậm… thì câu đầy đủ nằm ở thẻ ngoài
function khoi(e){ while(e && e!==document.body && chen(e) && e.parentNode && e.parentNode.nodeType===1) e = e.parentNode; return e; }
function xuLi(ds){
  const lam = new Set();
  for(const m of ds){ if(!m.target.isConnected) continue;
    if(m.type==='attributes'){ if(batO(m.target)) thuocTinh(m.target); continue; }
    const e = khoi(m.type==='characterData' ? m.target.parentNode : m.target); if(!e || e.nodeType!==1) continue;
    // Thêm nguyên khối vào khung lớn thì chỉ dịch khối mới
    const khoiMoi = m.type==='childList' && [...m.addedNodes]; if(khoiMoi && khoiMoi.length && khoiMoi.every(n=>n.nodeType===1 && !chen(n))) khoiMoi.forEach(n=>lam.add(n)); else lam.add(e);
  }
  const ds2 = [...lam].filter(e=>e.isConnected);
  for(const e of ds2) if(!ds2.some(x=>x!==e && x.contains(e))) di(e, batO(e), !!e.closest(CHAT));
  canh.takeRecords();
}
const canh = new MutationObserver(xuLi);
window.DICH_TRA = s => dichPhan(s);   // cho chỗ cần chữ đã dịch mà không đi qua trang

fetch(`/ngon-ngu/${NGON_NGU}.json?${NGON_NGU_BAN}`).then(r=>{ if(!r.ok) throw new Error(r.status); return r.json(); }).then(tu => {
  nap(tu); di(document.body, true, false);
  canh.observe(document.body, {childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:THUOC});
}).catch(e=>{ console.warn('Chưa tải được bản dịch', e); document.documentElement.lang = 'vi'; }).finally(()=>document.documentElement.classList.remove('cho-dich'));
})();
