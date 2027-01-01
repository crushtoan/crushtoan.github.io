// Kiểm mục "Hình không gian 3D": node scripts/kiem-hinh3d.mjs
// 1) Vẽ thử mọi bài, mọi bước, hai đầu thanh kéo: không được có số hỏng. 2) Tính lại kết quả bằng toạ độ và cách cộng lát, so với công thức trong bai.js.
import '../hinh3d/khung.js'; import '../hinh3d/bai.js';
const {V, BAI, Gio} = globalThis.H3, loi = [], bai = id => BAI.find(b=>b.id===id), DO = 180/Math.PI;
const dau = b => Object.fromEntries(b.ts.map(t=>[t.k,t.dau]));
for(const b of BAI) for(const cho of ['dau','tu','den']) b.buoc.forEach((s,i)=>{ for(const q of [i,i-.5]) if(q>=0){ const p = cho==='dau' ? {...dau(b),...s.p} : Object.fromEntries(b.ts.map(t=>[t.k,t[cho]])), g = new Gio(q); g.R = b.R; b.ve(g,p);
  if([...g.luoiDs.flatMap(m=>m.v),...g.net.flatMap(e=>e.ds.flat()),...g.chu.flatMap(c=>c.P)].some(x=>!Number.isFinite(x)) || /NaN|undefined|∞/.test(JSON.stringify([b.kq(p),g.chu]))) loi.push(`${b.id}, bước ${q}, ${cho}: có số hỏng`); } });
const doc = s => { const m = s.replace(/\./g,'').replace(',','.').match(/-?[\d.]+/); return m ? +m[0] : NaN; };
let n = 0; const so = (id,p,i,dung,sai=.006) => { const kq = bai(id).kq({...dau(bai(id)),...p})[i], v = doc(kq[1]); n++; if(!(Math.abs(v-dung)<=Math.max(sai,Math.abs(dung)*1e-4))) loi.push(`${id} "${kq[0]}": web ${kq[1]}, tính lại ${dung}`); };
const {tru, cham, cheo, dai, dv} = V, goc = (a,b)=>Math.acos(cham(a,b)/dai(a)/dai(b))*DO, cong = (f,a,b,N=20000)=>{ let s = 0; for(let i=0;i<N;i++) s += f(a+(b-a)*(i+.5)/N); return s*(b-a)/N; };
const kcMat = (P,A,B,C)=>Math.abs(cham(tru(P,A),dv(cheo(tru(B,A),tru(C,A)))));
for(const a of [2,3.3]) for(const h of [2,4.7]){ const A=[0,0,0],B=[a,0,0],C=[a,a,0],S=[0,0,h]; so('khoang-cach',{a,h},1,kcMat(A,S,B,C)); so('goc-duong-mat',{a,h},2,90-goc(tru(S,C),[0,0,1]),.06); }
for(const a of [2,4.1]){ const u=[0,0,a],w=[-a,a,0],c=dv(cheo(u,w)); so('cheo-nhau',{a},1,Math.abs(cham([a,0,0],c))); }
so('cat-lap-phuong',{s:50},1,6*Math.sqrt(3)/4*8); so('cat-lap-phuong',{s:25},1,Math.sqrt(3)/4*2*9);
for(const [w,h] of [[8,2.5],[6,4]]){ const a=[-w/2,0,-h],b=[w/2,0,-h]; so('mai-nha',{w,h},0,goc(a,b),.06); so('mai-nha',{w,h},1,goc(b,[1,0,0]),.06); so('mai-nha',{w,h},2,2*dai(cheo(a,[0,10,0])),.06); }
{ const a=34,h=20,S=[0,0,h],B=[a/2,-a/2,0],C=[a/2,a/2,0]; so('kim-tu-thap',{},0,cong(z=>(a*(1-z/h))**2,0,h),.6); so('kim-tu-thap',{},2,2*dai(cheo(tru(B,S),tru(C,S))),.6); so('kim-tu-thap',{},3,180-goc(dv(cheo(tru(B,S),tru(C,S))),[0,0,-1]),.06); }
so('cot-day-neo',{},0,13); so('cot-day-neo',{},2,90-goc([5,0,-12],[0,0,-1]),.06);
so('bon-nuoc',{},0,1000*cong(z=>(1.2+.8*z/1.5)**2,0,1.5),.6); so('bon-nuoc',{},1,1000*cong(z=>(1.2+.8*z/1.5)**2,0,.9),.6);
so('hop-tu-tam-ton',{x:10},2,16000); { const f=bai('hop-tu-tam-ton').dothi.f; for(let x=.1;x<30;x+=.1) if(f(x)>16000.001) loi.push('hộp: x='+x+' lớn hơn 16000'); }
{ const g=bai('lon-nuoc').dothi,[x0,y0]=g.moc[0]; so('lon-nuoc',{r:3.74},1,g.f(3.74),.06); for(let r=2;r<7;r+=.01) if(g.f(r)<y0-1e-9) loi.push('lon: r='+r+' ít nhôm hơn'); if(Math.abs(x0-3.745)>.005) loi.push('lon: mốc r sai'); }
{ const r=.6,h=.8,P=60,T=doc(bai('den-treo').kq(dau(bai('den-treo')))[1][1]),s=[0,1,2].map(i=>V.nhan(dv([r*Math.cos(i*2*Math.PI/3),r*Math.sin(i*2*Math.PI/3),h]),T)).reduce(V.cong); n++; if(dai(tru(s,[0,0,P]))>.01) loi.push('đèn: ba lực không cân bằng '+s); }
so('flycam',{},1,Math.hypot(30,20,25),.06);
for(const [b,c,d] of [[15,50,0],[40,50,0],[30,35,40]]){ const q=x=>x/DO,u=[Math.cos(q(c))*Math.sin(q(d)),-Math.cos(q(c))*Math.cos(q(d)),Math.sin(q(c))],m=[0,-Math.sin(q(b)),Math.cos(q(b))]; so('pin-mat-troi',{b,c,d},0,90-Math.acos(Math.min(1,cham(u,m)))*DO,.06); }
so('phu-song',{},0,80,.06); so('phu-song',{},1,Math.hypot(60,70),.06);
{ let s=0; for(let i=0;i<8;i++) s+=Math.PI*(i*.5)*.5; so('coc-tron-xoay',{n:8},0,s); so('coc-tron-xoay',{},1,cong(x=>Math.PI*x,0,4)); }
so('leu-trai',{},2,cong(z=>(4*Math.sqrt(1-z/2.4))**2,0,2.4),.06);
console.log(loi.length ? 'SAI:\n'+loi.join('\n') : `Đúng hết: ${BAI.length} bài, so ${n} kết quả.`); process.exit(loi.length?1:0);
