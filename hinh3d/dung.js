/* Tự vẽ hình: đọc câu tiếng Việt (gõ hoặc nói) rồi dựng hình đúng số đo. Chạy hẳn trên máy em, không gửi câu đi đâu.
   H3.dung(câu, p) trả về {bai: {tam, R, cam, ts, ve}, kq: [[tên, giá trị]], chuaHieu: [đoạn chưa hiểu], tuChon: [số web tự chọn vì đề chưa cho], lech: [số đo trong câu không khớp với hình], loi}
   p: số em đang kéo trên thanh. Cách làm: (1) tach() đổi câu thành dạng chuẩn không dấu, tên điểm viết hoa, cạnh a viết là α; (2) tìm khối chính và đáy; (3) tìm đỉnh;
   (4) dựng các điểm phụ; (5) vẽ thêm đường, mặt cắt, khoảng cách, góc. Mẫu câu nào đã hiểu thì xoá khỏi câu, phần còn lại báo là chưa hiểu.
   Thêm mẫu câu thì thêm một dòng an(...), thử bằng "node scripts/kiem-ve-hinh.mjs". */
(() => {
const {V} = H3, {cong, tru, nhan, noi, dai, dv, cham, cheo} = V, DO = 180/Math.PI, can = Math.sqrt;
const so = (x,n=2) => (Math.abs(x)<5e-7?0:x).toLocaleString('vi-VN',{maximumFractionDigits:n});
const boDau = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D');

/* ---------- 1. Đổi câu về dạng chuẩn ---------- */
// Từ không dấu có thể gặp trong câu: không được hiểu nhầm là tên điểm
const TU = new Set(('hinh khoi chop tu dien lang tru dung lap phuong hop chu nhat non cau mat phang mp day la co cac canh ben vuong goc voi tam giac deu can thoi thang binh hanh luc ngu trung diem cua trong giao nhau cat tai va cho ve noi dung tinh bang cao dai rong ban kinh duong sinh dinh truc ngoai noi tiep khoang cach tu den giua so do the tich dien song di qua chua thuoc nam tren sao lay goi ke len xuong chieu doi xung chan ha hai ba bon bay chin muoi mot tat ca deu canh lan luot theo thiet xoay quanh ma biet rang em bi an minh ban hay giup toi thay cung doi kich thuoc mau to doan duong tron nhung moi xoa them nua roi thi se nay kia phia chia phan nhan dm cm mm km met de diem goc toa do phan giac nghieng thuong bat ki ky khi do hon cho dau ra ta bo bang bai cau hoi ve ho gan sang dat co gi no nen neu gian bac cach cai cam chan chi con dan dam dao giai gio hao kem kha khac lai lam lao le li loai mai man mang mi mon ngon nhac nha nhan nhanh nhe on oi pha phai phan san sap soi son sam hong den ong anh chi ban can ho hon hinh khong nghi dinh danh lon nho ngang doc gap bo moc mop nang nong sin cos tan cot hinh').split(' '));
const CHU = {'ét':'S','ớt':'S','sờ':'S','bê':'B','bờ':'B','xê':'C','cờ':'C','đê':'D','dê':'D','mờ':'M','nờ':'N','hát':'H','ô':'O','ca':'','pê':'P','quy':'Q','ê':'E','giê':'G','gờ':'G'};
const SO = {'không':0,'một':1,'hai':2,'ba':3,'bốn':4,'tư':4,'năm':5,'sáu':6,'bảy':7,'bẩy':7,'tám':8,'chín':9,'mười':10};
const TRUOC_SO = /^(?:bang|canh|cao|=|√|kinh|dai|rong|chia|\/|phan|day|ben|sinh|la|goc|:)$/;
function tach(cau){
  let s = cau.normalize('NFC').replace(/(?:cái )?kim tự tháp|(?:cai )?kim tu thap/gi,'hình chóp tứ giác đều').replace(/[’′‘`´]/g,"'").replace(/''/g,"''").replace(/²/g,'^2').replace(/sqrt/gi,'√').replace(/[∆△Δ]/g,' tam giác ').replace(/⊥/g,' vuông góc ').replace(/∥|\/\//g,' song song ').replace(/∩/g,' cắt ').replace(/∈/g,' thuộc ').replace(/[–−]/g,'-').replace(/°/g,' độ ');
  s = s.replace(/\$|\\/g,' ').replace(/([A-Z])[1₁](?=[A-Z\s.,;)]|$)/g,"$1'");
  if(!/\p{Ll}/u.test(s)) s = s.toLowerCase();
  const th = [...s.matchAll(/\d+(?:[.,]\d+)?|(?:\p{L}'*)+|\n|[^\s]/gu)].map(m=>({g:m[0], i:m.index, e:m.index+m[0].length}));
  const ra = [];
  for(let i=0;i<th.length;i++){ const t = th[i], g = t.g, th0 = g.toLowerCase(), k = boDau(th0), truoc = ra.length ? ra[ra.length-1] : {c:''}, sau = th[i+1] ? boDau(th[i+1].g.toLowerCase()) : '', day = (c,loai) => ra.push({c, g, i:t.i, e:t.e, loai});
    if(/^\d/.test(g)){ day(g.replace(',','.'),'so'); continue; }
    if(/^(?:căn|can)$/.test(th0) && (/^[\d(]/.test(sau) || /^(?:bac|hai|ba|nam|sau|bay|muoi)$/.test(sau) && (th0==='căn' || sau!=='ba'))){ day('√'); if(sau==='bac'){ i++; if(th[i+1] && /^(?:hai|2)$/.test(boDau(th[i+1].g.toLowerCase()))) i++; } if(th[i+1] && /^(?:cua|cua)$/.test(boDau(th[i+1].g.toLowerCase()))) i++; continue; }
    if(th0 in SO && (TRUOC_SO.test(truoc.c) || (th0==='không' && truoc.loai==='so')) && !/^(?:canh|mat|duong|diem|dinh)$/.test(sau)){ day(String(SO[th0]),'so'); continue; }
    if(/^(?:chia|phan|tren)$/.test(k) && (truoc.loai==='so'||truoc.c==='α') && /^(?:\d|hai|ba|bon|tu|nam|sau|can)/.test(sau)){ day('/'); continue; }
    if(/^phay$/.test(k) && truoc.loai==='d'){ truoc.c += "'"; truoc.g += "'"; truoc.e = t.e; continue; }
    if(/^(?:cm|dm|mm|km|m|mét|met|cen|xentimet)$/.test(th0) && (truoc.loai==='so') && !/^(?:la|thuoc|nam)$/.test(sau)){ day('~'+(k==='met'?'m':k),'dv'); continue; }
    const mot = /^a$/i.test(g);
    if(mot && g==='a' && /^(?:=|bang)$/.test(sau) && !/^d$/.test(truoc.loai||'')){ day('α'); continue; }
    if(mot && (truoc.loai==='so' && truoc.c!=='√' || /^(?:bang|=|canh|cao|kinh|theo|\/|dai|rong|sinh|α|ben|day)$/.test(truoc.c)) && !(g==='A' && /^(?:=)$/.test(truoc.c) && /^[a-z]'?$/.test(sau)) && !(/^[a-z]'?$/.test(sau) && sau!=='m') && !/^(?:la)$/.test(sau)){ day('α'); continue; }
    if(CHU[th0]!==undefined && CHU[th0] && ((truoc.loai==='d') || /^[a-z]'?$/.test(sau) || CHU[th[i+1]&&th[i+1].g.toLowerCase()])){ day(CHU[th0],'d'); continue; }
    const thuan = g.replace(/'/g,''), hoa = /^[A-Z]+$/.test(thuan) && thuan.length<=8;
    if(hoa){ day(g,'d'); continue; }
    if(/^[A-Za-z]+$/.test(thuan)){
      const diem = /^[a-ik-qs]+$/.test(thuan.toLowerCase()) && new Set(thuan.toLowerCase()).size>=(g.includes("'")?1:thuan.length) && thuan.length<=8;
      const doanSo = /^(?:so|do|ba|ca|da|ma|an|am|di|me)$/.test(k) && /^(?:=|vuong|bang)$/.test(sau) && !(k==='do' && truoc.loai==='so');
      if(/^[xyz]$/i.test(g)){ day(k,'bien'); continue; }
      if(diem && (!TU.has(k) || thuan.length===1 || doanSo)){ day(g.toUpperCase(),'d'); continue; }
    }
    day(k==='bang' ? '=' : g==='\n' ? ';' : k);
  }
  // Nối các chữ đọc rời: "S A B C D", "S. ABCD"
  const kq = []; const MOI = /^(?:trung|trong|tam|giao|hinh|diem|chan|truc|mot)$/;
  for(let i=0;i<ra.length;i++){ const t = ra[i], c = kq[kq.length-1];
    if(t.loai==='d' && c && c.loai==='d' && (t.c.replace(/'/g,'').length===1 || c.c.replace(/'/g,'').length===1)){ const n1 = ra[i+1], n2 = ra[i+2]; const tachRa = n1 && (/^(?:thuoc|nam)$/.test(n1.c) || (n1.c==='la' && n2 && MOI.test(n2.c) && !/^(?:vuong|chu|thoi|thang|binh)$/.test((ra[i+3]||{}).c||''))); if(!(tachRa && c.c.replace(/'/g,'').length>=2)){ c.c += t.c; c.g += t.g; c.e = t.e; continue; } }
    kq.push({...t}); }
  // Chấm trong S.ABCD, ABC.A'B'C'
  for(let i=1;i<kq.length-1;i++) if(kq[i].c==='.' && kq[i-1].loai==='d' && kq[i+1].loai==='d' && kq[i+1].c.replace(/'/g,'').length>2){ kq[i-1].c += '.'+kq[i+1].c; kq[i-1].e = kq[i+1].e; kq.splice(i,2); i--; }
  for(let i=1;i<kq.length-1;i++) if(kq[i-1].c==='(' && kq[i].loai==='d' && kq[i+1].c===')'){ kq[i-1].c = '('+kq[i].c+')'; kq[i-1].e = kq[i+1].e; kq[i-1].loai = 'mp'; kq.splice(i,2); }
  const dvi = kq.find(t=>t.loai==='dv'); let chuoi = ' '; const the = [];
  for(const t of kq){ if(t.loai==='dv'){ continue; } the.push({a:chuoi.length, b:chuoi.length+t.c.length, i:t.i, e:t.e, c:t.c}); chuoi += t.c+' '; }
  return {chuoi, the, goc:s, dvi:dvi ? dvi.c.slice(1) : ''};
}

/* ---------- Viết số đẹp: 2√3, a√2/2 ---------- */
function canDep(x){
  if(Math.abs(x)<1e-9) return '0';
  for(let q=1;q<=144;q++){ const p = x*x*q, r = Math.round(p); if(r && Math.abs(p-r)<1e-7*Math.max(1,r) && r*q<4e6){ let n = r*q, k = 1; for(let i=2;i*i<=n;i++) while(n%(i*i)===0){ n /= i*i; k *= i; } const u = (a,b)=>b?u(b,a%b):a, g = u(k,q), t = k/g, m = q/g; if(n>60 || m>40 || t>999) return null; return {t, n, m}; } }
  return null;
}
function vietSo(x, mu, coA, them=''){
  const d = canDep(x), a = coA && mu ? 'a'+(mu===2?'²':mu===3?'³':'') : '';
  if(!d || d==='0') return so(x)+(a||them ? ' ' : '')+them+a;
  const tu = (d.t===1 && (d.n>1||a||them) ? '' : so(d.t,0))+them+a+(d.n>1?'√'+d.n:''), s = tu+(d.m>1?'/'+d.m:'');
  return d.n===1 && !a && !them ? so(x) : d.n===1 && d.m===1 ? s : s+(a ? '' : ' ≈ '+so(them?x*Math.PI:x));
}

/* ---------- Dựng hình ---------- */
const DD = "(?:[A-Z]'*)", D2 = `(${DD}${DD})(?![A-Z'])`, D1 = `(${DD})(?![A-Z'.])`, EX = "((?=[\\dα√])(?:\\d+(?:\\.\\d+)?(?: \\*)?)? ?α?(?: ?√ ?\\d+)?(?: ?\\/ ?(?:√ ?)?\\d+)?)", CD = '(?:canh ben |canh huyen |canh day |canh |duong cheo |duong cao |duong thang |doan thang |doan |duong |tia )?';
const MP = `(?:mat phang |mp |mat ben |mat cheo |mat )?((?:day )?\\((?:${DD})+\\)|(?:${DD}){3,}|(?:mat phang |mat )?day)(?![A-Z'])`, LA = '(?:la |= |co do dai la |co do dai = |dai )';
const ten = s => s.match(/[A-Z]'*/g) || [];
function lam(cau, p={}){
  const {chuoi, the, goc, dvi} = tach(cau); let s = chuoi, coA = false, A = 1, moi = false;
  const T = {}, ts = [], kq = [], tuChon = [], lech = [], ve = [], mat = [], lens = {}, gocs = [], canh = new Map(), mp = {}, kiem = [];
  const an = (mau, fn) => { const re = new RegExp('(?<= )'+mau+'(?= )','g'); let m; while((m = re.exec(s))){ if(fn(m)===false){ re.lastIndex = m.index+1; continue; } s = s.slice(0,m.index)+'_'.repeat(m[0].length)+s.slice(m.index+m[0].length); moi = true; } };
  const co = mau => new RegExp('(?<= )'+mau+'(?= )').test(s);
  const bieu = t => { t = t.replace(/ |\*/g,''); const m = /^(\d+(?:\.\d+)?)?(α)?(?:√(\d+))?(?:\/(√)?(\d+))?$/.exec(t); if(!m || !t) return null; if(m[2]) coA = true; let x = (m[1]?+m[1]:1)*(m[2]?A:1)*(m[3]?can(+m[3]):1)/(m[5]?(m[4]?can(+m[5]):+m[5]):1); return {x, chu:t.replace('α','a').replace('.',','), a:!!m[2]}; };
  // Số lấy từ câu thành thanh kéo
  const keo = (k, tn, x, {goc:g, ti, chu}={}) => { if(ts.some(t=>t.k===k)) return p[k] ?? x; const r = g ? [5,85,1] : ti ? [.05,.95,.01] : [x*.3, x*2.2, x>8?.1:x>1.5?.05:.01];
    ts.push({k, ten:tn, tu:r[0], den:g?Math.max(85,Math.min(175,x+20)):r[1], buoc:r[2], dau:x, hien:v => Math.abs(v-x)<1e-9 && chu ? chu+(g?'°':'') : (coA&&!g&&!ti&&Math.abs(v-1)<1e-9?'':so(v))+(g?'°':ti?'':coA?'a':dvi?' '+dvi:'')}); return p[k] ?? x; };
  const key = d => ten(d).sort().join('-');
  const len = d => { const k = key(d); if(k in lens) return lens[k]; const [P,Q] = ten(d); return T[P] && T[Q] ? dai(tru(T[P],T[Q])) : undefined; };
  const datLen = (d, e, goi) => { const k = key(d); if(k in lens) return; const t0 = ts.length; lens[k] = keo('d'+k, goi||d, e.x, {chu:e.chu}); kiem.push(['dai', d, ()=>lens[k], e.chu, t0]); };
  const dim = {};  let cauNT, hoi = false; const HOI = /\b(?:nao|bao nhieu|khang dinh|menh de|dang thuc|lam tron|hinh duoi|hinh ve|hinh ben|tham khao|minh hoa|dung sai|tra loi|don vi|dap an|khi do|ket qua)\b/;
  const biet = (...n) => n.every(x=>T[x]);

  const viTri = m => { const t = the.filter(x=>x.a>=m.index && x.b<=m.index+m[0].length); return t.length ? [t[0].i,t[t.length-1].e] : [0,0]; };
  an('α = (\\d+(?:\\.\\d+)?)', m=>{ A = +m[1]; });
  const so1 = A!==1;
  /* --- Hệ trục Oxyz --- */
  const SO_ = '(-? ?\\d+(?:\\.\\d+)?(?: \\/ \\d+)?)', doc = t => { const q = t.replace(/ /g,'').split('/'); return q[1] ? q[0]/q[1] : +q[0]; }; let oxyz = co('(?:oxyz|truc toa do|he toa do|toa do)'); an('(?:trong )?(?:khong gian )?(?:voi )?(?:he )?(?:truc )?(?:toa do )?oxyz',()=>{});
  const TD = `\\( ${SO_} [;,] ${SO_} [;,] ${SO_} \\)`;
  let cauOxyz = [];
  an(`(?:mat cau |hinh cau |khoi cau )(?:\\(${DD}\\) )?(?:co )?tam (?:la )?(${DD})? ?${TD} (?:va |, )?(?:co )?ban kinh (?:${DD} )?(?:= |la )?${EX}`, m=>{ oxyz = true; const I = [2,3,4].map(i=>doc(m[i])), n = m[1]||'I'; T[n] = I; cauOxyz.push({O:I, R:keo('R','Bán kính',bieu(m[5]).x), n}); });
  an(`(?:diem |dinh )?(${DD}) (?:= |co toa do |la )?${TD}`, m=>{ oxyz = true; T[m[1]] = [2,3,4].map(i=>doc(m[i])); });
  const BP = b => `(?:\\( ${b} (?:([-+]) (\\d+(?:\\.\\d+)?) )?\\)|${b}) \\^ 2`;
  an(`(?:mat cau |hinh cau )?(?:\\(${DD}\\) )?(?:co phuong trinh )?(?:: |la )?${BP('x')} \\+ ${BP('y')} \\+ ${BP('z')} = (\\d+(?:\\.\\d+)?)`, m=>{ oxyz = true; const I = [1,3,5].map(i=>m[i+1] ? (m[i]==='-'?1:-1)*m[i+1] : 0); T.I = I; cauOxyz.push({O:I, R:can(+m[7]), n:'I'}); });
  an(`(?:mat phang |mp )?(?:\\(?(${DD})\\)? )?(?:co phuong trinh )?(?:: |la )?((?:[-+] )?(?:\\d+(?:\\.\\d+)? )?[xyz](?: [-+] (?:\\d+(?:\\.\\d+)? )?[xyz])*(?: [-+] \\d+(?:\\.\\d+)?)?) = ${SO_}`, m=>{ const n = [0,0,0]; let d = doc(m[3]); for(const [,dau,h,b] of m[2].matchAll(/([-+])? ?(\d+(?:\.\d+)?)? ?([xyz])?/g)){ if(!h && !b) continue; const v = (dau==='-'?-1:1)*(h?+h:1); if(b) n['xyz'.indexOf(b)] += v; else d -= v; } if(dai(n)<1e-9) return false; oxyz = true; const N = m[1] && m[1].replace(/[()]/g,'') || 'P'; mp[N] = {n, d, ten:'('+N+')', oxyz:true}; });

  /* --- 2. Khối chính --- */
  let khoi = null, dinh = '', day = [], tren = [], kieu = '', deu = false, dung = true;
  const DAYS = [['hinh vuong','vuong',4],['hinh chu nhat','cn',4],['hinh thoi','thoi',4],['hinh binh hanh','bh',4],['hinh thang vuong can','thang',4],['hinh thang vuong','thang',4],['hinh thang can','thangcan',4],['(?:nua luc giac deu)','nuaLG',4],['hinh thang','thang',4],['(?:hinh |da giac )?luc giac(?: deu)?','luc',6],['(?:hinh |da giac )?ngu giac(?: deu)?','ngu',5],['tu giac(?: loi)?','tg4',4],['tam giac','tg',3]];
  const tenKhoi = '(?: (?:tu giac deu|tam giac deu|luc giac deu|ngu giac deu|deu|tu giac|tam giac|luc giac|ngu giac|dung|xien|chu nhat))*';
  const coTen = new RegExp(`(?<= )(?:chop|tu dien|lang tru|lap phuong|hop)(?:${tenKhoi}) (?:co )?(?:ten )?(?:la )?(?:${DD}){4,}`).test(s) || new RegExp(`(?<= )(?:chop|tu dien|lang tru|lap phuong|hop)(?:${tenKhoi}) (?:${DD})+\\.`).test(s);
  an(`(?:hinh |khoi )?(chop cut|chop|tu dien|lang tru|lap phuong|hop)(${tenKhoi})(?: (?:co )?(?:ten )?(?:la )?((?:${DD})+(?:\\.(?:${DD})+)?)(?= ))?`, m=>{
    if(khoi || (!m[3] && coTen) || (m[1]==='hop' && co('lap phuong'))) return false; khoi = m[1]; const t = m[2]||'', n = m[3]||''; deu = /deu/.test(t); const so = /tu giac/.test(t)?4:/tam giac/.test(t)?3:/luc giac/.test(t)?6:/ngu giac/.test(t)?5:0; let ds = ten(n);
    if(/chu nhat/.test(t)) kieu = 'cn'; if(khoi==='lang tru') dung = !/xien/.test(t); if(khoi==='hop' && kieu!=='cn') dung = /dung/.test(t);
    if(khoi==='chop'||khoi==='tu dien'){ if(ds.length>=4){ if(khoi==='chop' || /^(?:S|O)$/.test(ds[0])){ dinh = ds[0]; day = ds.slice(1); } else { dinh = ds[0]; day = ds.slice(1); } } else { dinh = 'S'; day = null; } if(khoi==='tu dien' && !n){ dinh = 'A'; day = ['B','C','D']; } day = day || (so ? 'ABCDEF'.slice(0,so).split('') : null); }
    else { if(ds.length>=6){ const h = ds.length/2; day = ds.slice(0,h); tren = ds.slice(h); } else { const k = khoi==='lang tru' ? so||(ds.length>=3?ds.length:0) : 4; day = ds.length>=3 && ds.length===k ? ds : k ? 'ABCDEF'.slice(0,k).split('') : null; } }
    if(so && deu) kieu = {3:'deu',4:'vuong',5:'ngu',6:'luc'}[so]; else if(so && !deu && so!==3) kieu = {4:'tg4',5:'ngu',6:'luc'}[so]; });
  // Khối tròn xoay, mặt cầu
  let tron = null; if(!khoi && !cauOxyz.length) an('(?:ve )?(?:mot )?(?:hinh |khoi |mat )?(non|tru|cau)(?: tron xoay| tron)?(?! noi| ngoai)', m=>{ if(tron) return; tron = {k:m[1]}; });
  if(co('cut')) return {loi:'cut', chuaHieu:[], tuChon, lech, kq:[]};
  if(khoi && oxyz && Object.keys(T).length>=4){ khoi = null; kieu = ''; day = []; }
  /* --- Kích thước --- */
  if(khoi==='hop' || khoi==='lap phuong' || tron) an(`(?:co )?(?:cac |ba )?(?:kich thuoc )(?:lan luot )?(?:la |= )?${EX} (?:, |x |va |nhan |; )?${EX} (?:, |x |va |nhan |; )*${EX}`, m=>{ [dim.dai,dim.rong,dim.cao] = [1,2,3].map(i=>bieu(m[i])); });
  if(khoi==='hop' && (dim.rong || co('rong')) && !co('hinh binh hanh')) kieu = 'cn', dung = true;
  an(`(?:(?:co )?(?:tat ca |tat ca cac |cac )?canh (?:deu )?)= (?:nhau va = )?${EX}(?= )`, m=>{ const e = bieu(m[1]); if(/tat ca/.test(m[0]) || khoi==='tu dien') dim.ben = e; dim.day = e; if(/tat ca/.test(m[0]) && khoi==='lang tru') dim.cao = e; });
  const KT = (mau, k) => an(`(?:co |va |voi )?${mau} (?:${DD}{1,2} )?(?:= |la |dai |co do dai |do dai )*${EX}`, m=>{ const e = bieu(m[1]); if(!e) return false; dim[k] = dim[k]||e; });
  KT('(?:do dai )?canh day','day'); KT('(?:do dai )?(?:cac )?canh ben','ben'); KT('(?:duong cao|chieu cao|cao)(?: hinh chop| khoi chop| hinh lang tru| lang tru)?(?: ha tu dinh)?','cao'); KT('(?:do dai )?duong sinh','sinh'); KT('ban kinh(?: duong tron)?(?: day)?','r'); KT('duong kinh(?: day)?','kinh'); KT('(?:chieu )?dai','dai'); KT('(?:chieu )?rong','rong'); KT('the tich','V');
  an(`goc (?:o )?dinh (?:= |la )?(\\d+(?:\\.\\d+)?)(?: do)?`, m=>{ dim.goc = +m[1]; });
  an(`(?:do dai )?canh (?:dai )?(?:la )?${EX}`, m=>{ const e = bieu(m[1]); if(!e) return false; dim.day = dim.day||e; });

  /* --- Số đo các đoạn và góc trong câu --- */
  const quanHe = [];
  an(`(\\d+ )?((?:${DD}){2}(?: = (?:${DD}){2})*) = (\\d+(?:\\.\\d+)?)?(?: \\/ (\\d+))? ?(?:${DD}){2}(?![A-Z'])(?! =)`, m=>{ const t = m[0].slice((m[1]||'').length).split(' = '), b = t.pop(), B = b.match(/[A-Z]'*[A-Z]'*$/)[0], hs = (m[3]?+m[3]:1)/(m[4]?+m[4]:1)/(m[1]?+m[1]:1); const ds = t.map(x=>x.trim()); if(m[3]===undefined && !m[1] && ds.length){ quanHe.push({bang:[...ds,B]}); return; } ds.forEach(d=>quanHe.push({d,B,hs,chu:`${m[1]||''}${d} = ${b}`})); });
  an(`${CD}((?:${DD}){2}(?: = ${CD}(?:${DD}){2})*|${CD}(?:${DD}){2}(?: (?:,|va) ${CD}(?:${DD}){2})+(?= (?:cung|deu))) (?:cung |deu )?${LA}+${EX}`, m=>{ const e = bieu(m[2]); if(!e) return false; const ds = m[1].match(new RegExp(`(?:${DD}){2}`,'g')); ds.forEach(d=>datLen(d,e)); });
  for(const mg of [`goc (?:nhon )?((?:${DD}){3}|${DD}) (?:cua day )?(?:= |la )+(\\d+(?:\\.\\d+)?)(?: do)?`, `((?:${DD}){3}) = (\\d+(?:\\.\\d+)?) do`]) an(mg, m=>{ gocs.push({n:ten(m[1]), x:keo('g'+m[1],'Góc '+m[1],+m[2],{goc:1}), chu:m[2]}); });
  const gocMP = [];   // góc giữa ... bằng ... độ
  an(`(?:(?:tao|hop) voi )?goc (?:tao boi |hop boi )?(?:giua )?${CD}${D2} (?:va|voi) ${MP} (?:= |la )+(\\d+(?:\\.\\d+)?)(?: do)?`, m=>{ gocMP.push({d:m[1], m:m[2], x:keo('q'+gocMP.length,`Góc giữa ${m[1]} và ${m[2]}`.replace('day','đáy'),+m[3],{goc:1}), chu:m[3]}); });
  an(`${CD}${D2} (?:tao|hop) (?:voi )?${MP} (?:mot )?goc (?:= |la )?(\\d+(?:\\.\\d+)?)(?: do)?`, m=>{ gocMP.push({d:m[1], m:m[2], x:keo('q'+gocMP.length,`Góc giữa ${m[1]} và ${m[2]}`.replace('day','đáy'),+m[3],{goc:1}), chu:m[3]}); });
  an(`goc giua ${MP} (?:va|voi) ${MP} (?:= |la )+(\\d+(?:\\.\\d+)?)(?: do)?`, m=>{ gocMP.push({d:null, m0:m[1], m:m[2], x:keo('q'+gocMP.length,`Góc giữa ${m[1]} và ${m[2]}`.replace(/day/g,'đáy'),+m[3],{goc:1}), chu:m[3]}); });
  an(`goc (?:giua )?(?:canh ben|cac canh ben) (?:va|voi) (?:mat phang |mat )?day (?:= |la )+(\\d+(?:\\.\\d+)?)(?: do)?`, m=>{ gocMP.push({ben:1, x:keo('q'+gocMP.length,'Góc giữa cạnh bên và đáy',+m[1],{goc:1}), chu:m[1]}); });
  an(`goc (?:giua )?(?:mat ben|cac mat ben) (?:va|voi) (?:mat phang |mat )?day (?:= |la )+(\\d+(?:\\.\\d+)?)(?: do)?`, m=>{ gocMP.push({matBen:1, x:keo('q'+gocMP.length,'Góc giữa mặt bên và đáy',+m[1],{goc:1}), chu:m[1]}); });

  /* --- Loại đáy --- */
  const tgDB = [];   // tam giác đặc biệt: {n:[3 điểm], deu, vuong, can}
  an(`(?:(?:co )?(?:mat ben |mat |day )?(?:la )?)?(?:tam giac )(${DD}${DD}${DD}) (?:va (${DD}${DD}${DD}) )?(?:la )?(?:tam giac )?((?:deu|vuong can|vuong|can)(?= ))(?: (?:tai|o|dinh) (${DD})(?![A-Z']))?`, m=>{ [m[1],m[2]].filter(Boolean).forEach(x=>tgDB.push({n:ten(x), deu:m[3]==='deu', vuong:/vuong/.test(m[3])?m[4]||'?':'', can:/can/.test(m[3])?m[4]||'?':''})); });
  an(`(?:(?:co )?mat (?:ben )?)\\(?(${DD}${DD}${DD})\\)? la tam giac ((?:deu|vuong can|vuong|can)(?= ))(?: (?:tai|o) (${DD})(?![A-Z']))?`, m=>{ tgDB.push({n:ten(m[1]), deu:m[2]==='deu', vuong:/vuong/.test(m[2])?m[3]||'?':'', can:/can/.test(m[2])?m[3]||'?':''}); });
  let tamTen = '', taiThang = null, loaiDay = null, tenDay = null;
  const loai = `(${DAYS.map(d=>d[0]).join('|')})`;
  if(khoi!=='lap phuong') an(`(?:co )?(?:mat )?(?:day |tu giac )?((?:${DD}){3,6} )?(?:la |co dang )?(?:mot )?${loai}(?: ((?:${DD}){3,6}))?((?: (?:deu|vuong can|vuong|can))?)(?: (?:tai|o) (${DD})(?: (?:va|,) (${DD}))?(?![A-Z']))?(?: (?:co )?tam (${DD})(?![A-Z']))?`, m=>{
    if(loaiDay || (khoi && /(?:tam|cua|cac|trong|giac|hai) $/.test(s.slice(0,m.index).replace(/_/g,'')) && !/^(?:co |mat )*day/.test(m[0]))) return false; const q = DAYS.find(d=>new RegExp('^'+d[0]+'$').test(m[2])), n = ten(m[1]||m[3]||''); if(khoi && n.length && day && day.length && n.some(x=>!day.includes(x))) return false;
    if(q[1]==='tg' && !m[4] && (khoi ? !/day/.test(m[0]) : !n.length)) return false;
    tamTen = m[7]; loaiDay = q[1]; tenDay = n.length ? n : null; if(q[1]==='tg'){ const d = (m[4]||'').trim(); tgDB.unshift({day:1, n:tenDay||day, deu:d==='deu', vuong:/vuong/.test(d)?m[5]||'?':'', can:/can/.test(d)?m[5]||'?':''}); } else if(/vuong/.test(m[2]) && q[1]==='thang') taiThang = [m[5],m[6]].filter(Boolean); if(q[1]==='thang' && /vuong can/.test(m[2])) taiThang = taiThang||[]; if(!taiThang && q[1]==='thang' && m[4] && /vuong/.test(m[4])) taiThang = [m[5],m[6]].filter(Boolean); });
  if(khoi || loaiDay){
    if(!loaiDay) loaiDay = kieu || (khoi==='lap phuong' ? 'vuong' : day && day.length===3 || khoi==='tu dien' ? 'tg' : khoi==='hop' ? 'bh' : day && day.length>4 ? (day.length===6?'luc':'ngu') : khoi==='chop' && deu ? 'vuong' : day ? 'tg4' : khoi==='lang tru' ? 'tg' : 'vuong');
    if(kieu==='cn' && loaiDay==='bh') loaiDay = 'cn';
    const sd = loaiDay==='deu'?3:DAYS.find(d=>d[1]===loaiDay)[2]; if(!day || !day.length || day.length!==sd) day = tenDay && tenDay.length===sd ? tenDay : day && day.length===sd ? day : 'ABCDEF'.slice(0,sd).split('');
    if(loaiDay==='tg' && (deu || khoi==='tu dien' && deu)) loaiDay = 'deu';
  }

  // "Vẽ hình vuông ABCD rồi lấy S sao cho SA vuông góc với (ABCD)": thành hình chóp
  if(!khoi && loaiDay){ const m = new RegExp(`(?<= )${D2} vuong goc (?:voi )?(?:mat phang |mp )?\\(?((?:${DD}){3,})\\)?(?= )`).exec(s), e = m && ten(m[1]), x = e && e.find(n=>!day.includes(n)); if(x && e.some(n=>day.includes(n)) && ten(m[2]).every(n=>day.includes(n)) && !/duong thang $/.test(s.slice(0,m.index))){ khoi = 'chop'; dinh = x; an(`(?:roi |va )?(?:lay |cho |dung )(?:diem )?${x}(?: (?:sao cho|nam ngoai|ngoai))?(?: ${MP})?`,()=>{}); } }
  /* --- Quan hệ giữa các đoạn: AB = 2CD, SA = AB --- */
  const giaiQH = () => { let t = true; while(t){ t = false; for(const q of quanHe){ if(q.xong) continue; if(q.bang){ const x = q.bang.map(len).find(v=>v!==undefined); if(x!==undefined){ q.bang.forEach(d=>{ if(!(key(d) in lens) && len(d)===undefined) lens[key(d)] = x; }); q.xong = t = true; } } else { const b = len(q.B), d = len(q.d); if(b!==undefined && d===undefined){ lens[key(q.d)] = q.hs*b; q.xong = t = true; } else if(d!==undefined && b===undefined){ lens[key(q.B)] = d/q.hs; q.xong = t = true; } } } } };
  giaiQH();
  { const m = new RegExp(`(?<= )${D2} (?:cung )?vuong goc (?:voi )?${MP}(?= )`).exec(s), e = m && ten(m[1]), X = e && e.includes(dinh) ? dinh : null, F1 = X && e.find(x=>x!==X); if(X && day.includes(F1) && (/day$/.test(m[2]) || ten(m[2]).every(x=>day.includes(x)))) for(let i=0;i<2;i++) for(const B of day) if(B!==F1){ const a = len(X+F1), b = len(X+B), c = len(F1+B); if(b!==undefined && a!==undefined && c===undefined && b>a) lens[key(F1+B)] = can(b*b-a*a); else if(b!==undefined && c!==undefined && a===undefined && b>c) lens[key(X+F1)] = can(b*b-c*c); } }
  const mien = (k,tn,e,md) => { if(e) return dim[k+'_'] = keo(k,tn,e.x,{chu:e.chu}); tuChon.push(tn[0].toLowerCase()+tn.slice(1)); return keo(k,tn,md); };
  const donVi = () => { if(dim.day) return dim.day.x; const v = Object.values(lens).filter(x=>x>0); return v.length ? v.reduce((a,b)=>a+b)/v.length : coA ? A : 4; };
  const goc3 = (P,Q,R) => { const g = gocs.find(g=>g.n.length===3 ? g.n[1]===Q && [g.n[0],g.n[2]].sort().join()===[P,R].sort().join() : g.n[0]===Q); if(g){ g.dung = 1; return g.x/DO; } };
  // Giải tam giác theo cạnh, góc đã biết; thiếu thì tự chọn. Trả về toạ độ phẳng, điểm đầu ở gốc
  function tamGiac(n, tc, im){
    const [a,b,c] = n, L = {}, G = {}, K = (x,y)=>key(x+y), U = donVi(), doi = {[a]:[b,c],[b]:[a,c],[c]:[a,b]};
    for(const [x,y] of [[a,b],[b,c],[a,c]]){ const v = len(x+y); if(v!==undefined) L[K(x,y)] = v; }
    for(const x of n){ const g = goc3(doi[x][0],x,doi[x][1]); if(g) G[x] = g; }
    const dat = tc||{}; let v = dat.vuong, cn = dat.can; if(v==='?') v = n[0]; if(cn==='?') cn = dat.vuong ? v : n[0]; if(v && !doi[v]) v = ''; if(cn && !doi[cn]) cn = '';
    if(dat.deu){ let e = Object.values(L)[0]; if(e===undefined) e = im ? undefined : mien('day','Cạnh tam giác đều '+n.join(''),dim.day,U); for(const q of [K(a,b),K(b,c),K(a,c)]) L[q] = e; }
    if(v) G[v] = Math.PI/2;
    const ba = [[a,b,c],[b,c,a],[c,a,b]], lan = () => { let t = false; const dat1 = (o,k,x) => { if(o[k]===undefined && x>0 && isFinite(x)){ o[k] = x; t = true; } };
      if(cn){ const [x,y] = doi[cn]; dat1(L,K(cn,x),L[K(cn,y)]); dat1(L,K(cn,y),L[K(cn,x)]); dat1(G,x,G[y]); dat1(G,y,G[x]); if(G[cn]){ dat1(G,x,(Math.PI-G[cn])/2); } }
      for(const [x,y,z] of ba){ const X = L[K(y,z)], Y = L[K(x,z)], Z = L[K(x,y)]; if(G[y]&&G[z]) dat1(G,x,Math.PI-G[y]-G[z]); if(Y&&Z&&G[x]) dat1(L,K(y,z),can(Math.max(0,Y*Y+Z*Z-2*Y*Z*Math.cos(G[x])))); if(X&&Y&&Z){ const q = (Y*Y+Z*Z-X*X)/(2*Y*Z); if(Math.abs(q)>1) throw new Error('tam-giac'); dat1(G,x,Math.acos(q)); }
        for(const [u,w] of [[y,z],[z,y]]) if(X && G[x]){ const U1 = L[K(x,w)]; if(G[u]) dat1(L,K(x,w),X*Math.sin(G[u])/Math.sin(G[x])); else if(U1 && X>=U1-1e-9){ const q = U1*Math.sin(G[x])/X; if(q<=1) dat1(G,u,Math.asin(q)); } else if(U1 && G[x]>=Math.PI/2-1e-9) throw new Error('tam-giac'); } }
      return t; };
    const du = () => L[K(a,b)] && L[K(b,c)] && L[K(a,c)]; while(lan()); let dem = 0;
    while(!du() && dem++<6){ if(im) return null; const thieu = [[a,b],[a,c],[b,c]].filter(([x,y])=>!L[K(x,y)] && !(v && x!==v && y!==v)), [x,y] = thieu[0]||[a,b], coL = Object.keys(L).length, soG = Object.keys(G).length;
      if(!coL && dim.day && !dim.dayDung){ dim.dayDung = 1; L[K(x,y)] = mien('day','Cạnh '+x+y,dim.day); } else if(coL===2 && !v && soG<1){ G[a] = 1.1; tuChon.push('góc '+b+a+c); } else if(coL===1 && !v && soG===0){ L[K(x,y)] = mien('d'+K(x,y),'Cạnh '+x+y,null,Object.values(L)[0]*.9); } else L[K(x,y)] = mien('d'+K(x,y),'Cạnh '+x+y,null,(coL?Object.values(L)[0]*(v?1.2:.9):U)); while(lan()); }
    if(!du()) throw new Error('tam-giac');
    const AB = L[K(a,b)], AC = L[K(a,c)], BC = L[K(b,c)], x = (AB*AB+AC*AC-BC*BC)/(2*AB), y2 = AC*AC-x*x; if(y2<1e-9) throw new Error('tam-giac'); for(const q in L) if(!im && !(q in lens)) lens[q] = L[q]; return [[0,0,0],[AB,0,0],[x,can(y2),0]];
  }
  const canhDay = (d, tn) => { const ds = d.map(len).find(x=>x!==undefined); return ds!==undefined ? ds : mien('day',tn,dim.day,donVi()); };
  function tuGiac(){
    const [a,b,c,d] = day, L = (x,y)=>len(x+y), chon = (x,y,x2,y2,md) => L(x,y) ?? L(x2,y2) ?? mien('d'+key(x+y),'Cạnh '+x+y,null,md);
    if(loaiDay==='vuong'){ let s = [L(a,b),L(b,c),L(c,d),L(d,a)].find(x=>x!==undefined); const ch = L(a,c)??L(b,d); if(s===undefined && ch!==undefined) s = ch/can(2); if(s===undefined) s = mien('day',khoi==='lap phuong'?'Cạnh':'Cạnh đáy',dim.day,donVi()); return [[0,0,0],[s,0,0],[s,s,0],[0,s,0]]; }
    if(loaiDay==='cn'){ let x = L(a,b)??L(c,d)??(dim.dai&&mien('dai','Chiều dài',dim.dai)), y = L(b,c)??L(a,d)??(dim.rong&&mien('rong','Chiều rộng',dim.rong)); const ch = L(a,c)??L(b,d); if(ch!==undefined){ if(x===undefined && y!==undefined) x = can(ch*ch-y*y); else if(y===undefined && x!==undefined) y = can(ch*ch-x*x); if(!(x>0&&y>0)) throw new Error('day'); } const U = donVi(); x = x||mien('d'+key(a+b),'Cạnh '+a+b,null,U*(coA&&!so1?1:1.1)); y = y||mien('d'+key(a+d),'Cạnh '+a+d,null,x*.7); return [[0,0,0],[x,0,0],[x,y,0],[0,y,0]]; }
    if(loaiDay==='thoi' || loaiDay==='bh'){ const gA = goc3(d,a,b) ?? goc3(b,c,d), gB = goc3(a,b,c) ?? goc3(a,d,c); let g = gA ?? (gB!==undefined ? Math.PI-gB : undefined), x, y;
      if(loaiDay==='thoi'){ let s = [L(a,b),L(b,c),L(c,d),L(d,a)].find(v=>v!==undefined); const AC = L(a,c), BD = L(b,d); if(s===undefined && AC && BD) s = can(AC*AC+BD*BD)/2; if(s===undefined && dim.day) s = mien('day','Cạnh đáy',dim.day); if(g===undefined && s && AC) g = 2*Math.acos(AC/2/s); if(g===undefined && s && BD) g = 2*Math.asin(BD/2/s); if(s===undefined && g && BD) s = BD/2/Math.sin(g/2); if(s===undefined && g && AC) s = AC/2/Math.cos(g/2); if(s===undefined) s = mien('day','Cạnh đáy',dim.day,donVi()); x = y = s; }
      else { x = chon(a,b,c,d,donVi()*1.1); y = chon(a,d,b,c,x*.8); const AC = L(a,c), BD = L(b,d); if(g===undefined && BD) g = Math.acos((x*x+y*y-BD*BD)/(2*x*y)); if(g===undefined && AC) g = Math.PI-Math.acos((x*x+y*y-AC*AC)/(2*x*y)); }
      if(g===undefined){ tuChon.push('góc '+d+a+b); g = keo('gA','Góc '+d+a+b,loaiDay==='thoi'?60:65,{goc:1})/DO; } if(!(g>0)) throw new Error('day'); const D = [y*Math.cos(g),y*Math.sin(g),0]; return [[0,0,0],[x,0,0],[x+D[0],D[1],0],D]; }
    if(loaiDay==='nuaLG'){ const AD = L(a,d), s = L(a,b)??L(b,c)??L(c,d)??(AD?AD/2:canhDay([],'Cạnh đáy nhỏ')); return [[0,0,0],[s/2,s*can(3)/2,0],[1.5*s,s*can(3)/2,0],[2*s,0,0]].map(q=>[q[0],-q[1],0]); }
    if(loaiDay==='thang' || loaiDay==='thangcan'){
      // Hai đáy: mặc định AB ∥ CD; "vuông tại A và B" hoặc "AD ∥ BC" thì hai đáy là AD, BC
      let ad = false; an(`(?:co )?(?:hai )?(?:day |canh )*(?:day lon |day nho )?${D2} (?:song song (?:voi )?|, |va )(?:day lon |day nho )?${D2}`, m=>{ if(!/song song|day/.test(m[0])) return false; const k = [key(m[1]),key(m[2])].sort().join(); if(k===[key(a+d),key(b+c)].sort().join()) ad = true; else if(k!==[key(a+b),key(c+d)].sort().join()) return false; }); an(`(?:co )?(?:day lon|day nho) (?:la )?${D2}`, m=>{ if([key(a+d),key(b+c)].includes(key(m[1]))) ad = true; }); if(taiThang && taiThang.length===2 && taiThang.map(x=>x).sort().join()===[a,b].sort().join()) ad = true;
      const [P,Q,R,S] = ad ? [a,d,c,b] : [a,b,c,d], lon = L(P,Q), nho = L(R,S), b1 = L(P,S), b2 = L(Q,R);   // PQ ∥ SR
      const U = donVi(), x = lon ?? (nho ? mien('d'+key(P+Q),'Đáy '+P+Q,null,nho*2) : mien('d'+key(P+Q),'Đáy '+P+Q,dim.day,U*1.2)), y = nho ?? mien('d'+key(R+S),'Đáy '+R+S,null,x/2); let h, lui;
      if(taiThang){ h = b1 ?? (b2 && b2*b2>(x-y)**2 ? can(b2*b2-(x-y)**2) : mien('d'+key(P+S),'Cạnh '+P+S,null,x*.6)); lui = 0; if(taiThang.length && ![P,S].includes(taiThang[0])) lui = x-y; }
      else if(loaiDay==='thangcan'){ lui = (x-y)/2; const s = b1??b2; h = s ? can(s*s-lui*lui) : mien('caoThang','Chiều cao hình thang',null,x*.5); }
      else { const s = b1; lui = (x-y)*.35; h = s ? can(Math.max(s*s-lui*lui,.01)) : mien('caoThang','Chiều cao hình thang',null,x*.6); }
      if(!(h>0)) throw new Error('day'); const o = {[P]:[0,0,0],[Q]:[x,0,0],[S]:[lui,h,0],[R]:[lui+y,h,0]}; return day.map(n=>ad ? [o[n][1],o[n][0],0] : o[n]); }
    const U = donVi(); tuChon.push('hình dạng đáy'); return [[0,0,0],[U,0,0],[U*.92,U*.78,0],[U*.14,U*.56,0]];
  }

  /* --- Mặt phẳng, đường trong câu --- */
  const mpDay = {n:[0,0,1], d:0, ten:'đáy'};
  const layMP = t => { if(!t) return null; if(/day$/.test(t)) return khoi||loaiDay ? {...mpDay, ds:day} : null; const n = ten(t); if(n.length===1) return mp[n[0]]||null; if(!biet(...n)) return null; const [P,Q,R] = n.map(x=>T[x]); let k = cheo(tru(Q,P),tru(R,P)); if(dai(k)<1e-7*dai(tru(Q,P))*dai(tru(R,P))+1e-12) return null; k = dv(k); return {n:k, d:cham(k,P), ten:'('+n.join('')+')', ds:n}; };
  const chan = (P,m) => { const k = dv(m.n); return tru(P,nhan(k,cham(k,P)-m.d/dai(m.n))); }, chanD = (P,Q,R) => { const u = tru(R,Q); return noi(Q,R,cham(tru(P,Q),u)/cham(u,u)); };
  const catDT = (P,Q,m) => { const u = tru(Q,P), q = cham(m.n,u); return Math.abs(q)<1e-9*dai(u) ? null : cong(P,nhan(u,(m.d-cham(m.n,P))/q)); };
  const haiDT = (P,Q,R,S) => { const u = tru(Q,P), v = tru(S,R), w = cheo(u,v), k = cham(w,w); if(k<1e-12*cham(u,u)*cham(v,v)) return null; const r = tru(R,P); return [cong(P,nhan(u,cham(cheo(r,v),w)/k)), cong(R,nhan(v,cham(cheo(r,u),w)/k))]; };
  const tam = ds => nhan(ds.reduce(cong),1/ds.length);
  const ngoai = (P,Q,R) => { const a = tru(Q,P), b = tru(R,P), n = cheo(a,b); return cong(P,nhan(cong(nhan(cheo(b,n),-cham(a,a)),nhan(cheo(n,a),-cham(b,b))),-1/(2*cham(n,n)))).map((x,i)=>{ return x; }); };
  const them = (P,Q,mau='muc',rong=2) => { const k = key(P+Q); if(!canh.has(k)){ canh.set(k,1); ve.push(g=>g.doan(T[P],T[Q],mau,rong)); } };

  /* --- 4. Điểm phụ: làm đi làm lại tới khi không thêm được điểm nào --- */
  const datTren = (X,P,Q) => {
    let t; { const e = lens[key(P+X)]; t = e!==undefined ? e/dai(tru(T[Q],T[P])) : keo('t'+X,`Vị trí ${X}: ${P}${X} : ${P}${Q}`,.35,{ti:1}); }
      const qh = quanHe.find(q=>!q.bang && (q.d.includes(X)&&q.B.length)&&ten(q.d+q.B).every(x=>[P,Q,X].includes(x))); if(qh){ const u = ten(qh.d), w = ten(qh.B), a0 = u.find(x=>x!==X), b0 = w.includes(X) ? w.find(x=>x!==X) : null, t2 = b0 ? qh.hs/(1+qh.hs) : qh.hs; if(u.includes(X)){ qh.dung = 1; ts.pop(); t = keo('t'+X,`Vị trí ${X}: ${P}${X} : ${P}${Q}`,a0===P?t2:1-t2,{ti:1}); } }
      const qb = quanHe.find(q=>q.bang && q.bang.length===2 && q.bang.every(d=>d.includes(X)) && ten(q.bang.join('')).every(x=>[P,Q,X].includes(x))); if(qb){ ts.pop(); t = .5; }
    T[X] = noi(T[P],T[Q],t); tren_(X,[P,Q]); };
  const tren_ = (P,[Q,R]) => them(Q,R,'mo',2);
  const diemPhu = () => { let v = 0; do { moi = false;
    an(`(?:goi |lay |cho )?(?:cac |hai |ba )?(?:diem )?((?:${DD}(?:(?: ,| va|) (?=${DD}[ ,]))?)+) (?:lan luot )?la (?:cac )?(?:trung diem) (?:cua )?(?:cac |hai |ba )?(?:canh ben |canh day |canh |doan thang |doan )?((?:(?:${DD}){2}(?: ,| va)? ?)+)(?<! )`, m=>{ const n = ten(m[1]), d = m[2].match(new RegExp(`(?:${DD}){2}`,'g')); if(d.length!==n.length || d.slice(0,n.length).some(x=>!biet(...ten(x)))) return false; n.forEach((x,i)=>{ const [P,Q] = ten(d[i]); T[x] = noi(T[P],T[Q],.5); tren_(x,[P,Q]); }); });
    an(`(?:lay |ve |dung )?trung diem ${D1} (?:cua )?(?:canh |doan thang |doan )?${D2}`, m=>{ const [P,Q] = ten(m[2]); if(!biet(P,Q)) return false; T[m[1]] = noi(T[P],T[Q],.5); tren_(m[1],[P,Q]); });
    an(`(?:goi |lay )?(?:cac |hai )?(?:diem )?((?:${DD}(?:(?: ,| va|) (?=${DD}[ ,]))?){2,}) (?:lan luot )?la (?:cac )?(trong tam|tam) (?:cua )?(?:cac |hai )?(?:tam giac |mat ben |mat |hinh vuong |hinh chu nhat |hinh binh hanh )*((?:\\(?(?:${DD}){3,4}\\)?(?: ,| va)? ?){2,})(?<! )`, m=>{ const n = ten(m[1]), d = m[3].match(new RegExp(`(?:${DD}){3,4}`,'g')); if(d.length!==n.length || d.some(x=>!biet(...ten(x)))) return false; n.forEach((x,i)=>{ T[x] = tam(ten(d[i]).map(q=>T[q])); }); });
    an(`(?:goi |lay )?(?:diem )?${D1} la trong tam (?:cua )?(?:tam giac |tu dien |mat |day )?\\(?((?:${DD}){3,4})?\\)?(?![A-Z'])`, m=>{ const n = m[2] ? ten(m[2]) : day; if(!biet(...n)) return false; T[m[1]] = tam(n.map(x=>T[x])); if(n.length===3) ve.push(g=>n.forEach(x=>g.doan(T[x],T[m[1]],'mo',1.6))); });
    an(`(?:goi |lay )?(?:diem )?${D1} la (?:tam|giao diem hai duong cheo|giao diem cua hai duong cheo|giao cua hai duong cheo)(?: cua)?(?: mat)?(?: day)?(?: ${loai})?(?: day)?(?: ((?:${DD}){3,6}))?(?! (?:mat cau|duong tron))`, m=>{ const n = m[3] ? ten(m[3]) : day; if(!n || !n.length || !biet(...n)) return false; if(n.length===4){ const q = haiDT(T[n[0]],T[n[2]],T[n[1]],T[n[3]]); T[m[1]] = q[0]; them(n[0],n[2],'mo'); them(n[1],n[3],'mo'); } else T[m[1]] = tam(n.map(x=>T[x])); });
    an(`(?:goi |lay )?(?:diem )?${D1} la tam duong tron ngoai tiep (?:tam giac |tu giac |day )?((?:${DD}){3,4})?`, m=>{ const n = (m[2]?ten(m[2]):day).slice(0,3); if(!biet(...n)) return false; const [P,Q,R] = n.map(x=>T[x]); T[m[1]] = ngoai(P,Q,R); ve.push(g=>g.tron(T[m[1]],cheo(tru(Q,P),tru(R,P)),dai(tru(T[m[1]],P)),'tim',2)); });
    an(`(?:goi |lay )?(?:diem )?${D1} la truc tam (?:cua )?(?:tam giac )?(${DD}${DD}${DD})`, m=>{ const [P,Q,R] = ten(m[2]).map(x=>T[x]); if(!P||!Q||!R) return false; const O = ngoai(P,Q,R); T[m[1]] = tru(cong(cong(P,Q),R),nhan(O,2)); });
    for(const mau of [`(?:goi |lay )?(?:diem )?${D1} (?:la |= )(?:giao diem )?(?:cua )?${CD}${D2} (?:va|cat|voi) ${CD}${D2}`, `${CD}${D2} (?:cat|va|giao) ${CD}${D2} (?:cat nhau )?tai ${D1}`]) an(mau, m=>{ const dau = mau.startsWith('(?:goi'), X = dau?m[1]:m[3], a = ten(dau?m[2]:m[1]), b = ten(dau?m[3]:m[2]); if(!biet(...a,...b)) return false; const q = haiDT(...a.map(x=>T[x]),...b.map(x=>T[x])); if(!q) return false; if(dai(tru(q[0],q[1]))>1e-6*dai(tru(T[a[0]],T[a[1]]))){ lech.push(`${a.join('')} và ${b.join('')} không cắt nhau`); return; } T[X] = q[0]; for(const e of [a,b]){ const t = cham(tru(q[0],T[e[0]]),tru(T[e[1]],T[e[0]]))/dai(tru(T[e[1]],T[e[0]]))**2; if(t>1.001) them(e[0],X); else if(t<-.001) them(X,e[1]); them(e[0],e[1]); } });
    for(const mau of [`(?:goi |lay )?(?:diem )?${D1} (?:la |= )(?:giao diem )?(?:cua )?${CD}${D2} (?:va|cat|voi) ${MP}`, `${CD}${D2} cat ${MP} tai ${D1}`, `${MP} cat ${CD}${D2} tai ${D1}`]) an(mau, m=>{ const i = mau[0]==='(' && mau.startsWith('(?:goi') ? [1,2,3] : mau.startsWith('(?:mat') ? [3,2,1] : [3,1,2], X = m[i[0]], a = ten(m[i[1]]), q = layMP(m[i[2]]); if(!q || !biet(...a)) return false; const H = catDT(T[a[0]],T[a[1]],q); if(!H) return false; T[X] = H; them(a[0],a[1]); if(q.ds) ve.push(g=>toMat(g,q,'tim',.2)); });
    an(`(?:goi |lay )?(?:diem )?${D1} (?:lan luot )?la (?:hinh chieu|chan duong vuong goc|chan duong cao)(?: vuong goc)? (?:cua |ke tu |ha tu )?(?:diem |dinh )?(${DD}) (?:len |tren |xuong |den |toi )+${CD}${D2}`, m=>{ const [P,Q] = ten(m[3]); if(!biet(m[2],P,Q)) return false; ha(m[2],m[1],P,Q); });
    an(`(?:goi |lay )?(?:diem )?${D1} (?:lan luot )?la (?:hinh chieu|chan duong vuong goc|chan duong cao)(?: vuong goc)? (?:cua |ke tu |ha tu )?(?:diem |dinh )?(${DD}) (?:len |tren |xuong |den |toi )+${MP}`, m=>{ const q = layMP(m[3]); if(!q || !T[m[2]]) return false; haMP(m[2],m[1],q); });
    an(`(?:ke |ve |ha |dung |goi )+(?:duong cao |doan )?${D2} vuong goc (?:voi |xuong )?${CD}${D2}(?: tai (${DD}))?`, m=>{ const [X,H] = ten(m[1]), [P,Q] = ten(m[2]); if(!biet(X,P,Q) || T[H]) return false; ha(X,H,P,Q); });
    an(`(?:ke |ve |ha |dung |goi )+(?:duong cao |doan )?${D2} vuong goc (?:voi |xuong )?${MP}(?: tai (${DD}))?`, m=>{ const [X,H] = ten(m[1]), q = layMP(m[2]); if(!biet(X) || !q || T[H]) return false; haMP(X,H,q); });
    an(`(?:ke |ve |goi )?(?:duong cao )${D2} (?:cua |trong )?(?:tam giac )(${DD}${DD}${DD})`, m=>{ const [X,H] = ten(m[1]), o = ten(m[2]).filter(x=>x!==X); if(o.length!==2 || !biet(X,...o) || T[H]) return false; ha(X,H,...o); });
    an(`(?:goi |lay )?(?:diem )?${D1} (?:la )?(?:diem )?doi xung (?:voi |cua )?(${DD}) qua (?:diem )?${D1}`, m=>{ if(!biet(m[2],m[3])) return false; T[m[1]] = tru(nhan(T[m[3]],2),T[m[2]]); them(m[2],m[1]); });
    for(const ml of [`(?:tren )(?:cac |hai )?(?:canh |doan thang |doan )?((?:(?:${DD}){2}(?: ,| va)? ?)+)(?:lan luot )?(?:lay )(?:cac |hai )?(?:diem )?((?:${DD}(?:(?: ,| va|) (?=${DD}[ ,]))?)+)`, `(?:goi |lay |cho )?(?:cac |hai )?(?:diem )?((?:${DD}(?:(?: ,| va|) (?=${DD}[ ,]))?){2,}) (?:lan luot )?(?:la )?(?:cac |hai )?(?:diem )?(?:lan luot )?(?:nam )?(?:thuoc|tren) (?:cac |hai )?(?:canh |doan thang |doan )?((?:(?:${DD}){2}(?: ,| va)? ?)+)(?<! )`]) an(ml, m=>{ const nguoc = ml.startsWith('(?:tren'), n = ten(nguoc?m[2]:m[1]), d = (nguoc?m[1]:m[2]).match(new RegExp(`(?:${DD}){2}`,'g')); if(n.length!==d.length || d.some(x=>!biet(...ten(x)))) return false; n.forEach((X,i)=>datTren(X,...ten(d[i]))); });
    an(`(?:goi |lay |cho )?(?:diem )?${D1} (?:la )?(?:mot )?(?:diem )?(?:bat ki |bat ky )?(?:nam )?(?:thuoc|tren|o tren) (?:canh |doan thang |doan )?${D2}(?: (?:sao cho |voi |thoa man |, |va |ma )*(${DD}${DD}) (?:= |\\/ |: )(?:(\\d+(?:\\.\\d+)?)(?: \\/ (\\d+))? )?(?:lan )?(${DD}${DD})(?: = (\\d+)(?: [:\\/] (\\d+))?)?(?![A-Z']))?`, m=>{
      const [P,Q] = ten(m[2]), X = m[1]; if(!biet(P,Q)) return false; if(T[X] && dai(tru(chanD(T[X],T[P],T[Q]),T[X]))<1e-6*dai(tru(T[P],T[Q]))) return; let t; if(m[3]){ const u = ten(m[3]), w = ten(m[6]), tiLe = /[:\/] (?:lan )?[A-Z]'*[A-Z]/.test(m[0].slice(m[0].indexOf(m[3]))) || m[7]; const k = m[7] ? m[7]/(m[8]||1) : tiLe && !m[4] ? 1 : (m[4]?+m[4]:1)/(m[5]?+m[5]:1); const dau = u.includes(X) ? u.find(x=>x!==X) : null, d2 = w.includes(X) ? w.find(x=>x!==X) : null;
        if(dau && d2 && dau!==d2) t = k/(1+k); else if(dau && !d2) t = k; else if(!dau && d2){ t = 1/k; } else return false; const tuP = (dau||d2)===P ? t : 1-t; if(!(tuP>=0&&tuP<=1)) return false; t = keo('t'+X,`Vị trí ${X}: ${P}${X} : ${P}${Q}`,tuP,{ti:1}); }
      else return datTren(X,P,Q);
      T[X] = noi(T[P],T[Q],t); tren_(X,[P,Q]); });
  } while(moi && ++v<12); };
  const vuongTai = (H,P,Q,mau='do') => ve.push((g,R)=>{ const d1 = tru(P,H), d2 = tru(Q,H); if(dai(d1)>1e-6*R && dai(d2)>1e-6*R) g.vuong(H,P,Q,Math.min(R*.075,dai(d1)*.4,dai(d2)*.5),mau); });
  const ha = (X,H,P,Q) => { T[H] = chanD(T[X],T[P],T[Q]); ve.push(g=>{ g.doan(T[X],T[H],'do',3); g.doan(T[P],T[Q],'mo',1.8); g.doan(T[P],T[H],'mo',1.8); }); vuongTai(T[H],T[X],dai(tru(T[P],T[H]))>dai(tru(T[Q],T[H]))?T[P]:T[Q]); };
  const haMP = (X,H,q) => { T[H] = chan(T[X],q); const u = V.co(q.n)[0]; ve.push(g=>g.doan(T[X],T[H],'do',3)); const k = q.ds && q.ds.map(n=>T[n]).find(Q=>dai(tru(Q,T[H]))>1e-6); vuongTai(T[H],T[X],k||cong(T[H],u)); };

  /* --- 3. Dựng khối --- */
  let F = null, cao = 0, F0 = null;
  if(khoi || loaiDay){
    const db = tgDB.find(t=>t.day) || tgDB.find(t=>t.n && day && t.n.slice().sort().join()===day.slice().sort().join()), dbDay = loaiDay==='deu' ? {deu:true} : db || {};
    let doi = false;
    // Ba cạnh đôi một vuông góc
    an(`((?:${DD}){2}) (?:, |va )?((?:${DD}){2}) (?:, |va )?((?:${DD}){2}) doi mot vuong goc(?: voi nhau)?`, m=>{ if(!khoi || day.length!==3) return false; const g = [m[1],m[2],m[3]].map(ten), O = g[0].find(x=>g[1].includes(x)&&g[2].includes(x)); if(!O) return false; if(O!==dinh){ const all = [dinh,...day]; dinh = all.find(x=>x!==O && x!==day[0]) && [dinh,...day].find(x=>x!==O); const con = all.filter(x=>x!==O && x!==dinh); day = [O,...con]; } else { const all = [...day]; day = [O,all[0],all[1]]; dinh = all[2]; } doi = true; });
    let P2;
    if(doi){ const [O,b,c] = day, x = len(O+b)??mien('d'+key(O+b),O+b,dim.day,donVi()), y = len(O+c)??mien('d'+key(O+c),O+c,dim.day,x), z = len(O+dinh)??mien('d'+key(O+dinh),O+dinh,dim.day,x); P2 = [[0,0,0],[x,0,0],[0,y,0]]; lens[key(O+dinh)] = z; }
    else if(loaiDay==='tg'||loaiDay==='deu') P2 = tamGiac(day, dbDay);
    else if(loaiDay==='luc'||loaiDay==='ngu'){ const n = day.length, s0 = canhDay(day.map((x,i)=>x+day[(i+1)%n]),'Cạnh đáy'), r = s0/2/Math.sin(Math.PI/n); P2 = day.map((_,i)=>[r*Math.cos(2*Math.PI*i/n-Math.PI/2-Math.PI/n),r*Math.sin(2*Math.PI*i/n-Math.PI/2-Math.PI/n),0]); }
    else P2 = tuGiac();
    day.forEach((n,i)=>{ T[n] = P2[i]; }); giaiQH();
    const S = V.dienTich(P2), TAM = day.length===4 ? haiDT(P2[0],P2[2],P2[1],P2[3])[0] : tam(P2); if(tamTen){ T[tamTen] = TAM; if(day.length===4){ them(day[0],day[2],'mo'); them(day[1],day[3],'mo'); } } let chanO = null;   // tên chân đường cao nếu có
    if(khoi==='chop' || khoi==='tu dien' || khoi==='lang tru' || khoi==='hop' || khoi==='lap phuong'){
      const chop = khoi==='chop'||khoi==='tu dien'; if(!chop && !tren.length) tren = day.map(x=>x+"'"); const X = chop ? dinh : tren[0];
      const q0 = ['O','H','I'].find(x=>!T[x]); diemPhu();
      if(doi) F = P2[0];
      // Tâm đáy được nhắc tới mà chưa định nghĩa: SO ⊥ đáy
      const laDay = t => /day$/.test(t) || ten(t).every(x=>day.includes(x));
      an(`${CD}${D2} (?:cung |la duong cao )?(?:vuong goc|la duong cao)(?: (?:voi|xuong|cua))?(?: (?:hinh chop|${MP}))?(?: tai (${DD}))?`, m=>{ const e = ten(m[1]); if(!e.includes(X) || (m[2] && !laDay(m[2])) || (!m[2] && !/duong cao/.test(m[0]))) return false; const H = e.find(x=>x!==X); if(!T[H]){ if(!chop || !/^[OHIG]$/.test(H)) return false; T[H] = TAM; if(day.length===4){ them(day[0],day[2],'mo'); them(day[1],day[3],'mo'); } } F = T[H]; chanO = H; dung = false; });
      an(`(?:hinh chieu|chan duong cao)(?: vuong goc)? (?:cua |ke tu |ha tu )?(?:dinh |diem )?(${DD}) (?:(?:len |tren |xuong )${MP} )?(?:la |trung voi |= )(?:diem )?(?:(${DD})(?![A-Z'])(?: la)? ?)?((?:trung diem |trong tam |tam )?(?:${DD} )?(?:cua )?(?:canh |doan thang |doan |tam giac |hinh vuong |mat |day )*((?:${DD}){2,4})?(?:day)?)?`, m=>{ if(m[1]!==X || (m[2]&&!laDay(m[2]))) return false; let H = m[3] && T[m[3]]; if(!H && m[4]){ const n = m[5] ? ten(m[5]) : day; if(!biet(...n)) return false; H = /trung diem/.test(m[4]) ? noi(T[n[0]],T[n[1]],.5) : n.length===4||!m[5] ? TAM : tam(n.map(x=>T[x])); } if(!H) return false; const h = m[3] || (/^(?:trung diem|trong tam|tam) ([A-Z]'*) /.exec(m[4]||'')||[])[1] || q0; if(!T[h]) T[h] = H; F = H; chanO = h; dung = false; });
      an(`(?:hai )?(?:mat phang |mat ben |mat )?\\(?((?:${DD}){3})\\)? (?:va|,) (?:mat phang |mat )?\\(?((?:${DD}){3})\\)? (?:cung |deu )*vuong goc (?:voi )?${MP}`, m=>{ const a = ten(m[1]), b = ten(m[2]); if(!laDay(m[3]) || !a.includes(X) || !b.includes(X)) return false; const H = a.find(x=>x!==X && b.includes(x)); if(!T[H]) return false; F = T[H]; chanO = H; dung = false; });
      let matVuong = null; an(`(?:(?:va )?(?:nam trong )?(?:mat phang |mat ben |mat )?\\(?((?:${DD}){3})\\)? |(?:va )?(?:nam trong )(?:mot )?(?:mat phang )?)(?:cung )?vuong goc (?:voi )?${MP}`, m=>{ if(!laDay(m[2])) return false; const a = m[1] ? ten(m[1]) : (tgDB.find(t=>!t.day && t.n && t.n.includes(X))||{}).n; if(!a || !a.includes(X)) return false; const c = a.filter(x=>x!==X); if(!biet(...c)) return false; matVuong = c; });
      const ben = day.map(x=>len(x+X)), soBen = ben.filter(x=>x!==undefined).length, bangNhau = chop && quanHe.some(q=>q.bang && q.bang.filter(d=>ten(d).includes(X)).length>=3);
      if(matVuong && !F){ const [b,c] = matVuong, t = tgDB.find(t=>t.n && !t.day && [X,b,c].every(x=>t.n.includes(x))) || {}, r = tamGiac([b,c,X], {...t, vuong:t.vuong==='?'?X:t.vuong, can:t.can==='?'?X:t.can}, !t.deu && !t.vuong && soBen<2); const u = dv(tru(T[c],T[b])); if(r){ F = cong(T[b],nhan(u,r[2][0])); cao = r[2][1]; } else F = noi(T[b],T[c],.5); dung = false; chanO = Object.keys(T).find(k=>dai(tru(T[k],F))<1e-9) || q0; if(!T[chanO]) T[chanO] = F; }
      if(khoi==='tu dien' && deu || chop && deu){ F = TAM; if(khoi==='tu dien'){ dim.ben = dim.ben||{x:dai(tru(P2[0],P2[1])), chu:''}; cao = can(Math.max(0,dim.ben.x**2-dai(tru(P2[0],TAM))**2)); cao = dai(tru(P2[0],P2[1]))*can(2/3); } }
      if(!F && chop && (bangNhau || soBen===day.length && new Set(ben.map(x=>x.toFixed(6))).size===1)) F = ngoai(...P2.slice(0,3));
      if(!F && chop && dim.ben && soBen===0) F = ngoai(...P2.slice(0,3));
      // Đủ ba cạnh bên tới ba đỉnh đáy: giải toạ độ
      if(!F && chop){ const k = day.map((n,i)=>[P2[i],ben[i]]).filter(x=>x[1]!==undefined), tg = tgDB.filter(t=>t.n && !t.day && t.n.includes(X)); tg.forEach(t=>{ const c = t.n.filter(x=>x!==X); if(c.length===2 && biet(...c)){ const r = tamGiac([...c,X],{...t,vuong:t.vuong==='?'?X:t.vuong,can:t.can==='?'?X:t.can},true); if(r) c.forEach((n,i)=>{ if(!k.some(q=>q[0]===T[n])) k.push([T[n],dai(tru(r[2],r[i]))]); }); } });
        if(k.length>=3){ const [[P,a],[Q,b],[R,c]] = k, e = [[2*(Q[0]-P[0]),2*(Q[1]-P[1]),a*a-b*b+cham(Q,Q)-cham(P,P)],[2*(R[0]-P[0]),2*(R[1]-P[1]),a*a-c*c+cham(R,R)-cham(P,P)]], D = e[0][0]*e[1][1]-e[0][1]*e[1][0]; F = [(e[0][2]*e[1][1]-e[0][1]*e[1][2])/D,(e[0][0]*e[1][2]-e[0][2]*e[1][0])/D,0]; const h2 = a*a-dai(tru(F,P))**2; if(h2<1e-9) throw new Error('canh-ben'); cao = can(h2); } }
      if(!F){ if(chop){ F = TAM; tuChon.push('chân đường cao hạ từ '+X); } else if(dung){ F = P2[0]; } else { F = cong(P2[0],nhan(tru(TAM,P2[0]),.35)); tuChon.push('độ nghiêng của cạnh bên'); } }
      giaiQH();
      // Chiều cao
      const U = donVi(), cung = (d) => dai(tru(F,T[d])); const maH = chanO && len(X+chanO);
      if(!cao && doi) cao = lens[key(day[0]+dinh)];
      if(!cao && khoi==='lap phuong') cao = dai(tru(P2[0],P2[1]));
      if(!cao && dim.cao) cao = mien('cao','Chiều cao',dim.cao);
      if(!cao && maH) cao = maH;
      if(!cao && dim.ben){ const l = mien('ben','Cạnh bên',dim.ben), d = chop ? dai(tru(F,P2[0]))>1e-9 ? dai(tru(F,P2[0])) : 0 : dai(tru(F,P2[0])); if(l*l-d*d<1e-9) throw new Error('canh-ben'); cao = can(l*l-d*d); }
      if(!cao) for(const d of day){ const ng = chop ? X : null, cac = chop ? [[X,T[d]]] : tren.map((t,i)=>[t,tru(T[d],tru(P2[i],P2[0]))]); for(const [t,Q] of cac){ const l = len(t+d); if(l===undefined) continue; const h2 = l*l-dai(tru(F,Q))**2; if(h2<1e-9) throw new Error('canh-ben'); cao = can(h2); break; } if(cao) break; }
      if(!cao && !chop && dim.cao===undefined) for(const g of gocMP) if(g.d){ const e = ten(g.d), t = e.find(x=>tren.includes(x)), d = e.find(x=>day.includes(x)); if(t && d && laDay(g.m)){ const i = tren.indexOf(t); cao = dai(tru(cong(F,tru(P2[i],P2[0])),T[d]))*Math.tan(g.x/DO); g.dung = 1; break; } }
      const caoTheoGoc = g => { if(g.ben) return dai(tru(F,P2[0]))*Math.tan(g.x/DO); if(g.matBen) return dai(tru(F,chanD(F,P2[0],P2[1])))*Math.tan(g.x/DO); if(g.d && chop){ const e = ten(g.d), o = e.find(x=>x!==X); if(e.includes(X) && T[o] && laDay(g.m)) return dai(tru(F,T[o]))*Math.tan(g.x/DO); } if(g.m0 && chop){ const [a,b] = laDay(g.m) ? [g.m0,g.m] : laDay(g.m0) ? [g.m,g.m0] : []; if(a){ const c = ten(a).filter(x=>x!==X); if(c.length===2 && biet(...c) && ten(a).includes(X)) return dai(tru(F,chanD(F,T[c[0]],T[c[1]])))*Math.tan(g.x/DO); } }
        if(g.m0 && !chop){ const a = laDay(g.m) ? g.m0 : g.m, n = ten(a), t = n.filter(x=>tren.includes(x)), c = n.filter(x=>day.includes(x)); if(t.length===1 && c.length===2 && biet(...c)){ const i = tren.indexOf(t[0]), H = cong(F,tru(P2[i],P2[0])); return dai(tru(H,chanD(H,T[c[0]],T[c[1]])))*Math.tan(g.x/DO); } } };
      if(!cao) for(const g of gocMP){ const h = caoTheoGoc(g); if(h>1e-9){ cao = h; g.dung = 1; break; } }
      // Góc khác (SC với (SAB), (SBC) với (SAC)…): dò chiều cao cho khớp
      const datKhoi = h => { if(chop) T[X] = [F[0],F[1],h]; else tren.forEach((n,i)=>{ T[n] = cong(P2[i],[F[0]-P2[0][0],F[1]-P2[0][1],h]); }); };
      if(!cao){ const g = gocMP[0]; if(g){ const f = h => { datKhoi(h); const q = layMP(g.m); if(!q) return NaN; if(g.d){ const e = ten(g.d); return biet(...e) ? Math.asin(Math.min(1,Math.abs(cham(dv(tru(T[e[1]],T[e[0]])),dv(q.n)))))*DO-g.x : NaN; } const q0 = layMP(g.m0); return q0 ? Math.acos(Math.min(1,Math.abs(cham(dv(q.n),dv(q0.n)))))*DO-g.x : NaN; }; let a = U*.02, fa = f(a); for(let i=1;i<=160;i++){ const b = U*.02*Math.pow(1.045,i), fb = f(b); if(fa*fb<=0){ let l = a, r = b; for(let j=0;j<50;j++){ const c = (l+r)/2; if(f(c)*f(l)<=0) r = c; else l = c; } cao = (l+r)/2; g.dung = 1; break; } a = b; fa = fb; } if(!cao) lech.push('góc '+g.chu+'°'); } }
      if(!cao && dim.V){ const v = dim.V; cao = (chop?3:1)*keo('V','Thể tích',v.x,{chu:v.chu})/S; }
      if(!cao) cao = mien('cao',chop?'Chiều cao':'Cạnh bên',null,U*(chop?1.15:1.2));
      datKhoi(cao); giaiQH(); F0 = F; an('(?:co )?(?:canh )?(?:ben )?vuong goc (?:voi )?(?:mat phang |mat )?day',()=>{});
      if(chop){ mat.push(day.map(x=>T[x])); day.forEach((n,i)=>mat.push([T[X],T[n],T[day[(i+1)%day.length]]])); if(chanO) ve.push(g=>g.doan(T[X],F,'mo',2)); if(chanO){ const k = day.map(n=>T[n]).sort((a,b)=>dai(tru(b,F))-dai(tru(a,F)))[0]; vuongTai(F,T[X],k); } const V3 = S*cao/3; kq.push(['V','Thể tích',V3,3]); }
      else { mat.push(day.map(x=>T[x]),tren.map(x=>T[x])); day.forEach((n,i)=>{ const j = (i+1)%day.length; mat.push([T[n],T[day[j]],T[tren[j]],T[tren[i]]]); }); if(chanO){ ve.push(g=>g.doan(T[X],F,'mo',2)); vuongTai(F,T[X],day.map(n=>T[n]).find(Q=>dai(tru(Q,F))>1e-6)); } kq.push(['V','Thể tích',S*cao,3]); }
      kq.push(['S','Diện tích đáy',S,2]);
      if(chop) day.forEach((n,i)=>{ canh.set(key(n+X),1); canh.set(key(n+day[(i+1)%day.length]),1); }); else day.forEach((n,i)=>{ const j = (i+1)%day.length; canh.set(key(n+tren[i]),1); canh.set(key(n+day[j]),1); canh.set(key(tren[i]+tren[j]),1); });
    } else { mat.push(day.map(x=>T[x])); kq.push(['S','Diện tích',S,2]); day.forEach((n,i)=>canh.set(key(n+day[(i+1)%day.length]),1)); }
  }
  /* --- Khối tròn xoay --- */
  let R0 = 0;
  if(tron){ const k = tron.k; let O = 'O', I = k==='non' ? 'S' : "O'"; an(`(?:co )?dinh (?:la )?${D1}`, m=>{ I = m[1]; }); an(`(?:co )?(?:tam )(?:duong tron )?(?:day )?(?:la )?${D1}(?: va (${DD})(?![A-Z']))?`, m=>{ O = m[1]; if(m[2]) I = m[2]; });
    const e = dim.r || (dim.kinh && {x:dim.kinh.x/2, chu:''}) ; let r = e && keo('r','Bán kính',e.x,{chu:e.chu}), h = dim.cao && keo('cao','Chiều cao',dim.cao.x,{chu:dim.cao.chu}), l = dim.sinh && keo('sinh','Đường sinh',dim.sinh.x,{chu:dim.sinh.chu});
    if(k==='cau'){ r = r || (dim.V ? Math.cbrt(dim.V.x*3/4/Math.PI) : mien('r','Bán kính',null,coA?1:3)); T[O] = [0,0,0]; T.M ??= undefined; if(!T.M) delete T.M; R0 = r; ve.push(g=>{ g.cau([0,0,0],r,'khoi',.2); g.tron([0,0,0],[0,0,1],r,'xanh',2); g.doan([0,0,0],[r,0,0],'cam',3); g.soDo([0,0,0],[r,0,0],'r = '+vietSo(r,1,coA).split(' ≈')[0],'cam'); }); kq.push(['V','Thể tích',4*r**3/3,3,'π'],['Sc','Diện tích mặt cầu',4*r*r,2,'π']); }
    else { if(k==='non'){ const g = dim.goc && dim.goc/2/DO; if(g){ if(r){ h = h||r/Math.tan(g); } else if(h) r = h*Math.tan(g); else if(l) r = l*Math.sin(g); } if(!r && h && l) r = can(l*l-h*h); if(!h && r && l) h = can(l*l-r*r); if(!r && l){ r = mien('r','Bán kính đáy',null,l*.6); h = can(l*l-r*r); } } else if(l && !h) h = l;
      if(!(r>0) && (dim.r||l&&h)) throw new Error('tron'); r = r||mien('r','Bán kính đáy',null,h?h*.6:coA?1:2); h = h||(dim.V ? dim.V.x*(k==='non'?3:1)/Math.PI/r/r : mien('cao','Chiều cao',null,r*1.6)); if(!(h>0&&r>0)) throw new Error('tron'); l = k==='non' ? can(r*r+h*h) : h; T[O] = [0,0,0]; T[I] = [0,0,h]; R0 = 0;
      tron = {...tron, r, h}; ve.push((g,R)=>{ if(k==='non'){ g.non([0,0,0],[0,0,1],r,h,'khoi',.26,{nu:48,rim:1}); } else { g.tru([0,0,0],[0,0,1],r,h,'khoi',.24); g.tron([0,0,h],[0,0,1],r,'muc',2.4); } g.tron([0,0,0],[0,0,1],r,'muc',2.4); g.doan([0,0,0],[0,0,h],'do',2.6); const A1 = [r,0,0]; g.doan([0,0,0],A1,'cam',3); g.soDo([0,0,0],A1,vietSo(r,1,coA).split(' ≈')[0],'cam'); g.soDo([0,0,0],[0,0,h],vietSo(h,1,coA).split(' ≈')[0],'do'); if(k==='non'){ g.doan(A1,[0,0,h],'xanh',3); g.soDo(A1,[0,0,h],vietSo(l,1,coA).split(' ≈')[0],'xanh'); g.doan([-r,0,0],[0,0,h],'muc',2); g.vuong([0,0,0],A1,[0,0,h],r*.14); } else { g.doan(A1,[r,0,h],'muc',2); g.doan([-r,0,0],[-r,0,h],'muc',2); } });
      if(co('(?:thiet dien )?(?:cat )?(?:boi )?(?:mat phang )?(?:di )?qua truc')) { an('(?:thiet dien )?(?:cat )?(?:boi )?(?:mat phang )?(?:di )?qua truc',()=>{}); ve.push(g=>g.mat(k==='non'?[[r,0,0],[0,0,h],[-r,0,0]]:[[r,0,0],[r,0,h],[-r,0,h],[-r,0,0]],'cam',.42)); kq.push(['tq','Thiết diện qua trục',k==='non'?r*h:2*r*h,2]); }
      kq.push(['V','Thể tích',r*r*h*(k==='non'?1/3:1),3,'π'],['Sxq','Diện tích xung quanh',k==='non'?r*l:2*r*h,2,'π']); if(k==='non') kq.push(['l','Đường sinh',l,1]); R0 = Math.max(r,h/2); }
    an(`(?:ve |noi )?ban kinh(?: day)?`,()=>{}); }
  if(!khoi && !loaiDay && !tron) for(const t of tgDB.slice(0,1)) if(t.n){ day = t.n; const q = tamGiac(day,t); day.forEach((n,i)=>{ T[n] = q[i]; }); mat.push(q); kq.push(['S','Diện tích',V.dienTich(q),2]); day.forEach((n,i)=>canh.set(key(n+day[(i+1)%3]),1)); loaiDay = 'tg'; }
  diemPhu();

  /* --- 5. Đường, mặt phẳng, khoảng cách, góc --- */
  const coKhoi = mat.length>1;
  const toMat = (g,m,mau,a) => { let ds = coKhoi ? V.cat(mat,m.n,m.d).cat : []; if(ds.length<3 && m.ds) ds = m.ds.map(n=>T[n]); if(ds.length>2){ g.mat(ds,mau,a); } };
  const hinhCat = m => coKhoi ? V.cat(mat,m.n,m.d).cat : [];
  const TEN = {3:'tam giác',4:'tứ giác',5:'ngũ giác',6:'lục giác'};
  const loaiTG = c => { if(c.length!==4) return TEN[c.length]; const s = i => dv(tru(c[(i+1)%4],c[i])), ss = (i,j)=>dai(cheo(s(i),s(j)))<1e-5, a = ss(0,2), b = ss(1,3), l = i => dai(tru(c[(i+1)%4],c[i])); if(a&&b){ const v = Math.abs(cham(s(0),s(1)))<1e-5, d = Math.abs(l(0)-l(1))<1e-5*l(0); return v&&d?'hình vuông':v?'hình chữ nhật':d?'hình thoi':'hình bình hành'; } return a||b?'hình thang':'tứ giác'; };
  const thietDien = m => { const c = hinhCat(m); if(c.length<3) return false; ve.push(g=>{ g.mat(c,'cam',.5); c.forEach((P,i)=>{ g.doan(P,c[(i+1)%c.length],'cam',3.6); if(!Object.values(T).some(Q=>dai(tru(P,Q))<1e-6)) g.diem(P,'','cam'); }); }); kq.push(['td','Hình cắt được',loaiTG(c)[0].toUpperCase()+loaiTG(c).slice(1)],['Std','Diện tích hình cắt',V.dienTich(c),2]); };
  // Mặt phẳng có điều kiện: qua M, song song hoặc vuông góc
  let dem = 0; const datMP = (n, m) => { mp[n||'mp'+(++dem)] = m; if(thietDien(m)===false) lech.push('mặt phẳng này không cắt hình'); };
  const TDt = '(?:tim |xac dinh |ve |dung |tinh dien tich )*(?:thiet dien |giao tuyen |hinh cat )?(?:cua |tao boi |boi |khi cat )*(?:hinh chop |tu dien |hinh lang tru |lang tru |hinh hop |hinh lap phuong |khoi chop |hinh )?(?:(?:[A-Z]\'*)+(?:\\.(?:[A-Z]\'*)+)? )?(?:va |voi |cat |bi cat |khi cat |tao |boi |cua )*', MPN = `(?:mat phang |mp )(?:\\(?(${DD})\\)? )?(?:di )?(?:chua |qua )?`, CAT = '(?: (?:,|va|cat|hinh chop|tu dien|hinh lang tru|hinh hop|hinh lap phuong|khoi chop|hinh|theo|thiet dien))*(?: [A-Z](?:\\.[A-Z\']+))?';
  an(`${TDt}${MPN}(?:diem |${CD})?((?:${DD}){1,2}) (?:va |, )?(?:cung )?song song (?:voi )?(?:hai duong thang |ca )?${CD}${D2} (?:va |, )(?:song song (?:voi )?)?${CD}${D2}${CAT}`, m=>{ const P = ten(m[2]), a = ten(m[3]), b = ten(m[4]); if(!biet(...P,...a,...b)) return false; const n = dv(cheo(tru(T[a[1]],T[a[0]]),tru(T[b[1]],T[b[0]]))); datMP(m[1],{n, d:cham(n,T[P[0]])}); });
  an(`${TDt}${MPN}(?:diem |${CD})?((?:${DD}){1,2}) (?:va |, )?song song (?:voi )?${MP}${CAT}`, m=>{ const P = ten(m[2]), q = layMP(m[3]); if(!q || !biet(...P)) return false; datMP(m[1],{n:q.n, d:cham(q.n,T[P[0]])}); });
  an(`${TDt}${MPN}(?:canh |duong thang |diem )?((?:${DD}){2}) (?:va |, )?song song (?:voi )?${CD}${D2}${CAT}`, m=>{ const P = ten(m[2]), a = ten(m[3]); if(!biet(...P,...a)) return false; const n = dv(cheo(tru(T[P[1]],T[P[0]]),tru(T[a[1]],T[a[0]]))); datMP(m[1],{n, d:cham(n,T[P[0]])}); });
  an(`${TDt}${MPN}(?:diem |canh )?((?:${DD}){1,2}) (?:va |, )?vuong goc (?:voi )?${CD}${D2}${CAT}`, m=>{ const P = ten(m[2]), a = ten(m[3]); if(!biet(...P,...a)) return false; const n = dv(tru(T[a[1]],T[a[0]])); datMP(m[1],{n, d:cham(n,T[P[0]])}); });
  an(`(?:tim |xac dinh |ve |dung |tinh dien tich )*(?:thiet dien|giao tuyen|hinh cat) (?:cua |tao boi |boi )*(?:hinh chop |tu dien |hinh lang tru |lang tru |hinh hop |hinh lap phuong |khoi chop |hinh )?(?:(?:${DD})+(?:\\.(?:${DD})+)? )?(?:va |voi |cat |bi cat |khi cat |tao |boi |cua )*${MP}`, m=>{ const q = layMP(m[1]); if(!q || thietDien(q)===false) return false; });
  an(`(?:cho |ve |dung )?${MP} cat (?:hinh chop|tu dien|hinh lang tru|lang tru|hinh hop|hinh lap phuong|khoi chop|hinh|khoi)(?: (?:${DD})+(?:\\.(?:${DD})+)?)?(?: theo)?(?: (?:mot )?thiet dien)?(?: la)?(?: hinh gi)?`, m=>{ const q = layMP(m[1]); if(!q || thietDien(q)===false) return false; });
  an(`cat (?:hinh chop |tu dien |hinh lang tru |hinh hop |hinh lap phuong |hinh |khoi )?(?:(?:${DD})+(?:\\.(?:${DD})+)? )?(?:boi |bang |= |theo )?${MP}`, m=>{ const q = layMP(m[1]); if(!q || thietDien(q)===false) return false; });
  // Khoảng cách
  const KC = '(?:tinh |tim |ve )*khoang cach ';
  const soD = (P,Q,mau='do') => ve.push(g=>{ g.doan(P,Q,mau,4); g.diem(P,'',mau); g.diem(Q,'',mau); g.soDo(P,Q,vietSo(dai(tru(P,Q)),1,coA).split(' ≈')[0],mau); });
  const kcMP = (X,q) => { if(!q) return false; const H = chan(T[X],q); kq.push(['d'+X+q.ten,`d(${X}, ${q.ten})`,dai(tru(H,T[X])),1]); ve.push(g=>toMat(g,q,'tim',.26)); if(dai(tru(H,T[X]))>1e-9){ soD(T[X],H); vuongTai(H,T[X],q.ds ? q.ds.map(n=>T[n]).find(Q=>dai(tru(Q,H))>1e-6) : cong(H,V.co(q.n)[0])); } };
  an(`${KC}(?:tu |giua )?(?:diem |dinh |tam )?${D1} (?:den|toi|va) ${MP}`, m=>{ if(!T[m[1]]) return false; return kcMP(m[1],layMP(m[2])); });
  an(`${KC}(?:tu |giua )?(?:diem |dinh )?${D1} (?:den|toi|va) ${CD}${D2}`, m=>{ const [P,Q] = ten(m[2]); if(!biet(m[1],P,Q)) return false; const H = chanD(T[m[1]],T[P],T[Q]); them(P,Q,'xanh',3); soD(T[m[1]],H); vuongTai(H,T[m[1]],dai(tru(T[P],H))>1e-6?T[P]:T[Q]); kq.push(['d'+m[1]+m[2],`d(${m[1]}, ${m[2]})`,dai(tru(H,T[m[1]])),1]); });
  an(`${KC}(?:giua )?(?:hai )?${CD}(?:cheo nhau )?${D2} (?:va|den|toi) ${CD}${D2}`, m=>{ const a = ten(m[1]), b = ten(m[2]); if(!biet(...a,...b)) return false; const q = haiDT(...a.map(x=>T[x]),...b.map(x=>T[x])) || [T[a[0]],chanD(T[a[0]],T[b[0]],T[b[1]])]; ve.push(g=>{ g.doan(T[a[0]],T[a[1]],'cam',4); g.doan(T[b[0]],T[b[1]],'xanh',4); g.doan(T[a[0]],q[0],'mo',1.6); g.doan(T[b[0]],q[1],'mo',1.6); }); if(dai(tru(q[0],q[1]))>1e-7){ soD(...q); vuongTai(q[0],q[1],dai(tru(T[a[0]],q[0]))>1e-6?T[a[0]]:T[a[1]]); vuongTai(q[1],q[0],dai(tru(T[b[0]],q[1]))>1e-6?T[b[0]]:T[b[1]]); } kq.push(['d'+m[1]+m[2],`d(${m[1]}, ${m[2]})`,dai(tru(q[0],q[1])),1]); });
  an(`${KC}(?:giua )?(?:hai )?${CD}${D2} (?:va|den|toi) ${MP}`, m=>{ const a = ten(m[1]), q = layMP(m[2]); if(!q || !biet(...a)) return false; if(Math.abs(cham(dv(q.n),dv(tru(T[a[1]],T[a[0]]))))>1e-6){ lech.push(`${m[1]} không song song với ${q.ten}`); return; } return kcMP(a[0],q); });
  an(`${KC}(?:giua )?(?:hai )?${MP} (?:va|den|toi) ${MP}`, m=>{ const a = layMP(m[1]), q = layMP(m[2]); if(!q || !a) return false; if(dai(cheo(dv(q.n),dv(a.n)))>1e-6){ lech.push(`${a.ten} không song song với ${q.ten}`); return; } ve.push(g=>toMat(g,a,'xanh',.2)); return kcMP((a.ds||day)[0],q); });
  // Góc
  const veGoc = (O,P,Q,x) => ve.push((g,R)=>{ const r = Math.min(R*.24, dai(tru(P,O))*.45, dai(tru(Q,O))*.45); if(r>1e-6) g.goc(O,P,Q,r,'cam',so(x,1)+'°'); });
  const gocDM = (d,q) => { const a = ten(d); if(!q || !biet(...a)) return false; const u = dv(tru(T[a[1]],T[a[0]])), x = Math.asin(Math.min(1,Math.abs(cham(u,dv(q.n)))))*DO; kq.push(['g'+d+q.ten,`Góc giữa ${d} và ${q.ten}`,x,0]); const o = a.find(n=>Math.abs(cham(dv(q.n),T[n])-q.d/dai(q.n))<1e-6); them(...a,'xanh',3.4); if(o){ const P = T[a.find(n=>n!==o)], H = chan(P,q); ve.push(g=>{ toMat(g,q,'tim',.18); g.doan(T[o],P,'xanh',3.4); }); if(dai(tru(H,T[o]))>1e-6 && dai(tru(H,P))>1e-6){ ve.push(g=>{ g.doan(P,H,'do',2.4); g.doan(T[o],H,'cam',3); }); vuongTai(H,P,T[o]); veGoc(T[o],P,H,x); } } };
  const gocMM = (a,b) => { if(!a||!b) return false; const x = Math.acos(Math.min(1,Math.abs(cham(dv(a.n),dv(b.n)))))*DO; kq.push(['g'+a.ten+b.ten,`Góc giữa ${a.ten} và ${b.ten}`,x,0]); ve.push(g=>{ toMat(g,a,'xanh',.26); toMat(g,b,'tim',.22); }); const w = cheo(a.n,b.n); if(dai(w)<1e-9) return; const A0 = (a.ds||[]).map(n=>T[n]).filter(P=>Math.abs(cham(dv(b.n),P)-b.d/dai(b.n))>1e-6).sort((P,Q)=>Q[2]-P[2])[0], G = [...(a.ds||[])].map(n=>T[n]).find(P=>Math.abs(cham(dv(b.n),P)-b.d/dai(b.n))<1e-6); if(!A0||!G) return; const E1 = chanD(A0,G,cong(G,w)), H = chan(A0,b); ve.push(g=>g.doan(A0,E1,'cam',3)); if(dai(tru(H,E1))>1e-6){ ve.push(g=>{ g.doan(E1,H,'cam',3); g.doan(A0,H,'do',2.4); }); vuongTai(H,A0,E1); veGoc(E1,A0,H,x); } else veGoc(E1,A0,cong(E1,nhan(dv(cheo(b.n,w)),dai(tru(A0,E1)))),x); };
  for(const g of gocMP){ if(g.d) gocDM(g.d,layMP(g.m)); else if(g.m0) gocMM(layMP(g.m0),layMP(g.m)); const c = kq[kq.length-1]; if((g.d||g.m0) && c && c[3]===0 && Math.abs(c[2]-g.x)>.05) lech.push(`${c[1].toLowerCase().replace(/[a-z]+(?=\)|$)/g,x=>x)} = ${g.chu}°`); }
  an(`(?:tinh |tim |ve |so do |cua |xac dinh )*(?:goc )?(?:phang )?nhi dien \\[ (${DD}) , ${D2} , (${DD}) \\]`, m=>{ const [P,Q] = ten(m[2]), X = m[1], Y = m[3]; if(!biet(P,Q,X,Y)) return false; const u = dv(tru(T[Q],T[P])), vg = W => { const a = tru(T[W],T[P]); return tru(a,nhan(u,cham(a,u))); }, a = vg(X), b = vg(Y); if(dai(a)<1e-9||dai(b)<1e-9) return false; const x = Math.acos(H3.kep(cham(dv(a),dv(b)),-1,1))*DO, E1 = tru(T[X],a), F1 = cong(E1,nhan(dv(b),Math.min(dai(b),dai(a)*1.2))); kq.push(['nd'+m[0],`Góc nhị diện [${X}, ${m[2]}, ${Y}]`,x,0]); ve.push(g=>{ g.mat([T[P],T[Q],T[X]],'xanh',.26); g.mat([T[P],T[Q],T[Y]],'tim',.24); g.doan(T[P],T[Q],'do',4); g.doan(E1,T[X],'cam',3); g.doan(E1,F1,'cam',3); }); vuongTai(E1,T[X],dai(tru(T[P],E1))>1e-6?T[P]:T[Q]); veGoc(E1,T[X],F1,x); });
  an(`(?:tim |xac dinh |ve )*giao tuyen (?:chung )?(?:cua )?(?:hai )?${MP} (?:va|voi) ${MP}`, m=>{ const a = layMP(m[1]), b = layMP(m[2]); if(!a||!b) return false; const w = cheo(dv(a.n),dv(b.n)); if(dai(w)<1e-7){ lech.push(`${a.ten} và ${b.ten} không có giao tuyến`); return; } const ca = a.d/dai(a.n), cb = b.d/dai(b.n), k = cham(w,w), O1 = nhan(cong(nhan(cheo(dv(b.n),w),ca),nhan(cheo(w,dv(a.n)),cb)),1/k), d = dv(w), t = Object.values(T).map(P=>cham(tru(P,O1),d)), chung = Object.values(T).filter(P=>dai(cheo(tru(P,O1),d))<1e-6).map(P=>cham(tru(P,O1),d)); ve.push((g,R)=>{ toMat(g,a,'xanh',.24); toMat(g,b,'tim',.22); const g0 = chung.length ? Math.min(...chung) : Math.min(...t), g1 = chung.length ? Math.max(...chung) : Math.max(...t), le = chung.length>1 ? R*.15 : R*.75; g.doan(cong(O1,nhan(d,g0-le)),cong(O1,nhan(d,g1+le)),'do',4.2); }); });
  an(`(?:tim |xac dinh |ve )*giao diem (?:cua )?${CD}${D2} (?:va|voi) ${MP}`, m=>{ const a = ten(m[1]), q = layMP(m[2]); if(!q||!biet(...a)) return false; const H = catDT(T[a[0]],T[a[1]],q); if(!H){ lech.push(`${m[1]} không cắt ${q.ten}`); return; } const n = ['I','K','H','E','F'].find(x=>!T[x]); T[n] = H; ve.push(g=>{ toMat(g,q,'tim',.24); g.doan(T[a[0]],T[a[1]],'xanh',3); g.doan(T[a[0]],H,'xanh',2); g.diem(H,'','do'); }); });
  an(`(?:tim |xac dinh |ve )*hinh chieu (?:vuong goc )?(?:cua )?(?:diem |dinh )?${D1} (?:len |tren |xuong )${MP}`, m=>{ const q = layMP(m[2]); if(!q||!T[m[1]]) return false; const n = ['H','K','I'].find(x=>!T[x]), C = chan(T[m[1]],q), co1 = Object.keys(T).find(k=>dai(tru(T[k],C))<1e-7); if(co1){ kq.push(['hc','Hình chiếu của '+m[1],co1,1]); ve.push(g=>{ toMat(g,q,'tim',.24); g.doan(T[m[1]],C,'do',3); }); } else haMP(m[1],n,q); });
  const GO = '(?:tinh |tim |ve |so do |xac dinh )*(?:sin |cos |tan )?(?:cua )?goc (?:tao boi |hop boi )?';
  an(`${GO}(?:giua )?${CD}${D2} (?:va|voi) ${MP}`, m=>gocDM(m[1],layMP(m[2])));
  an(`${GO}(?:giua )?(?:hai )?${MP} (?:va|voi) ${MP}`, m=>gocMM(layMP(m[1]),layMP(m[2])));
  an(`${GO}(?:giua )?(?:hai )?${CD}${D2} (?:va|voi) ${CD}${D2}`, m=>{ const a = ten(m[1]), b = ten(m[2]); if(!biet(...a,...b)) return false; const u = dv(tru(T[a[1]],T[a[0]])), w = dv(tru(T[b[1]],T[b[0]])), x = Math.acos(Math.min(1,Math.abs(cham(u,w))))*DO; kq.push(['g'+m[1]+m[2],`Góc giữa ${m[1]} và ${m[2]}`,x,0]); ve.push(g=>{ g.doan(T[a[0]],T[a[1]],'cam',4); g.doan(T[b[0]],T[b[1]],'xanh',4); }); const o = a.find(n=>b.includes(n)); if(o){ const P = T[a.find(n=>n!==o)], Q = T[b.find(n=>n!==o)], t = Math.acos(H3.kep(cham(dv(tru(P,T[o])),dv(tru(Q,T[o]))),-1,1))*DO; veGoc(T[o],P,t>90.001?cong(T[o],tru(T[o],Q)):Q,x); if(t>90.001) ve.push(g=>g.doan(T[o],cong(T[o],nhan(tru(T[o],Q),.5)),'mo',2)); } else { const [o2,k] = [T[a[0]], tru(T[b[1]],T[b[0]])], d = cham(u,w)<0?nhan(k,-1):k; ve.push(g=>g.doan(o2,cong(o2,d),'mo',2.2)); veGoc(o2,T[a[1]],cong(o2,d),x); } });
  an(`${GO}(${DD}${DD}${DD})(?![A-Z'])`, m=>{ const [P,O,Q] = ten(m[1]); if(!biet(P,O,Q)) return false; const x = Math.acos(H3.kep(cham(dv(tru(T[P],T[O])),dv(tru(T[Q],T[O]))),-1,1))*DO; them(O,P); them(O,Q); veGoc(T[O],T[P],T[Q],x); kq.push(['g'+m[1],`Góc ${m[1]}`,x,0]); });
  for(const g of gocs){ if(g.n.length===3 && biet(...g.n)){ const [P,O,Q] = g.n, x = Math.acos(H3.kep(cham(dv(tru(T[P],T[O])),dv(tru(T[Q],T[O]))),-1,1))*DO; veGoc(T[O],T[P],T[Q],x); if(Math.abs(x-g.x)>.05) lech.push(`góc ${g.n.join('')} = ${g.chu}°`); } }
  // Mặt cầu ngoại tiếp: giao của trục đáy với mặt phẳng trung trực
  an(`(?:tinh |tim |ve |dung )*(?:ban kinh |tam |the tich |dien tich )?(?:cua )?(?:mat cau |khoi cau |hinh cau )(?:\\(${DD}\\) )?ngoai tiep(?: (?:hinh|khoi|tu dien|lang tru|chop|hop|lap phuong|dien|tu|lang|tru|non|chu nhat|(?:${DD})+(?:\\.(?:${DD})+)?))*`, ()=>{ let I, R; if(tron && tron.k!=='cau'){ const {r,h} = tron; I = tron.k==='non' ? [0,0,(h*h-r*r)/(2*h)] : [0,0,h/2]; R = tron.k==='non' ? h-I[2] : Math.hypot(r,h/2); } else if(coKhoi){ const P = [...new Set(mat.flat())], [A0,B0,C0] = P, O = ngoai(A0,B0,C0), n = dv(cheo(tru(B0,A0),tru(C0,A0))), D0 = P.find(Q=>Math.abs(cham(n,tru(Q,A0)))>1e-6), t = (cham(tru(D0,O),tru(D0,O))-cham(tru(A0,O),tru(A0,O)))/(2*cham(n,tru(D0,O))); I = cong(O,nhan(n,t)); R = dai(tru(I,A0)); if(P.some(Q=>Math.abs(dai(tru(Q,I))-R)>1e-5*R)){ lech.push('hình này không có mặt cầu ngoại tiếp'); return; } } else return false; const ten_ = ['I','J','K'].find(x=>!T[x])||'I'; T[ten_] = I; cauNT = {I,R}; ve.push(g=>{ g.cau(I,R,'nuoc',.1,{che:0,bong:0}); g.tron(I,[0,0,1],R,'mo',1.5,'dut'); g.doan(I,mat.length?mat[0][0]:[tron.r,0,0],'tim',3); }); kq.push(['Rc','Bán kính mặt cầu ngoại tiếp',R,1]); });
  an(`(?:tinh |tim )*(?:the tich|dien tich day|dien tich xung quanh|dien tich toan phan|dien tich)(?: (?:cua|khoi|hinh|chop|lang tru|tu dien|hop|non|tru|cau|lap phuong|theo|α|va|V|(?:${DD})+(?:\\.(?:${DD})+)?))*`,()=>{ if(coKhoi && /toan phan|xung quanh/.test(s)) kq.push(['Stp','Diện tích toàn phần',mat.reduce((a,m)=>a+V.dienTich(m),0),2]); });
  an(`(?:tinh |tim )*(?:do dai |dai )(?:cua )?${CD}${D2}`, m=>{ const e = ten(m[1]); if(!biet(...e)) return false; them(...e,'cam',3.4); soD(T[e[0]],T[e[1]],'cam'); kq.push(['l'+m[1],m[1],dai(tru(T[e[0]],T[e[1]])),1]); });
  // Nối, kẻ, tô
  an(`(?:ke |ve |dung |qua ${DD} )*(?:duong thang )(${DD})(?![A-Z']) (?:di )?(?:qua (${DD}) (?:va )?)?vuong goc (?:voi )?${MP}(?: tai (${DD})(?![A-Z']))?`, m=>{ const q = layMP(m[3]), X = m[4]||m[2]; if(!q || !T[X]) return false; ve.push((g,R)=>{ const n = nhan(dv(q.n),R), a = tru(T[X],nhan(n,.35)), b = cong(T[X],nhan(n,1)); g.doan(a,b,'do',3.4); g.nhan(b,m[1].toLowerCase(),'dinh','do'); }); const k = (q.ds||day).map(n=>T[n]).find(Q=>dai(tru(Q,T[X]))>1e-6); vuongTai(T[X],cong(T[X],q.n),k); });
  an(`(?:noi|ve|ke|dung|them|them|to dam|to)(?: them)?(?: cac)? (?:doan thang |doan |duong thang |duong cheo |canh |duong |tia )?((?:(?:${DD}){2}(?![A-Z'])(?: voi|,| va)? ?)+)(?<! )`, m=>{ const ds = m[1].match(new RegExp(`(?:${DD}){2}`,'g')); if(ds.some(d=>!biet(...ten(d)))) return false; ds.forEach(d=>{ const [P,Q] = ten(d), dt = /duong thang/.test(m[0]); canh.set(key(d),1); ve.push((g,R)=>{ const u = nhan(dv(tru(T[Q],T[P])),R*.3); g.doan(dt?tru(T[P],u):T[P],dt?cong(T[Q],u):T[Q],'xanh',3.4); }); }); });
  an(`noi (?:diem )?${D1} (?:voi|va|den|toi|,) ((?:${DD}(?: ,| va)? ?)+)(?<! )`, m=>{ const e = ten(m[2]); if(!biet(m[1],...e)) return false; e.forEach(Q=>ve.push(g=>g.doan(T[m[1]],T[Q],'xanh',3.4))); });
  an(`(?:noi|ve|to|to mau|dung|danh dau)(?: mau)? (?:tam giac |tu giac |mat phang |mat |mp )*\\(?((?:${DD}){3,6})\\)?(?![A-Z'])`, m=>{ const q = layMP('('+m[1]+')'), n = ten(m[1]); if(!q) return false; ve.push(g=>{ g.mat(n.map(x=>T[x]),'cam',.38); n.forEach((x,i)=>g.doan(T[x],T[n[(i+1)%n.length]],'cam',3)); }); });
  an(`(?:hay |biet |chung minh |rang |cmr )*${CD}${D2} (?:vuong goc|song song) (?:voi )?(?:${MP}|${CD}${D2})`, m=>{ const a = ten(m[1]), ss = /song song/.test(m[0]), q = m[2] ? layMP(m[2]) : null, b = m[3] && ten(m[3]); if(!biet(...a) || (!q && !(b && biet(...b)))) return false; const u = dv(tru(T[a[1]],T[a[0]])), w = q ? dv(q.n) : dv(tru(T[b[1]],T[b[0]])), c = Math.abs(cham(u,w)), dung1 = q ? (ss ? c<1e-5 : c>1-1e-6) : (ss ? c>1-1e-6 : c<1e-5); if(!dung1){ lech.push(goc.slice(...viTri(m)).trim()); return; } them(...a,'cam',3.4); if(b) them(...b,'xanh',3.4); if(q) ve.push(g=>toMat(g,q,'tim',.24)); });
  an(`${MP} (?:vuong goc|song song) (?:voi )?${MP}`, m=>{ const a = layMP(m[1]), b = layMP(m[2]); if(!a||!b) return false; const c = Math.abs(cham(dv(a.n),dv(b.n))); if(/vuong/.test(m[0]) ? c>1e-5 : c<1-1e-6) lech.push(goc.slice(...viTri(m)).trim()); else ve.push(g=>{ toMat(g,a,'xanh',.24); toMat(g,b,'tim',.22); }); });

  an(`(?:xet |cho |chung minh )?(?:mat phang |mp )\\(?((?:${DD}){3,4})\\)?(?![A-Z'])`, m=>{ const q = layMP('('+m[1]+')'); if(!q) return false; ve.push(g=>toMat(g,q,'tim',.28)); });

  /* --- Oxyz: trục, mặt phẳng, mặt cầu --- */
  for(const c of cauOxyz){ ve.push(g=>{ g.cau(c.O,c.R,'khoi',.18); g.tron(c.O,[0,0,1],c.R,'xanh',2); }); kq.push(['R'+c.n,'Bán kính',c.R,1]); }
  if(oxyz && Object.keys(T).length>=2 && !khoi && !loaiDay){ const n = Object.keys(T); if(n.length>=3 && !cauOxyz.length && n.length<=4){ ve.unshift(g=>{ if(n.length===3) g.mat(n.map(x=>T[x]),'khoi',.3); for(let i=0;i<n.length;i++) for(let j=i+1;j<n.length;j++) g.doan(T[n[i]],T[n[j]],'muc',2); }); if(n.length===4) kq.push(['V','Thể tích tứ diện '+n.join(''),Math.abs(cham(tru(T[n[1]],T[n[0]]),cheo(tru(T[n[2]],T[n[0]]),tru(T[n[3]],T[n[0]]))))/6,3]); else kq.push(['S','Diện tích tam giác '+n.join(''),V.dienTich(n.map(x=>T[x])),2]); } else if(n.length===2 && !cauOxyz.length){ them(n[0],n[1]); kq.push(['l',n.join(''),dai(tru(T[n[0]],T[n[1]])),1]); } }

  /* --- Khung nhìn --- */
  const P = Object.values(T), ds = [...P]; if(tron && tron.h) ds.push([tron.r,0,0],[-tron.r,0,0],[0,tron.r,0],[0,-tron.r,0],[tron.k==='tru'?tron.r:0,0,tron.h],[tron.k==='tru'?-tron.r:0,0,tron.h]); if(tron && tron.k==='cau') ds.push([R0,0,0],[-R0,0,0],[0,0,R0],[0,0,-R0]);
  cauOxyz.forEach(c=>[0,1,2].forEach(i=>[1,-1].forEach(d=>{ const q = [...c.O]; q[i] += d*c.R; ds.push(q); })));
  for(const k in mp) if(mp[k].oxyz){ const m = mp[k], n = dv(m.n), O = nhan(n,m.d/dai(m.n)); ds.push(O); }
  const trucOxyz = oxyz && !khoi && !loaiDay && !tron; if(trucOxyz) ds.push([0,0,0]);
  if(!ds.length && !Object.keys(mp).length) return {loi:'trong', chuaHieu:conLai(), tuChon, lech, kq:[]};
  const lo = [0,1,2].map(i=>Math.min(...ds.map(q=>q[i]))), hi = [0,1,2].map(i=>Math.max(...ds.map(q=>q[i]))), O = nhan(cong(lo,hi),.5); let tamN = O, R = Math.max(...ds.map(q=>dai(tru(q,O))), 1e-3)*1.16; const cN = kq.find(k=>k[0]==='Rc'); if(cN){ const I = T.I||O; R = Math.max(R, cN[2]*1.05+dai(tru(I,O))*.5); } if(trucOxyz) R = Math.max(R,2);
  if(trucOxyz){ const l = Math.max(...hi.map(Math.abs),...lo.map(Math.abs),2)*1.12; ve.unshift(g=>{ [[1,0,0],[0,1,0],[0,0,1]].forEach((d,i)=>{ const m = ['do','la','xanh'][i]; g.mui(nhan(d,-l*.15),nhan(d,l),m,2.4,.035); g.nhan(nhan(d,l*1.06),'xyz'[i],'dinh',m,[0,0]); }); g.nhan([0,0,0],'O','dinh','muc',[-12,10]); }); for(const k in mp) if(mp[k].oxyz){ const m = mp[k], n = dv(m.n), c = chan(O,m), [u,w] = V.co(n), r = R*.95, q = [[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>cong(c,cong(nhan(u,a*r),nhan(w,b*r)))); ve.push(g=>{ g.mat(q,'tim',.26); q.forEach((A1,i)=>g.doan(A1,q[(i+1)%4],'tim',1.6)); g.nhan(q[2],`(${k})`,'dinh','tim'); g.mui(c,cong(c,nhan(n,R*.5)),'tim',3); }); } R *= 1.3; }
  const cam = trucOxyz ? {az:32,el:20} : (()=>{ if(F0 && mat.length && !tron){ const d = tru(tam(mat[0]),F0); if(dai(d)>R*.12 && mat.length!==6+0*1 || khoi==='chop' && dai(d)>R*.12) return {az:Math.atan2(d[1],d[0])*DO+(khoi==='chop'||khoi==='tu dien'?24:0), el:20}; } return khoi==='lang tru'||khoi==='hop'||khoi==='lap phuong' ? {az:-62,el:20} : {az:-64,el:20}; })();
  if(khoi==='lang tru'||khoi==='hop'||khoi==='lap phuong') cam.az = -62;

  // Các số đo ghi trong câu có đúng với hình không
  for(const [,d,f,chu] of kiem){ const e = ten(d); if(biet(...e)){ if(Math.abs(dai(tru(T[e[0]],T[e[1]]))-f())>1e-4*R) lech.push(`${d} = ${chu}`); } else if(!lech.includes(`${d} = ${chu}`)) lech.push(`${d} = ${chu}`); }
  for(const q of quanHe){ if(q.bang){ const x = q.bang.map(d=>biet(...ten(d)) ? dai(tru(T[ten(d)[0]],T[ten(d)[1]])) : NaN); if(x.some(v=>!(Math.abs(v-x[0])<1e-4*R))) lech.push(q.bang.join(' = ')); } else if(!q.dung){ const e = ten(q.d), b = ten(q.B); if(!biet(...e,...b) || Math.abs(dai(tru(T[e[0]],T[e[1]]))-q.hs*dai(tru(T[b[0]],T[b[1]])))>1e-4*R) lech.push(q.chu); } }
  function conLai(){ hoi = false;   // các đoạn chưa hiểu
    const BO = /^(?:cho|co|la|va|voi|cua|cac|hinh|khoi|goi|ve|tinh|tim|hay|em|toi|minh|ban|giup|mot|biet|rang|trong|khong|gian|thi|khi|do|day|canh|ben|mat|phang|dinh|diem|lan|luot|[,.;:()?!"-]|=|theo|α|xet|tai|nhe|nha|di|a|oi|nay|gium|ho|cai|thay|lay|them|sau|do|duoc|muon|can|xem|dung|deu|he|truc|toa|che|vuong|cm|cau|bai|de|goc|cao|duong|chu|nhat|hop|doan|thang|nhau|hai|ba|sao|o|so|tu|bang|ma|va|tam|giac|hoi|nhu|the|nao|bao|nhieu)$/;
    const ra = []; let c = null; for(const t of the){ if(s.slice(t.a,t.b).includes('_') || /^[,.;]$/.test(t.c)){ c = null; continue; } if(!c) ra.push(c = {i:t.i, e:t.e, n:0}); c.e = t.e; if(!BO.test(t.c)) c.n++; } return ra.filter(x=>x.n).map(x=>goc.slice(x.i,x.e).trim()).filter(x=>!HOI.test(boDau(x.toLowerCase())) || (hoi = true, false)); }

  const H = Object.keys(T), dc = khoi && R; const bai = { id:'tu-ve', tuVe:true, R, tam:tamN, cam, ts:ts.slice(0,8), buoc:[{t:''}],
    ve(g){ g.luon(); const day_ = mat.length>1; if(day_) g.daDien(mat,'khoi',.2); else if(mat.length) g.daDien(mat,'khoi',.28); ve.forEach(f=>f(g,R)); const da = new Set(); for(const n of H){ const P = T[n]; g.diem(P,da.has(P.map(x=>x.toFixed(5)).join())?'':n.replace(/'/g,'′')); da.add(P.map(x=>x.toFixed(5)).join()); } } };
  const thay = new Set(), dvS = mu => coA || !dvi ? '' : ' '+dvi+(mu>1?{2:'²',3:'³'}[mu]:'');
  const ketQua = kq.filter(k=>!thay.has(k[0]) && thay.add(k[0])).map(([,t,x,mu,pi])=>[t.replace(/'/g,'′'), typeof x==='string' ? x : mu===0 ? so(x,1)+'°' : vietSo(x,mu,coA && !so1,pi||'')+dvS(mu)]);
  return {bai, T, tho:kq.map(k=>[k[1].replace(/'/g,'′'),k[4] ? k[2]*Math.PI : k[2]]), kq:ketQua, chuaHieu:conLai(), hoi, tuChon:[...new Set(tuChon)], lech:[...new Set(lech)], loi:''};
}
H3.dung = (cau, p) => { try{ return lam(cau, p); }catch(e){ const l = e.message; return {loi:/^(?:tam-giac|day|canh-ben|tron)$/.test(l) ? l : 'hong', e, chuaHieu:[], tuChon:[], lech:[], kq:[]}; } };
H3.tachCau = tach;
})();
