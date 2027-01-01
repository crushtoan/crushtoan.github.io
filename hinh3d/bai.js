/* Các bài của mục "Hình không gian 3D". Mỗi bài:
   {id: chữ trên địa chỉ (đã gửi link thì đừng đổi), lop, sgk: số bài trong sách KNTT, tt:1 nếu là bài thực tế, ten, mo: đề bài,
    R, tam: bán kính và tâm vùng nhìn, cam: góc nhìn đầu (độ), ts: thanh kéo {k, ten, tu, den, buoc, dau: giá trị đầu, dv: đơn vị, chay: số giây tự chạy},
    kq(p): kết quả tính theo thanh kéo, buoc: lời giải từng bước (cam: góc nhìn, p: thanh kéo tự chạy tới đâu), anh: bước dùng làm ảnh nhỏ,
    dothi: đồ thị kèm theo, ve(g,p): tả hình bằng các hàm của Gio trong khung.js}
   Đổi số trong đề thì đổi luôn giá trị đầu của thanh kéo. Chạy "node scripts/kiem-hinh3d.mjs" để so công thức với toạ độ thật trên hình. */
(() => {
const {V} = H3, {cong, tru, nhan, noi, dai, dv} = V, PI = Math.PI, DO = 180/PI, can = Math.sqrt, Z = [0,0,1];
const so = (x,n=2) => (Math.abs(x)<5e-7?0:x).toLocaleString('vi-VN',{maximumFractionDigits:n});
const ten = (g,o,mau) => { for(const k in o) g.diem(o[k],k,mau); };
const chop = (A,B,C,D,S) => [[A,B,C,D],[S,A,B],[S,B,C],[S,C,D],[S,D,A]];
const hopMat = (A,B,C,D,E,F,G,H) => [[A,B,C,D],[E,F,G,H],[A,B,F,E],[B,C,G,F],[C,D,H,G],[D,A,E,H]];
const lapPhuong = a => ({A:[0,0,0],B:[a,0,0],C:[a,a,0],D:[0,a,0],'A′':[0,0,a],'B′':[a,0,a],'C′':[a,a,a],'D′':[0,a,a]});
// Ba trục toạ độ
const truc = (g,l,o=[l,l,l],dt=['x','y','z']) => { [[1,0,0],[0,1,0],[0,0,1]].forEach((d,i)=>{ g.mui([0,0,0],nhan(d,o[i]),['do','la','xanh'][i],2.4,.035); g.nhan(nhan(d,o[i]*1.06),dt[i],'dinh',['do','la','xanh'][i],[0,0]); }); g.nhan([0,0,0],'O','dinh','muc',[-12,10]); };

const BAI = [
/* ================= LỚP 11 ================= */
{id:'thiet-dien', lop:11, sgk:11, ten:'Mặt phẳng cắt hình chóp', R:3.9, tam:[.5,0,1.9], cam:{az:-62,el:20}, anh:3,
 mo:'Hình chóp $S.ABCD$ có đáy là hình bình hành, điểm $M$ nằm trên cạnh $SC$. Mặt phẳng $(ABM)$ cắt hình chóp theo hình gì?',
 ts:[{k:'k', ten:'Vị trí của M: tỉ số SM : SC', tu:.2, den:.8, buoc:.01, dau:.5}],
 kq:p=>[['MN : AB',so(p.k)],['MN : CD',so(p.k)],['Hình tạo thành','Hình thang ABMN']],
 buoc:[
  {t:'Kéo hình để xoay và quan sát trước nha. $M$ nằm trên cạnh $SC$, em kéo thanh bên dưới để đổi chỗ của $M$.'},
  {t:'$M$ là điểm chung của $(ABM)$ và $(SCD)$. Hai mặt phẳng này lại lần lượt chứa hai đường thẳng song song là $AB$ và $CD$.', cam:{az:-35,el:16}},
  {t:'Vì thế giao tuyến của chúng đi qua $M$ và song song với $CD$. Giao tuyến này cắt $SD$ tại $N$.', cam:{az:70,el:16}},
  {t:'Nối lại ta được tứ giác $ABMN$. Do $MN \\parallel AB$ nên $ABMN$ là hình thang.', cam:{az:-62,el:30}},
  {t:'Nhấc phần phía trên ra thì thấy rõ vết cắt.', cam:{az:-75,el:24,k:.8}}],
 ve(g,p){ const A=[-2.1,-2,0],B=[2.1,-2,0],C=[3.1,2,0],D=[-1.1,2,0],S=[.2,-.3,4.6],M=noi(S,C,p.k),N=noi(S,D,p.k),f=g.tu(4),e=[0,0,1.1*f],q=P=>cong(P,e);
  g.luon();
  if(f>0){ g.daDien([[A,B,C,D],[A,B,M,N],[B,C,M],[C,D,N,M],[D,A,N]],'khoi',.24); g.daDien([[q(A),q(B),q(M),q(N)],[q(S),q(A),q(B)],[q(S),q(B),q(M)],[q(S),q(M),q(N)],[q(S),q(N),q(A)]],'khoi',.2); g.mat([A,B,M,N],'cam',.45); g.diem(q(S),'S'); }
  else { g.daDien(chop(A,B,C,D,S)); g.diem(S,'S'); }
  ten(g,{A,B,C,D}); g.diem(M,'M','cam');
  g.tu(1); g.doan(A,B,'xanh',4); g.doan(C,D,'xanh',4);
  g.tu(2); g.doan(M,N,'cam',4); g.diem(N,'N','cam');
  if(g.tu(3) && !f){ g.mat([A,B,M,N],'cam',.45); g.doan(B,M,'cam',3); g.doan(A,N,'cam',3); } }},

{id:'cat-lap-phuong', lop:11, sgk:23, ten:'Cắt hình lập phương: tam giác hay lục giác?', R:4.1, tam:[2,2,2], cam:{az:-52,el:22}, anh:2,
 mo:'Hình lập phương cạnh $4$. Một mặt phẳng vuông góc với đường chéo $AC\'$ trượt dần từ $A$ đến $C\'$. Hình cắt được thay đổi ra sao?',
 ts:[{k:'s', ten:'Vị trí mặt phẳng trên đường chéo AC′', tu:2, den:98, buoc:1, dau:30, dv:'%', chay:7}],
 kq:p=>{ const c = catLP(p.s/100).cat; return [['Hình cắt được',c.length===6?(Math.abs(p.s-50)<.5?'Lục giác đều':'Lục giác'):'Tam giác đều'],['Diện tích hình cắt',so(V.dienTich(c))]]; },
 buoc:[
  {t:'Bấm nút chạy để mặt phẳng tự trượt, hoặc kéo thanh bên dưới thật chậm.'},
  {t:'$BD \\perp AC$ và $BD \\perp AA\'$ nên $BD \\perp (ACC\'A\')$, suy ra $BD \\perp AC\'$. Tương tự $A\'B \\perp AC\'$. Vậy $AC\' \\perp (A\'BD)$.', p:{s:100/3}},
  {t:'Mọi mặt phẳng vuông góc với $AC\'$ đều song song với $(A\'BD)$, vì vậy các cạnh của hình cắt luôn song song với $BD$, $A\'B$, $A\'D$.', p:{s:50}, cam:{az:-35,el:28}},
  {t:'Nhìn thẳng theo đường chéo: ở đúng chính giữa, hình cắt là lục giác đều đi qua trung điểm của $6$ cạnh.', p:{s:50}, cam:{az:45,el:35.3}}],
 ve(g,p){ const q=lapPhuong(4),{A,B,C,D}=q,[E,F,G,H]=['A′','B′','C′','D′'].map(k=>q[k]),c=catLP(p.s/100); g.luon();
  g.daDien(hopMat(A,B,C,D,E,F,G,H),'khoi',.06); c.forEach(m=>g.mat(m,'khoi',.24,{khoi:true})); g.doan(A,G,'do',2.5);
  g.mat(c.cat,'cam',.55); c.cat.forEach((P,i)=>g.doan(P,c.cat[(i+1)%c.cat.length],'cam',3.5)); ten(g,q);
  g.tu(1)&&g.den(2); g.f=Math.min(g.tu(1),g.den(1)); [[B,D],[E,B],[E,D]].forEach(([P,Q])=>g.doan(P,Q,'tim',3)); g.doan(A,C,'mo',2); }},

{id:'cheo-nhau', lop:11, sgk:26, ten:'Khoảng cách hai đường thẳng chéo nhau', R:4, tam:[2,2,1.9], cam:{az:-58,el:20}, anh:3,
 mo:'Hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$. Tính khoảng cách giữa hai đường thẳng chéo nhau $AA\'$ và $BD$.',
 ts:[{k:'a', ten:'Cạnh a', tu:2, den:4.4, buoc:.1, dau:4}],
 kq:p=>[['AC = a√2',so(p.a*can(2))],['d(AA′, BD) = AO',so(p.a*can(2)/2)]],
 buoc:[
  {t:'$AA\'$ màu cam, $BD$ màu xanh. Xoay thử sẽ thấy chúng không cắt nhau, cũng không song song: đó là hai đường thẳng chéo nhau.'},
  {t:'Gọi $O$ là tâm của đáy. Hai đường chéo hình vuông vuông góc với nhau nên $AO \\perp BD$.', cam:{az:-90,el:80}},
  {t:'$AA\' \\perp (ABCD)$ mà $AO$ nằm trong $(ABCD)$ nên $AA\' \\perp AO$.', cam:{az:-50,el:14}},
  {t:'$AO$ cắt và vuông góc với cả hai đường nên là đoạn vuông góc chung. Vậy $d(AA\',BD)=AO=\\dfrac{AC}{2}=\\dfrac{a\\sqrt2}{2}$.', cam:{az:-58,el:28}}],
 ve(g,p){ const q=lapPhuong(p.a),{A,B,C,D}=q,[E,F,G,H]=['A′','B′','C′','D′'].map(k=>q[k]),O=noi(A,C,.5); g.luon();
  g.daDien(hopMat(A,B,C,D,E,F,G,H),'khoi',.14); g.doan(A,E,'cam',5); g.doan(B,D,'xanh',5); ten(g,q);
  if(g.tu(1)){ g.doan(A,C,'mo',2); g.diem(O,'O','do',[4,16]); g.vuong(O,A,B,.4); }
  if(g.tu(2)) g.vuong(A,E,O,.4);
  if(g.tu(3)){ g.doan(A,O,'do',5); g.soDo(A,O,so(p.a*can(2)/2),'do'); } }},

{id:'goc-duong-mat', lop:11, sgk:24, ten:'Góc giữa đường thẳng và mặt phẳng', R:3.9, tam:[1.7,1.7,1.8], cam:{az:-60,el:18}, anh:2,
 mo:'Hình chóp $S.ABCD$ có đáy là hình vuông cạnh $a$, $SA$ vuông góc với đáy, $SA=h$. Tính góc giữa $SC$ và mặt phẳng $(ABCD)$.',
 ts:[{k:'a', ten:'Cạnh đáy a', tu:2, den:4, buoc:.1, dau:3.2},{k:'h', ten:'Chiều cao h = SA', tu:1, den:5, buoc:.1, dau:4}],
 kq:p=>[['AC = a√2',so(p.a*can(2))],['tan SCA = h : AC',so(p.h/(p.a*can(2)),3)],['Góc giữa SC và đáy',so(Math.atan(p.h/p.a/can(2))*DO,1)+'°']],
 buoc:[
  {t:'Muốn tìm góc giữa $SC$ và đáy, ta cần hình chiếu của $SC$ trên đáy.'},
  {t:'$SA \\perp (ABCD)$ nên hình chiếu của $S$ là $A$. Nhìn từ trên xuống, $S$ nằm ngay trên $A$, còn $SC$ trùng với $AC$.', cam:{az:-90,el:89}},
  {t:'$AC$ là hình chiếu của $SC$ trên $(ABCD)$. Góc cần tìm là $\\widehat{SCA}$.', cam:{az:-45,el:8}},
  {t:'Tam giác $SAC$ vuông tại $A$ nên $\\tan\\widehat{SCA}=\\dfrac{SA}{AC}=\\dfrac{h}{a\\sqrt2}$.', cam:{az:-60,el:16}}],
 ve(g,p){ const {a,h}=p,A=[0,0,0],B=[a,0,0],C=[a,a,0],D=[0,a,0],S=[0,0,h]; g.luon(); g.daDien(chop(A,B,C,D,S),'khoi',.16); g.doan(S,C,'xanh',4.5); ten(g,{A,B,C,D,S});
  if(g.tu(1)){ g.doan(A,C,'cam',4); g.vuong(A,S,C,.35); } if(g.tu(2)) g.goc(C,A,S,.95,'cam',so(Math.atan(h/a/can(2))*DO,1)+'°'); if(g.tu(3)) g.mat([S,A,C],'cam',.3); }},

{id:'khoang-cach', lop:11, sgk:26, ten:'Khoảng cách từ điểm đến mặt phẳng', R:3.9, tam:[1.7,1.7,1.8], cam:{az:-60,el:18}, anh:3,
 mo:'Hình chóp $S.ABCD$ có đáy là hình vuông cạnh $a$, $SA$ vuông góc với đáy, $SA=h$. Tính khoảng cách từ $A$ đến mặt phẳng $(SBC)$.',
 ts:[{k:'a', ten:'Cạnh đáy a', tu:2, den:4, buoc:.1, dau:3},{k:'h', ten:'Chiều cao h = SA', tu:2, den:5, buoc:.1, dau:4}],
 kq:p=>[['SB = √(a² + h²)',so(Math.hypot(p.a,p.h))],['d(A, (SBC)) = AH',so(p.a*p.h/Math.hypot(p.a,p.h))]],
 buoc:[
  {t:'Mặt phẳng $(SBC)$ tô cam. Ta cần đoạn thẳng kẻ từ $A$ và vuông góc với mặt phẳng này.'},
  {t:'$BC \\perp AB$ và $BC \\perp SA$ nên $BC \\perp (SAB)$.', cam:{az:-25,el:18}},
  {t:'Trong mặt phẳng $(SAB)$ kẻ $AH \\perp SB$.', cam:{az:-88,el:5}},
  {t:'$AH \\perp SB$ và $AH \\perp BC$ nên $AH \\perp (SBC)$. Vậy khoảng cách cần tìm là $AH$.', cam:{az:-75,el:20}},
  {t:'Tam giác $SAB$ vuông tại $A$, đường cao $AH$: $\\dfrac{1}{AH^2}=\\dfrac{1}{a^2}+\\dfrac{1}{h^2}$, suy ra $AH=\\dfrac{ah}{\\sqrt{a^2+h^2}}$.', cam:{az:-88,el:5}}],
 ve(g,p){ const {a,h}=p,A=[0,0,0],B=[a,0,0],C=[a,a,0],D=[0,a,0],S=[0,0,h],H=noi(S,B,h*h/(a*a+h*h)); g.luon(); g.daDien(chop(A,B,C,D,S),'khoi',.1); g.mat([S,B,C],'cam',.32,{tren:1}); ten(g,{A,B,C,D,S});
  if(g.tu(1)){ g.doan(B,C,'tim',4); g.vuong(B,A,C,.35,'tim'); g.mat([S,A,B],'tim',.16,{tren:1}); }
  if(g.tu(2)){ g.doan(A,H,'do',4.5); g.diem(H,'H','do'); g.vuong(H,A,S,.35); } if(g.tu(3)) g.soDo(A,H,so(a*h/Math.hypot(a,h)),'do'); if(g.tu(4)){ g.soDo(A,B,so(a)); g.soDo(A,S,so(h)); } }},

{id:'mai-nha', lop:11, sgk:25, tt:1, ten:'Mái nhà dốc bao nhiêu độ?', R:7.4, tam:[0,0,2.6], cam:{az:-58,el:16}, anh:0,
 mo:'Ngôi nhà rộng $8$ m, dài $10$ m. Hai mái bằng nhau, nóc cao hơn đầu tường $h$ mét. Tính góc nhị diện tạo bởi hai mái và diện tích tôn cần lợp.',
 ts:[{k:'h', ten:'Nóc cao hơn đầu tường h', tu:1, den:4.5, buoc:.1, dau:2.5, dv:'m'},{k:'w', ten:'Bề rộng nhà', tu:5, den:9, buoc:.5, dau:8, dv:'m'}],
 kq:p=>[['Góc nhị diện giữa hai mái',so(2*Math.atan(p.w/2/p.h)*DO,1)+'°'],['Độ dốc của mái so với trần',so(Math.atan(p.h/(p.w/2))*DO,1)+'°'],['Diện tích tôn hai mái',so(20*Math.hypot(p.w/2,p.h),1)+' m²']],
 buoc:[
  {t:'Mỗi mái là một phần mặt phẳng, hai mái gặp nhau ở nóc nhà. Mái càng dốc thì góc ở nóc càng nhỏ.'},
  {t:'Nóc nhà là giao tuyến của hai mặt phẳng mái, cũng là cạnh của góc nhị diện.', cam:{az:-40,el:26}},
  {t:'Lấy $O$ trên nóc. Kẻ $OA$ trên mái trái, $OB$ trên mái phải, cùng vuông góc với nóc. Góc $\\widehat{AOB}$ là góc phẳng nhị diện.', cam:{az:-48,el:20}},
  {t:'Nhìn từ đầu hồi: $H$ là trung điểm $AB$ nên $\\tan\\widehat{AOH}=\\dfrac{AH}{OH}$ và $\\widehat{AOB}=2\\,\\widehat{AOH}$.', cam:{az:-90,el:3}},
  {t:'Mỗi mái là hình chữ nhật dài $10$ m, rộng $OA=\\sqrt{AH^2+OH^2}$. Diện tích tôn là $2\\cdot 10\\cdot OA$.', cam:{az:-35,el:30}}],
 ve(g,p){ const w=p.w/2,T=3.2,L=5,n=T+p.h,t=Math.min(1,g.b),a=1-.82*t,x=Math.min(1,Math.max(0,g.b-3)),P=(x,y,z)=>[x,y,z],A1=P(-w,-L,0),B1=P(w,-L,0),C1=P(w,L,0),D1=P(-w,L,0),A2=P(-w,-L,T),B2=P(w,-L,T),C2=P(w,L,T),D2=P(-w,L,T),N1=P(0,-L,n),N2=P(0,L,n);
  g.dat(15,'co'); g.luon(); const vien=t<.1?'ngoai':''; g.daDien([[A1,B1,B2,A2],[B1,C1,C2,B2],[C1,D1,D2,C2],[D1,A1,A2,D2]],'tuong',a,null); g.mat([A2,B2,N1],'tuong',a); g.mat([C2,D2,N2],'tuong',a);
  g.daDien([[A2,N1,N2,D2],[B2,N1,N2,C2]],'ngoi',1-.5*t,null); [[A1,B1],[B1,C1],[C1,D1],[D1,A1],[A1,A2],[B1,B2],[C1,C2],[D1,D2],[A2,B2],[C2,D2],[A2,D2],[B2,C2],[A2,N1],[B2,N1],[C2,N2],[D2,N2],[N1,N2]].forEach(([P,Q])=>g.doan(P,Q,'muc',2,vien));
  const y=-L-.03; if(a>.3){ g.mat([P(-.6,y,0),P(.6,y,0),P(.6,y,2.1),P(-.6,y,2.1)],'go',a); for(const s of [-1,1]) g.mat([P(s*w*.62-.5,y,1.1),P(s*w*.62+.5,y,1.1),P(s*w*.62+.5,y,2.1),P(s*w*.62-.5,y,2.1)],'kinh',a); for(const k of [-2.5,2.5]) g.mat([P(w+.03,k-.7,1.1),P(w+.03,k+.7,1.1),P(w+.03,k+.7,2.1),P(w+.03,k-.7,2.1)],'kinh',a); }
  const c=-1.5,O=P(0,c,n),A=P(-w,c,T),B=P(w,c,T),H=P(0,c,T);
  if(g.tu(1)){ g.doan(N1,N2,'do',5.5); g.nhan(N2,'nóc nhà','so','do'); }
  if(g.tu(2)){ g.doan(O,A,'xanh',4.5); g.doan(O,B,'xanh',4.5); ten(g,{O,A,B}); g.vuong(O,A,N2,.6); g.vuong(O,B,N2,.6); g.goc(O,A,B,1.3,'cam',so(2*Math.atan(w/p.h)*DO,1)+'°'); }
  if(g.tu(3)){ g.doan(A,B,'mo',2.5); g.doan(O,H,'do',3); g.diem(H,'H','do',[0,16]); g.soDo(A,H,so(w)+' m'); } }},

{id:'kim-tu-thap', lop:11, sgk:27, tt:1, ten:'Kim tự tháp kính', R:24, tam:[0,0,7.5], cam:{az:-62,el:15}, anh:0,
 mo:'Một nhà trưng bày dạng hình chóp tứ giác đều, mặt ốp kính, cạnh đáy $a=34$ m, chiều cao $h=20$ m. Tính thể tích, diện tích kính và độ nghiêng của mặt kính so với mặt đất.',
 ts:[{k:'a', ten:'Cạnh đáy a', tu:20, den:40, buoc:1, dau:34, dv:'m'},{k:'h', ten:'Chiều cao h', tu:10, den:28, buoc:1, dau:20, dv:'m'}],
 kq:p=>[['Thể tích',so(p.a*p.a*p.h/3,0)+' m³'],['SM (đường cao mặt bên)',so(Math.hypot(p.a/2,p.h))+' m'],['Diện tích kính 4 mặt bên',so(2*p.a*Math.hypot(p.a/2,p.h),0)+' m²'],['Mặt kính nghiêng so với đất',so(Math.atan(2*p.h/p.a)*DO,1)+'°']],
 buoc:[
  {t:'Người đứng cạnh cao $1{,}7$ m, em nhìn để hình dung công trình lớn cỡ nào nha.'},
  {t:'Hình chóp đều có $SO$ vuông góc với đáy tại tâm $O$. Thể tích $V=\\dfrac13 a^2h$.', cam:{az:-62,el:24}},
  {t:'Gọi $M$ là trung điểm $BC$. Tam giác $SBC$ cân tại $S$ nên $SM \\perp BC$, đồng thời $OM \\perp BC$. Góc giữa mặt kính và mặt đất là $\\widehat{SMO}$.', cam:{az:-35,el:20}},
  {t:'Tam giác $SOM$ vuông tại $O$: $\\tan\\widehat{SMO}=\\dfrac{SO}{OM}=\\dfrac{2h}{a}$ và $SM=\\sqrt{h^2+\\dfrac{a^2}{4}}$.', cam:{az:-88,el:6}},
  {t:'Bốn mặt bên bằng nhau nên diện tích kính là $4\\cdot\\dfrac12\\cdot a\\cdot SM=2a\\cdot SM$.', cam:{az:-50,el:26}}],
 ve(g,p){ const a=p.a/2,A=[-a,-a,0],B=[a,-a,0],C=[a,a,0],D=[-a,a,0],S=[0,0,p.h],O=[0,0,0],M=[a,0,0]; g.dat(46); g.luon(); for(const [P,Q] of [[A,B],[B,C],[C,D],[D,A]]) for(let i=1;i<8;i++){ const t=i/8; g.doan(noi(P,S,t),noi(Q,S,t),'kim',1.1,'ngoai'); g.doan(noi(P,Q,t),t<.5?noi(P,S,t):noi(Q,S,1-t),'kim',1.1,'ngoai'); }
  g.daDien(chop(A,B,C,D,S),'kinh',.42-.2*Math.min(1,g.b),'muc',2.4);
  g.nguoi([a+3,-a-2,0]); g.nguoi([a+4.4,-a-1,0],1.7,'cam');
  if(g.tu(1)){ g.doan(O,S,'do',4); ten(g,{S,A,B,C,D}); g.diem(O,'O','do',[-12,10]); g.soDo(O,S,so(p.h)+' m','do'); }
  if(g.tu(2)){ g.doan(S,M,'xanh',4); g.doan(O,M,'xanh',4); g.diem(M,'M','xanh'); g.vuong(M,S,B,1.8); g.vuong(O,S,M,1.8); g.goc(M,O,S,4.5,'cam',so(Math.atan(2*p.h/p.a)*DO,1)+'°'); } if(g.tu(3)) g.mat([S,O,M],'xanh',.25); }},

{id:'cot-day-neo', lop:11, sgk:24, tt:1, ten:'Cột ăng-ten và ba dây neo', R:9, tam:[0,0,6.4], cam:{az:-50,el:14}, anh:2,
 mo:'Cột ăng-ten dựng vuông góc với mặt đất. Ba dây cáp neo từ điểm $H$ trên cột, cao $h=12$ m, xuống ba điểm $A$, $B$, $C$ trên mặt đất cách chân cột $r=5$ m. Dây dài bao nhiêu và nghiêng bao nhiêu so với mặt đất?',
 ts:[{k:'h', ten:'Độ cao điểm buộc dây h', tu:5, den:13, buoc:.5, dau:12, dv:'m'},{k:'r', ten:'Khoảng cách từ chân cột r', tu:2, den:8, buoc:.5, dau:5, dv:'m'}],
 kq:p=>[['Mỗi dây dài',so(Math.hypot(p.h,p.r))+' m'],['Ba dây cần',so(3*Math.hypot(p.h,p.r),1)+' m cáp'],['Góc giữa dây và mặt đất',so(Math.atan(p.h/p.r)*DO,1)+'°']],
 buoc:[
  {t:'Ba dây bằng nhau thì giữ cột đứng thẳng. Em kéo $r$ để xem dây căng xa hay gần thay đổi gì.'},
  {t:'Cột vuông góc với mặt đất nên vuông góc với mọi đường thẳng nằm trên mặt đất: $HO \\perp OA$, $HO \\perp OB$, $HO \\perp OC$.', cam:{az:-50,el:32}},
  {t:'Hình chiếu của dây $HA$ trên mặt đất là $OA$. Vì vậy góc giữa dây và mặt đất là $\\widehat{HAO}$.', cam:{az:-90,el:8}},
  {t:'Tam giác $HOA$ vuông tại $O$: $HA=\\sqrt{h^2+r^2}$, $\\tan\\widehat{HAO}=\\dfrac{h}{r}$.', cam:{az:-90,el:6}}],
 ve(g,p){ const O=[0,0,0],H=[0,0,p.h],q=i=>[p.r*Math.cos(i*2*PI/3),p.r*Math.sin(i*2*PI/3),0],A=q(0),B=q(1),C=q(2); g.dat(17,'co'); g.luon(); g.tru(O,Z,.13,14,'kim',1,{nu:16}); for(const z of [12.6,13.2,13.8]) g.hop([0,0,z],[1.6,.08,.08],'kim');
  for(const P of [A,B,C]){ g.doan(H,P,'xanh',3); g.hop(P,[.5,.5,.18],'toi'); } g.cau(H,.24,'cam',1,{n:14}); g.diem(H,'H','cam',[16,-6]); ten(g,{A,B,C}); g.nguoi([1.6,-3.4,0]);
  if(g.tu(1)){ [A,B,C].forEach(P=>{ g.doan(O,P,'cam',3); g.vuong(O,H,P,.7); }); g.diem(O,'O','do',[-12,12]); } if(g.tu(2)){ g.goc(A,O,H,1.5,'cam',so(Math.atan(p.h/p.r)*DO,1)+'°'); } if(g.tu(3)){ g.mat([H,O,A],'cam',.25); g.soDo(H,A,so(Math.hypot(p.h,p.r))+' m','xanh'); g.soDo(O,A,so(p.r)+' m'); } }},

{id:'bon-nuoc', lop:11, sgk:27, tt:1, ten:'Bơm nước vào bồn hình chóp cụt', R:2.25, tam:[0,0,.55], cam:{az:-58,el:20}, anh:3,
 mo:'Bồn nước dạng hình chóp cụt tứ giác đều, miệng là hình vuông cạnh $2$ m, đáy là hình vuông cạnh $1{,}2$ m, cao $1{,}5$ m. Bồn chứa được bao nhiêu lít? Nước dâng đến đâu thì được một nửa?',
 ts:[{k:'x', ten:'Nước cao (phần trăm chiều cao bồn)', tu:0, den:100, buoc:1, dau:60, dv:'%', chay:6},{k:'a', ten:'Cạnh miệng bồn', tu:1.6, den:2.4, buoc:.1, dau:2, dv:'m'},{k:'d', ten:'Cạnh đáy bồn', tu:.6, den:1.4, buoc:.1, dau:1.2, dv:'m'}],
 kq:p=>{ const h=1.5,V0=(a,b,h)=>h/3*(a*a+a*b+b*b),x=h*p.x/100,c=p.d+(p.a-p.d)*p.x/100,T=V0(p.a,p.d,h),N=V0(c,p.d,x); return [['Bồn chứa được',so(T*1000,0)+' lít'],['Đang có',so(N*1000,0)+' lít ('+so(N/T*100,0)+'% bồn)'],['Cạnh mặt nước',so(c)+' m']]; },
 buoc:[
  {t:'Bấm nút chạy để bơm nước. Để ý: nước cao nửa bồn vẫn chưa được nửa thể tích, vì bồn càng lên càng rộng.'},
  {t:'Kéo dài bốn cạnh bên, chúng gặp nhau tại $S$. Bồn nước là hình chóp lớn bỏ đi hình chóp nhỏ màu xám.', cam:{az:-58,el:8,k:.72}},
  {t:'Thể tích khối chóp cụt đều: $V=\\dfrac{h}{3}\\left(S_1+\\sqrt{S_1S_2}+S_2\\right)$ với $S_1$, $S_2$ là diện tích hai đáy.', cam:{az:-58,el:24}},
  {t:'Phần nước cũng là chóp cụt. Cạnh mặt nước ở độ cao $x$ là $c=b+(a-b)\\cdot\\dfrac{x}{h}$, với $a$ là cạnh miệng, $b$ là cạnh đáy. Nước cao khoảng $62\\%$ thì mới được nửa bồn.', p:{x:60}, cam:{az:-75,el:14}}],
 ve(g,p){ const h=1.5,x=h*p.x/100,c=p.d+(p.a-p.d)*p.x/100,v=(s,z)=>[[-s/2,-s/2,z],[s/2,-s/2,z],[s/2,s/2,z],[-s/2,s/2,z]],D=v(p.d,0),M=v(p.a,h),N=v(c,x),S=[0,0,-h*p.d/(p.a-p.d)],be=(a,b)=>a.map((P,i)=>[P,a[(i+1)%4],b[(i+1)%4],b[i]]);
  g.luon(); g.daDien([D,...be(D,M)],'kim',.2); if(x>.001){ be(D,N).forEach(m=>g.mat(m,'nuoc',.32)); g.mat(N,'nuoc',.62); g.mat(D,'nuoc',.3); N.forEach((P,i)=>g.doan(P,N[(i+1)%4],'nuoc',2.5)); }
  g.f=Math.min(g.tu(1),g.den(1)); if(g.f>0){ D.forEach(P=>g.doan(P,S,'mo',2.2)); be(D,D.map(()=>S)).forEach(m=>g.mat([m[0],m[1],S],'mo',.3)); g.diem(S,'S'); }
  g.tu(2); if(g.b>1.5){ g.soDo(M[1],M[2],so(p.a)+' m'); g.soDo(D[0],D[1],so(p.d)+' m'); g.f=1; g.doan([0,0,0],[0,0,h],'do',2.5); g.soDo([0,0,0],[0,0,h*.5],'h = 1,5 m','do'); } if(g.tu(3)) g.soDo(N[0],N[1],so(c)+' m','xanh'); }},

/* ================= LỚP 12 ================= */
{id:'hop-tu-tam-ton', lop:12, sgk:5, tt:1, ten:'Gấp tấm tôn thành hộp lớn nhất', R:4.3, tam:[0,0,.45], cam:{az:-58,el:34}, anh:2,
 mo:'Tấm tôn hình vuông cạnh $60$ cm. Cắt ở bốn góc bốn hình vuông cạnh $x$ cm rồi gấp lên thành hộp không nắp. Tìm $x$ để hộp chứa được nhiều nhất.',
 ts:[{k:'x', ten:'Cạnh hình vuông cắt bỏ x', tu:2, den:28, buoc:.5, dau:6, dv:'cm'},{k:'t', ten:'Gấp bốn cạnh lên', tu:0, den:100, buoc:1, dau:0, dv:'%', chay:2}],
 kq:p=>[['Đáy hộp',so(60-2*p.x,1)+' × '+so(60-2*p.x,1)+' cm'],['Hộp cao',so(p.x,1)+' cm'],['Thể tích',so(p.x*(60-2*p.x)**2,0)+' cm³']],
 dothi:{ten:'Thể tích theo x', k:'x', f:x=>x*(60-2*x)**2, tu:0, den:30, moc:[[10,16000,'10 cm']]},
 buoc:[
  {t:'Tấm tôn còn nguyên, bốn góc màu cam là phần sẽ cắt bỏ.', p:{t:0}},
  {t:'Cắt bốn góc. Phần đáy còn lại là hình vuông cạnh $60-2x$ (cm), với $0<x<30$.', p:{t:0}},
  {t:'Gấp lên được hộp có chiều cao $x$. Thể tích $V(x)=x(60-2x)^2$.', p:{t:100}},
  {t:'$V\'(x)=(60-2x)(60-6x)$, bằng $0$ khi $x=10$. Lúc đó hộp lớn nhất, $V=16\\,000$ cm³, tức $16$ lít.', p:{t:100,x:10}}],
 ve(g,p){ const k=.1,a=60*k,x=p.x*k,b=a/2-x,q=p.t/100*PI/2,c=Math.cos(q)*x,s=Math.sin(q)*x,day=[[-b,-b,0],[b,-b,0],[b,b,0],[-b,b,0]]; g.dat(8.5); g.luon(); const o={bong:1};
  g.daDien([day,...day.map((P,i)=>{ const Q=day[(i+1)%4],n=[[0,-1,0],[1,0,0],[0,1,0],[-1,0,0]][i],d=[n[0]*c,n[1]*c,s]; return [P,Q,cong(Q,d),cong(P,d)]; })].map(m=>m.map(P=>cong(P,[0,0,.02]))),'kim',.92,'muc',2.2,o);
  const f=g.den(0); if(f>0) for(const [i,j] of [[-1,-1],[1,-1],[1,1],[-1,1]]){ const e=(1-f)*.9,P=[i*(b+e),j*(b+e),.02],u=[i*x,0,0],v=[0,j*x,0]; g.f=f; g.mat([P,cong(P,u),cong(cong(P,u),v),cong(P,v)],'cam',.9); }
  g.luon(); g.soDo(cong(day[0],[0,0,.02]),cong(day[1],[0,0,.02]),so(60-2*p.x,1)); g.nhan([b+(c?c/2:0),b,s/2+.02],'x','so','do'); }},

{id:'lon-nuoc', lop:12, sgk:5, tt:1, ten:'Lon nước tốn ít nhôm nhất', R:8.6, tam:[0,0,5.2], cam:{az:-90,el:15}, anh:0,
 mo:'Lon nước hình trụ chứa $330$ ml. Bán kính đáy $r$ bằng bao nhiêu thì tốn ít nhôm nhất? (Coi vỏ lon dày như nhau ở mọi chỗ.)',
 ts:[{k:'r', ten:'Bán kính đáy r', tu:2.5, den:6, buoc:.01, dau:3, dv:'cm'},{k:'u', ten:'Trải vỏ lon ra', tu:0, den:100, buoc:1, dau:0, dv:'%', chay:3}],
 kq:p=>[['Lon cao h',so(330/PI/p.r**2)+' cm'],['Diện tích nhôm',so(2*PI*p.r**2+660/p.r,1)+' cm²'],['h : 2r',so(165/PI/p.r**3)]],
 dothi:{ten:'Diện tích nhôm theo r', k:'r', f:r=>2*PI*r*r+660/r, tu:2, den:6.5, moc:[[Math.cbrt(165/PI),2*PI*Math.cbrt(165/PI)**2+660/Math.cbrt(165/PI),'3,74 cm']]},
 buoc:[
  {t:'Lon nào cũng chứa $330$ ml. Kéo $r$: lon thấp và bè, hoặc cao và ốm.', p:{u:0}},
  {t:'Từ $\\pi r^2h=330$ suy ra $h=\\dfrac{330}{\\pi r^2}$.', p:{u:0}},
  {t:'Trải vỏ ra: thân lon là hình chữ nhật dài $2\\pi r$, cao $h$, thêm hai hình tròn. $S=2\\pi r^2+2\\pi rh=2\\pi r^2+\\dfrac{660}{r}$.', p:{u:100}, cam:{az:-90,el:24,k:.54}},
  {t:'$S\'=4\\pi r-\\dfrac{660}{r^2}$, bằng $0$ khi $r=\\sqrt[3]{\\dfrac{165}{\\pi}}\\approx 3{,}74$ cm. Khi đó $h=2r$: chiều cao đúng bằng đường kính đáy.', p:{u:0,r:3.74}}],
 ve(g,p){ const r=p.r,h=330/PI/r/r,f=p.u/100,k=(1-f)/r,P=(s,z)=>k<1e-4?[s,-r,z]:[Math.sin(k*s)/k,-r+(1-Math.cos(k*s))/k,z],e=PI*r,l=f*2.4,cung=z=>Array.from({length:49},(_,i)=>P(-e+2*e*i/48,z+.05)); g.dat(20); g.luon();
  g.cong((u,v)=>P(-e+2*e*u,v*h+.05),60,1,'khoi',.9,{rim:1}); g.cung(cung(0),'muc',2); g.cung(cung(h),'muc',2); if(f>.01){ g.doan(P(-e,0),P(-e,h),'muc',2); g.doan(P(e,0),P(e,h),'muc',2); }
  const n=[0,-Math.sin(f*PI/2),Math.cos(f*PI/2)],O1=[0,0,h+.05+f*(r+1.9)],O2=[0,0,.06]; g.dia(O1,n,r,'kim',1); g.tron(O1,n,r); g.dia(f>0?[0,-f*r*2.5,.06]:O2,Z,r,'kim',1); g.tron(f>0?[0,-f*r*2.5,.06]:O2,Z,r);
  if(f<.05){ g.cung(g.vong([0,0,h+.06],Z,r*.3),'muc',1.4,'ngoai'); g.nhan([r+.9,0,h/2],'h = '+so(h,1),'so','do'); g.doan([0,0,h+.07],[r,0,h+.07],'do',3); g.nhan([r/2,0,h+.9],'r = '+so(r),'so','do'); }
  else if(f>.9){ g.nhan([0,-r,h+1],'2πr = '+so(2*PI*r,1),'so','do'); g.nhan([e+1.4,-r,h/2],'h = '+so(h,1),'so','do'); } }},

{id:'den-treo', lop:12, sgk:6, tt:1, ten:'Đèn treo bằng ba sợi dây', R:1.42, tam:[0,0,.12], cam:{az:-65,el:10}, anh:1,
 mo:'Đèn nặng $60$ N treo bằng ba dây dài bằng nhau, buộc vào ba điểm cách đều nhau trên một vòng tròn bán kính $r=0{,}6$ m ở trần, trần cao hơn chỗ buộc đèn $0{,}8$ m. Mỗi dây chịu lực bao nhiêu?',
 ts:[{k:'r', ten:'Bán kính vòng treo r', tu:.2, den:1.2, buoc:.05, dau:.6, dv:'m'},{k:'h', ten:'Từ đèn lên trần h', tu:.4, den:1.1, buoc:.05, dau:.8, dv:'m'},{k:'P', ten:'Trọng lượng đèn P', tu:30, den:80, buoc:5, dau:60, dv:'N'}],
 kq:p=>{ const c=p.h/Math.hypot(p.h,p.r); return [['Góc giữa dây và phương thẳng đứng',so(Math.acos(c)*DO,1)+'°'],['Lực căng mỗi dây',so(p.P/3/c,1)+' N'],['Ba lực cộng lại',so(p.P)+' N, hướng lên']]; },
 buoc:[
  {t:'Ba dây cùng giữ một chiếc đèn. Mũi tên tím là trọng lực $\\vec P$ kéo đèn xuống.'},
  {t:'Mỗi dây kéo đèn theo hướng của dây bằng lực $\\vec{T_1}$, $\\vec{T_2}$, $\\vec{T_3}$. Ba lực có độ lớn bằng nhau.'},
  {t:'Nối ba vectơ liên tiếp nhau: $\\vec{T_1}+\\vec{T_2}+\\vec{T_3}$ hướng thẳng lên và cân bằng với $\\vec P$.', cam:{az:-65,el:24}},
  {t:'Mỗi dây đỡ được phần thẳng đứng $T\\cos\\alpha=\\dfrac{P}{3}$ nên $T=\\dfrac{P}{3\\cos\\alpha}$. Kéo $r$ lớn lên: dây càng xoè thì càng căng.', cam:{az:-65,el:6}}],
 ve(g,p){ const k=1.1/60,O=[0,0,0],H=[0,0,p.h],A=[0,1,2].map(i=>[p.r*Math.cos(i*2*PI/3+.96),p.r*Math.sin(i*2*PI/3+.96),p.h]),c=p.h/Math.hypot(p.h,p.r),T=A.map(P=>nhan(dv(P),p.P/3/c*k)); g.luon();
  g.mat(g.vong([0,0,p.h+.02],Z,1.32,40).slice(0,-1),'tuong',.35); g.tron([0,0,p.h],Z,p.r,'mo',1.6); A.forEach(P=>{ g.doan(P,O,'muc',2); g.cau(P,.035,'toi',1,{n:12}); });
  g.xoay([0,0,-.34],Z,t=>.3-.26*t*t,t=>t*.34,'nang',.9,{nv:10}); g.cau([0,0,-.33],.1,'trang',1,{n:12}); g.mui(O,[0,0,-p.P*k],'tim',4.5,.05,'noi'); g.nhan([.12,0,-p.P*k*.9],'P','so vt','tim');
  const f=g.tu(1); if(f>0) T.forEach((t,i)=>{ g.mui(O,t,['cam','la','do'][i],4.5); g.nhan(cong(t,[0,0,.1]),'T'+'₁₂₃'[i],'so vt',['cam','la','do'][i]); });
  if(g.tu(2)){ g.mui(T[0],cong(T[0],T[1]),'la',3); const q=cong(T[0],T[1]); g.mui(q,cong(q,T[2]),'do',3); g.mui(O,[0,0,p.P*k],'xanh',5); g.nhan([0,0,p.P*k+.1],'tổng ba lực','so','xanh'); } if(g.tu(3)) g.goc(O,H,A[0],.34,'cam','α'); }},

{id:'flycam', lop:12, sgk:7, tt:1, ten:'Toạ độ của chiếc flycam', R:34, tam:[16,14,11], cam:{az:-52,el:20}, anh:2,
 mo:'Người điều khiển đứng tại gốc $O$. Trục $Ox$ hướng đông, $Oy$ hướng bắc, $Oz$ hướng lên, đơn vị mét. Flycam đang ở $M(30;20;25)$. Flycam cách người điều khiển bao xa?',
 ts:[{k:'x', ten:'Hoành độ x', tu:0, den:40, buoc:1, dau:30, dv:'m'},{k:'y', ten:'Tung độ y', tu:0, den:35, buoc:1, dau:20, dv:'m'},{k:'z', ten:'Cao độ z', tu:0, den:30, buoc:1, dau:25, dv:'m'}],
 kq:p=>[['Toạ độ',`M(${p.x}; ${p.y}; ${p.z})`],['Cách người điều khiển OM',so(Math.hypot(p.x,p.y,p.z),1)+' m'],['Khoảng cách trên mặt đất',so(Math.hypot(p.x,p.y),1)+' m']],
 buoc:[
  {t:'Kéo từng thanh: $x$ đưa flycam sang đông, $y$ sang bắc, $z$ lên cao. Mỗi ô trên mặt đất dài $10$ m.'},
  {t:'Chiếu $M$ xuống mặt đất $(Oxy)$ được $M_1(x;y;0)$. Đoạn $MM_1$ chính là độ cao $z$.'},
  {t:'Từ $M_1$ kẻ vuông góc tới $Ox$ và $Oy$ để đọc $x$ và $y$. Cả ba số tạo thành một hình hộp chữ nhật.', cam:{az:-60,el:34}},
  {t:'$OM$ là đường chéo của hình hộp: $OM=\\sqrt{x^2+y^2+z^2}$.', cam:{az:-45,el:16}}],
 ve(g,p){ const {x,y,z}=p,M=[x,y,z],N=[x,y,0]; g.dat(56,'co',[16,14,0]); g.luon(); for(let i=0;i<=4;i++){ g.doan([i*10,0,.02],[i*10,40,.02],'mo',1,'ngoai'); g.doan([0,i*10,.02],[40,i*10,.02],'mo',1,'ngoai'); } truc(g,46,[46,46,36]); g.nguoi([0,0,0],3.4,'cam');
  g.hop([x,y,z-.35],[2.2,1.3,.8],'toi'); for(const [i,j] of [[1,1],[1,-1],[-1,1],[-1,-1]]){ const C=[x+i*2.1,y+j*2.1,z+.5]; g.doan([x,y,z+.2],C,'toi',3); g.dia(C,Z,1.35,'kinh',.75); g.tron(C,Z,1.35,'toi',1.3); } g.nhan([x,y,z+2.6],'M','dinh','do',[0,-8]);
  if(g.tu(1)){ g.doan(M,N,'xanh',3.5); g.diem(N,'M₁','xanh'); g.soDo(M,N,so(z),'xanh'); }
  if(g.tu(2)){ g.doan(N,[x,0,0],'la',3); g.doan(N,[0,y,0],'do',3); g.diem([x,0,0],'','do'); g.diem([0,y,0],'','la'); g.nhan([x,-2.5,0],so(x),'so','do'); g.nhan([-2.8,y,0],so(y),'so','la'); if(x*y*z){ g.daDien(hopMat([0,0,0],[x,0,0],N,[0,y,0],[0,0,z],[x,0,z],M,[0,y,z]),'khoi',.1,'mo',1.4,{khoi:0}); } }
  if(g.tu(3)){ g.doan([0,0,0],M,'cam',4.5); g.soDo([0,0,0],M,so(Math.hypot(x,y,z),1)+' m','cam'); } }},

{id:'pin-mat-troi', lop:12, sgk:16, tt:1, ten:'Đặt tấm pin mặt trời nghiêng bao nhiêu?', R:3.2, tam:[0,-.2,1.35], cam:{az:-28,el:16}, anh:0,
 mo:'Tấm pin nghiêng góc $\\beta$ so với mặt đất, quay về hướng nam. Mặt trời cao góc $\\gamma$ so với mặt đất. Tia nắng tạo với mặt pin góc bao nhiêu? Đặt thế nào thì nhận nhiều nắng nhất?',
 ts:[{k:'b', ten:'Pin nghiêng β', tu:0, den:60, buoc:1, dau:15, dv:'°'},{k:'c', ten:'Mặt trời cao γ', tu:15, den:90, buoc:1, dau:50, dv:'°'},{k:'d', ten:'Mặt trời lệch khỏi hướng nam', tu:-60, den:60, buoc:1, dau:0, dv:'°'}],
 kq:p=>{ const s=sinPin(p); return [['Góc giữa tia nắng và mặt pin φ',so(Math.asin(s)*DO,1)+'°'],['sin φ',so(s,3)],['Nhận được so với chiếu thẳng góc',so(s*100,0)+'%']]; },
 buoc:[
  {t:'Nắng chiếu càng thẳng góc với mặt pin thì pin nhận được càng nhiều. Kéo $\\beta$ để nghiêng pin.'},
  {t:'Chọn $Ox$ hướng đông, $Oy$ hướng bắc, $Oz$ hướng lên. Mặt pin có vectơ pháp tuyến $\\vec n=(0;-\\sin\\beta;\\cos\\beta)$.', cam:{az:-10,el:12}},
  {t:'Hướng từ pin tới mặt trời là $\\vec u$. Góc $\\varphi$ giữa tia nắng và mặt pin: $\\sin\\varphi=\\dfrac{|\\vec u\\cdot\\vec n|}{|\\vec u|\\,|\\vec n|}$.', cam:{az:-10,el:12}},
  {t:'Khi mặt trời ở hướng nam, $\\sin\\varphi=\\sin(\\beta+\\gamma)$, lớn nhất khi $\\beta+\\gamma=90^\\circ$. Mặt trời cao $50^\\circ$ thì nghiêng pin $40^\\circ$.', p:{b:40,c:50,d:0}, cam:{az:0,el:5}}],
 ve(g,p){ const b=p.b/DO,c=p.c/DO,d=p.d/DO,u=[Math.cos(c)*Math.sin(d),-Math.cos(c)*Math.cos(d),Math.sin(c)],n=[0,-Math.sin(b),Math.cos(b)],e=[0,Math.cos(b),Math.sin(b)],O=[0,0,1.15],q=(x,y,z=0)=>cong(O,cong([x,0,0],cong(nhan(e,y),nhan(n,z)))); g.dat(7.5,'co'); g.luon();
  g.hop([0,0,0],[.7,.7,.08],'toi'); g.tru([0,0,0],Z,.06,1.1,'kim',1,{nu:12}); const w=1.5,h=.85; g.daDien(hopMat(q(-w,-h,-.07),q(w,-h,-.07),q(w,h,-.07),q(-w,h,-.07),q(-w,-h),q(w,-h),q(w,h),q(-w,h)),'xanh',1,'muc',1.8); for(let i=1;i<6;i++) g.doan(q(-w+i*.5,-h,.01),q(-w+i*.5,h,.01),'kinh',1,'ngoai'); for(let i=1;i<3;i++) g.doan(q(-w,-h+i*2*h/3,.01),q(w,-h+i*2*h/3,.01),'kinh',1,'ngoai');
  const C=q(0,0,.01); g.cau(cong(C,nhan(u,3)),.3,'nang',1,{rim:0,bong:0,n:24}); for(const [x,y] of [[0,0],[-1.05,.5],[1.05,.5],[-1.05,-.5],[1.05,-.5]]){ const P=q(x,y,.01); g.mui(cong(P,nhan(u,x?1.5:2.65)),P,'nang',x?2:3.6,.035); }
  if(g.tu(1)){ g.mui(C,cong(C,nhan(n,1.35)),'do',4.5); g.nhan(cong(C,nhan(n,1.5)),'n','so vt','do'); }
  if(g.tu(2)){ const v=tru(u,nhan(n,V.cham(u,n))); if(dai(v)>.02){ const D=cong(C,nhan(dv(v),.84)); g.doan(C,D,'cam',4); g.goc(C,D,cong(C,u),.6,'cam','φ'); } g.nhan(cong(C,nhan(u,2.2)),'u','so vt','vang'); } }},

{id:'phu-song', lop:12, sgk:17, tt:1, ten:'Vùng phủ sóng của flycam', R:128, tam:[10,0,40], cam:{az:-62,el:16}, anh:2,
 mo:'Flycam bay ở độ cao $d=60$ m, phát wifi xa tối đa $R=100$ m. Vùng có sóng trên mặt đất là hình gì, rộng bao nhiêu? Bạn đứng cách điểm $H$ ngay dưới flycam $70$ m có bắt được sóng không?',
 ts:[{k:'d', ten:'Flycam bay cao d', tu:10, den:120, buoc:1, dau:60, dv:'m'},{k:'R', ten:'Sóng đi xa R', tu:50, den:110, buoc:1, dau:100, dv:'m'},{k:'m', ten:'Bạn đứng cách H', tu:0, den:130, buoc:1, dau:70, dv:'m'}],
 kq:p=>{ const r=p.R>p.d?can(p.R**2-p.d**2):0,q=Math.hypot(p.d,p.m); return [['Bán kính vùng có sóng trên đất',r?so(r,1)+' m':'Sóng không tới đất'],['Bạn cách flycam',so(q,1)+' m'],['Bạn có bắt được sóng?',q<=p.R?'Có':'Không']]; },
 buoc:[
  {t:'Flycam bay lên cao thì sóng phủ rộng hơn hay hẹp đi? Kéo thử $d$ nha.'},
  {t:'Những điểm cách flycam $I$ không quá $R$ tạo thành khối cầu tâm $I$, bán kính $R$.', cam:{az:-62,el:10}},
  {t:'Mặt đất cắt mặt cầu theo đường tròn tâm $H$, với $H$ là hình chiếu của $I$ trên mặt đất. Bán kính $r=\\sqrt{R^2-d^2}$.', cam:{az:-75,el:28}},
  {t:'Bạn ở $A$: $IA=\\sqrt{d^2+HA^2}$. Nếu $IA\\le R$ thì $A$ nằm trong khối cầu và bắt được sóng.', cam:{az:-90,el:8}}],
 ve(g,p){ const I=[0,0,p.d],H=[0,0,0],r=p.R>p.d?can(p.R**2-p.d**2):0,A=[p.m,0,0],co=Math.hypot(p.d,p.m)<=p.R; g.dat(235,'co'); g.luon(); g.hop([0,0,p.d-2],[11,7,4],'toi'); for(const [i,j] of [[1,1],[1,-1],[-1,1],[-1,-1]]) g.dia([i*9,j*9,p.d+3],Z,6,'kinh',.8);
  g.nguoi(A,14,co?'la':'do'); g.nhan([p.m,0,20],co?'có sóng':'mất sóng','so',co?'la':'do'); g.nhan([0,0,p.d+8],'I','dinh','muc',[0,-10]);
  g.cau(I,p.R,'xanh',.1,{che:0,bong:0,n:52}); if(g.tu(1)){ g.tron(I,Z,p.R,'xanh',1.6); g.tron(I,[0,1,0],p.R,'xanh',1.6); }
  if(r){ g.luon(); g.dia([0,0,.4],Z,r,'xanh',.28,{tren:1}); g.tron([0,0,.5],Z,r,'xanh',3.5); }
  if(g.tu(2)){ g.doan(I,H,'do',3.5); g.soDo(I,H,so(p.d),'do'); g.diem(H,'H','do',[-12,10]); if(r){ const q=-PI/3,B=[r*Math.cos(q),r*Math.sin(q),.5]; g.doan(I,B,'xanh',3); g.doan(H,B,'cam',3.5); g.vuong(H,I,B,8); g.soDo(H,B,'r = '+so(r,1),'cam'); if(g.b<2.5) g.soDo(I,B,so(p.R),'xanh'); } }
  if(g.tu(3)){ g.doan(I,A,co?'la':'do',4); g.diem(A,'A',co?'la':'do',[0,16]); g.soDo(I,A,so(Math.hypot(p.d,p.m),1),co?'la':'do'); g.doan(H,A,'mo',2.5); } }},

{id:'coc-tron-xoay', lop:12, sgk:13, tt:1, ten:'Chiếc cốc tròn xoay và tích phân', R:3.5, tam:[0,0,2], cam:{az:-70,el:18}, anh:2,
 mo:'Lòng cốc có dạng tròn xoay, sinh ra khi quay hình phẳng giới hạn bởi $y=\\sqrt{x}$, trục $Ox$ và $x=4$ quanh trục $Ox$ (đơn vị cm, trục $Ox$ dựng đứng). Cốc chứa được bao nhiêu?',
 ts:[{k:'q', ten:'Quay quanh trục', tu:0, den:360, buoc:1, dau:0, dv:'°', chay:4},{k:'n', ten:'Cắt thành số lát', tu:2, den:60, buoc:1, dau:8, dv:'lát', chay:6},{k:'h', ten:'Chiều cao lòng cốc', tu:1, den:4, buoc:.1, dau:4, dv:'cm'}],
 kq:p=>[['Tổng thể tích '+p.n+' lát',so(PI*p.h**2/2*(1-1/p.n),3)+' cm³'],['Thể tích đúng πh² : 2',so(PI*p.h**2/2,3)+' cm³'],['Còn thiếu',so(PI*p.h**2/2/p.n,3)+' cm³']],
 buoc:[
  {t:'Hình phẳng màu cam nằm giữa đường cong $y=\\sqrt x$ và trục $Ox$.', p:{q:0}},
  {t:'Quay một vòng quanh $Ox$, đường cong vạch ra thành cốc.', p:{q:360}},
  {t:'Cắt cốc thành các lát mỏng. Mỗi lát gần như một hình trụ bán kính $\\sqrt{x}$, thể tích $\\pi(\\sqrt x)^2\\Delta x$.', p:{q:360,n:8}, cam:{az:-70,el:10}},
  {t:'Lát càng mỏng, tổng càng sát thể tích thật: $V=\\pi\\displaystyle\\int_0^4(\\sqrt x)^2\\,dx=\\pi\\cdot\\dfrac{4^2}{2}=8\\pi\\approx 25{,}1$ cm³.', p:{q:360,n:60}, cam:{az:-70,el:10}}],
 ve(g,p){ const h=p.h,g0=-PI/2,q=p.q/DO,cg=a=>Array.from({length:33},(_,i)=>{ const z=h*(i/32)**2,r=can(z); return [r*Math.cos(a),r*Math.sin(a),z]; }),a=-q; g.luon(); g.mui([0,0,-.6],[0,0,5],'xanh',2.2,.035); g.nhan([0,0,5.2],'x','dinh','xanh',[0,0]); g.mui([0,0,0],[2.9,0,0],'do',2.2,.035); g.nhan([3.05,0,0],'y','dinh','do',[0,0]); g.nhan([0,0,0],'O','dinh','muc',[-12,6]);
  const bm=(a,mau,al)=>{ const c=cg(a); for(let i=0;i<32;i++) g.mat([[0,0,c[i][2]],c[i],c[i+1],[0,0,c[i+1][2]]].slice(i?0:1),mau,al,{tren:1}); g.cung(c,mau,4); };
  if(q>.01){ const e=V.co(Z),lech=Math.atan2(e[0][1],e[0][0]); g.xoay([0,0,0],Z,t=>can(h)*t,t=>h*t*t,'kinh',.3,{g:q,g0:-lech-q,nv:16,nu:Math.max(6,Math.ceil(q*9))}); g.cung(Array.from({length:61},(_,i)=>[can(h)*Math.cos(a*i/60),can(h)*Math.sin(a*i/60),h]),'muc',2.2); }
  const f=g.tu(2); g.f=1-f*.75; if(g.f>0) bm(0,'cam',.55); if(q>.01 && q<6.27){ g.f=1; bm(a,'cam',.55); }
  if(f>0 && p.n){ g.f=f; const n=Math.round(p.n),d=h/n; for(let i=1;i<n;i++) g.tru([0,0,i*d],Z,can(i*d),d,i%2?'cam':'nang',1,{nu:n>24?18:32}); if(n<=20) for(let i=1;i<n;i++) g.tron([0,0,(i+1)*d],Z,can(i*d),'muc',1.2,'ngoai'); } }},

{id:'leu-trai', lop:12, sgk:13, tt:1, ten:'Thể tích chiếc lều trại', R:3.25, tam:[0,0,1.05], cam:{az:-58,el:16}, anh:1,
 mo:'Lều có đáy là hình vuông cạnh $4$ m, cao $h=2{,}4$ m. Cắt ngang ở độ cao nào cũng được hình vuông, và hai khung chéo là hai đường parabol. Tính thể tích bên trong lều.',
 ts:[{k:'x', ten:'Độ cao mặt cắt x', tu:0, den:95, buoc:1, dau:40, dv:'% h', chay:5},{k:'h', ten:'Chiều cao lều h', tu:1.6, den:3, buoc:.1, dau:2.4, dv:'m'}],
 kq:p=>{ const t=1-p.x/100; return [['Cạnh hình vuông ở mặt cắt',so(4*can(t))+' m'],['Diện tích mặt cắt S(x)',so(16*t)+' m²'],['Thể tích lều',so(8*p.h,1)+' m³']]; },
 buoc:[
  {t:'Lều đặc thì khó thấy bên trong. Kéo thanh độ cao để đưa mặt phẳng cắt lên xuống.'},
  {t:'Khung parabol đỉnh ở nóc nên ở độ cao $x$, nửa cạnh hình vuông là $2\\sqrt{1-\\dfrac{x}{h}}$. Diện tích mặt cắt: $S(x)=16\\left(1-\\dfrac{x}{h}\\right)$.', cam:{az:-58,el:34}},
  {t:'Xếp chồng rất nhiều lát vuông mỏng thì đầy chiếc lều.', cam:{az:-50,el:22}},
  {t:'Cộng tất cả lát lại bằng tích phân: $V=\\displaystyle\\int_0^h 16\\left(1-\\dfrac xh\\right)dx=8h$. Với $h=2{,}4$ m, $V=19{,}2$ m³.', cam:{az:-58,el:16}}],
 ve(g,p){ const h=p.h,s=z=>2*can(Math.max(0,1-z/h)),z0=h*p.x/100,goc=[[-1,-1],[1,-1],[1,1],[-1,1]],xep=g.tu(2); g.dat(8,'co'); g.luon();
  for(let i=0;i<4;i++){ const A=goc[i],B=goc[(i+1)%4]; g.cong((u,v)=>{ const r=2*(1-v),z=h*(1-(1-v)**2); return [(A[0]+(B[0]-A[0])*u)*r,(A[1]+(B[1]-A[1])*u)*r,z]; },4,20,'cam',.34-.16*xep,{rim:0,khoi:1}); g.cung(Array.from({length:25},(_,k)=>{ const t=1-k/24; return [A[0]*2*t,A[1]*2*t,h*(1-t*t)]; }),'muc',3); g.doan([A[0]*2,A[1]*2,0],[B[0]*2,B[1]*2,0],'muc',2.2); }
  g.nguoi([-2.8,1.3,0]); g.nhan([0,-2.25,0],'4 m','so');
  if(xep<1){ g.f=1-xep; const r=s(z0),q=goc.map(([x,y])=>[x*r,y*r,z0+.01]); g.mat(q,'xanh',.6,{tren:1}); q.forEach((P,i)=>g.cung([P,q[(i+1)%4]],'xanh',3.2)); g.soDo(q[0],q[1],so(2*r)+' m','xanh'); }
  if(xep>0){ const n=18,d=h/n,k=Math.ceil(n*xep); g.f=1; for(let i=0;i<k;i++){ const r=s((i+.5)*d)*2; g.hop([0,0,i*d],[r,r,d*.82],i%2?'xanh':'khoi',1); } } }}
];
function catLP(t){ const q=lapPhuong(4),k=Object.values(q); return V.cat(hopMat(...k),[1,1,1],12*t); }
function sinPin(p){ const b=p.b/DO,c=p.c/DO,d=p.d/DO; return Math.cos(c)*Math.cos(d)*Math.sin(b)+Math.sin(c)*Math.cos(b); }
H3.BAI = BAI; H3.so = so;
})();
