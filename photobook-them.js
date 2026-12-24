/* Phần thêm của Photobook: phụ kiện bám theo mặt và phông nền sau lưng.
   Chỉ tải khi học sinh mở Photobook; phần nhận diện (vendor/mediapipe) chỉ tải khi em chọn món đầu tiên.
   Nhận diện chạy ngay trên máy của em, không có ảnh nào được gửi đi.
   h: các hàm vẽ có sẵn trong index.html.

   Vẽ phụ kiện: gốc (0,0) ở giữa hai mắt, bề ngang mặt = 200, trục y hướng xuống.
   m.tren: mép trên trán (âm), m.mui: chóp mũi, m.ma: hai gò má. Mỗi loại (dau, mat, ma) đeo được một món. */
window.PBThem = h => {
  const {dat, tron, net, to, no, oRo, bongTuyet, sao4, chau, nhan, thongTuyet, gay} = h;
  const goiCong = (x, m, day, mau, vien) => { net(x,`M-112 ${m.tren+58}C-108 ${m.tren-72} 108 ${m.tren-72} 112 ${m.tren+58}`,vien,day+5); net(x,`M-112 ${m.tren+58}C-108 ${m.tren-72} 108 ${m.tren-72} 112 ${m.tren+58}`,mau,day); };
  const dinh = m => m.tren-38;   // đỉnh vòng cài tóc
  const hoa = (x, mau, nhuy='#ffd766') => { for(let i=0;i<6;i++){ x.rotate(Math.PI/3); x.fillStyle = mau; x.beginPath(); x.ellipse(0,-17,11,15,0,0,7); x.fill(); x.strokeStyle = 'rgba(120,40,70,.28)'; x.lineWidth = 2; x.stroke(); } tron(x,0,0,9.5,'#d99a24'); tron(x,0,0,8,nhuy); };
  const sao5 = (x, r, mau, vien, l=5) => { x.beginPath(); for(let i=0;i<10;i++){ const q = i%2?r*.52:r, t = i*Math.PI/5-Math.PI/2; x.lineTo(q*Math.cos(t),q*Math.sin(t)); } x.closePath(); x.lineJoin = 'round'; if(vien){ x.strokeStyle = vien; x.lineWidth = l*2; x.stroke(); } x.fillStyle = mau; x.fill(); };
  const TIM = 'M0 34C-46 6 -44 -34 -18 -34Q-4 -34 0 -18Q4 -34 18 -34C44 -34 46 6 0 34Z';
  const doi = (x, f) => { for(const d of [-1,1]){ x.save(); x.scale(d,1); f(x,d); x.restore(); } };
  const kinh = (x, tam, cau='#2a2c35') => { net(x,`M${tam-22} -6Q0 -20 ${-(tam-22)} -6`,cau,8); doi(x,y=>net(y,`M${tam+40} -6L104 -12`,cau,8)); };

  const PHU_KIEN = {
    santa:{t:'Mũ Noel', loai:'dau', noel:1, ve:(x,m) => dat(x,0,m.tren-6,1,-.06,y=>{ to(y,'M-104 -4C-96 -120 -30 -176 40 -172C112 -168 158 -112 166 -38C140 -78 116 -86 98 -74C102 -48 104 -24 104 -4Z','#d8303f','#8a1722',5); net(y,'M-70 -52C-58 -104 -26 -136 14 -146','#f58d90',9); net(y,'M98 -74C92 -96 78 -112 60 -120','#a51b2a',5);
      tron(y,166,-22,27,'#c9d6e6'); tron(y,165,-24,24,'#fff'); y.fillStyle='#c9d6e6'; y.beginPath(); y.roundRect(-126,-26,252,50,25); y.fill(); y.fillStyle='#fff'; y.beginPath(); y.roundRect(-124,-27,248,45,22); y.fill(); for(let i=-104;i<=104;i+=26) tron(y,i,-24+(i%52?0:3),14,'#fff'); },1)},
    tuanloc:{t:'Tuần lộc', loai:'dau', noel:1, ve:(x,m) => { goiCong(x,m,9,'#7a4a28','#4e2d16'); doi(x,y=>{ const d = 'M46 0C54 -34 58 -62 50 -112M52 -40C76 -48 88 -62 92 -90M54 -72C38 -82 32 -94 32 -112'; dat(y,0,dinh(m)+4,1,0,z=>{ net(z,d,'#5d3519',23); net(z,d,'#a66d3d',16); net(z,'M50 -30C55 -54 56 -78 49 -106','#c99463',4); },1); dat(y,96,m.tren-2,1,.5,z=>{ to(z,'M-22 14C-30 -26 -4 -50 40 -46C38 -8 14 18 -22 14Z','#a66d3d','#5d3519',5); to(z,'M-8 4C-10 -18 6 -32 26 -32C24 -12 10 4 -8 4Z','#f1b9a4'); }); });
      dat(x,0,dinh(m)+2,.62,0,oRo,1); dat(x,m.mui.x,m.mui.y,1,0,y=>{ const g = y.createRadialGradient(-8,-9,2,0,0,27); g.addColorStop(0,'#ffc4bd'); g.addColorStop(.35,'#e9313d'); g.addColorStop(1,'#b0121f'); tron(y,0,0,25,g); tron(y,-9,-10,5.5,'rgba(255,255,255,.9)'); },1); }},
    nodo:{t:'Nơ đỏ', loai:'dau', noel:1, ve:(x,m) => { dat(x,0,m.tren-66,1.1,0,y=>no(y),1); dat(x,-6,m.tren-24,.5,.12,y=>{ to(y,'M-24 20C-24 -28 24 -28 24 20L32 30H-32Z','#f3c14b','#9a6512',5); tron(y,0,34,8,'#9a6512'); net(y,'M-10 6C-10 -8 -4 -14 2 -14','#fff3c4',5); },1); }},
    caithong:{t:'Cây thông', loai:'dau', noel:1, ve:(x,m) => { goiCong(x,m,10,'#2f8a5b','#174a30'); doi(x,(y,d)=>{ const b = dinh(m)+10; net(y,`M52 ${b}q10 -8 0 -16q-10 -8 2 -16q12 -8 2 -18`,'#d9b04c',5); dat(y,58,b-98,.92,d*0+.14,z=>{ thongTuyet(z); z.shadowColor = 'transparent'; for(const [a,c,f] of [[-26,62,'#e24a4f'],[8,52,'#ffd766'],[30,68,'#7fc4e8'],[-10,24,'#ffd766'],[16,14,'#e24a4f']]) tron(z,a,c,6.5,f); dat(z,0,-84,1,0,q=>sao5(q,17,'#ffd766','#c98a24',2.5)); },1); }); }},
    bittai:{t:'Bịt tai bông', loai:'dau', noel:1, ve:(x,m) => { const y0 = 22, d = `M-116 ${y0}C-124 ${m.tren-112} 124 ${m.tren-112} 116 ${y0}`; net(x,d,'#a82a45',20); net(x,d,'#f28aa3',13); doi(x,y=>dat(y,120,y0,1,0,z=>{ for(let i=0;i<14;i++){ const t = i*Math.PI/7; tron(z,34*Math.cos(t),40*Math.sin(t),14,'#f3d3da'); } for(let i=0;i<14;i++){ const t = i*Math.PI/7+.2; tron(z,31*Math.cos(t)-2,37*Math.sin(t)-2,13,'#fff7f8'); } z.shadowColor = 'transparent'; const g = z.createRadialGradient(-8,-10,4,0,0,38); g.addColorStop(0,'#fff'); g.addColorStop(1,'#fbe6ea'); z.fillStyle = g; z.beginPath(); z.ellipse(0,0,32,38,0,0,7); z.fill(); },1)); }},
    mulen:{t:'Mũ len', loai:'dau', noel:1, ve:(x,m) => dat(x,0,m.tren+4,1,0,y=>{ const b = 'M-116 -10C-128 -156 128 -156 116 -10Z'; to(y,b,'#3f6fb5','#22406e',5); y.save(); y.clip(new Path2D(b)); y.fillStyle='#fff'; y.fillRect(-130,-72,260,9); y.fillRect(-130,-30,260,7); for(let i=-112;i<=112;i+=28) dat(y,i,-51,.2,0,z=>bongTuyet(z,'#fff',11)); y.fillStyle='#d8303f'; y.fillRect(-130,-92,260,12); y.restore(); y.fillStyle='#d8303f'; y.strokeStyle='#8a1722'; y.lineWidth=5; y.beginPath(); y.roundRect(-126,-20,252,44,20); y.fill(); y.stroke(); for(let i=-104;i<=104;i+=16) net(y,`M${i} -12V16`,'#f0757f',4);
      for(let i=0;i<12;i++) tron(y,24*Math.cos(i*.524),-128+24*Math.sin(i*.524),12,'#d7e2f0'); for(let i=0;i<12;i++) tron(y,21*Math.cos(i*.524+.2)-2,-130+21*Math.sin(i*.524+.2),12,'#fff'); tron(y,0,-130,20,'#fff'); },1)},
    no:{t:'Nơ hồng', loai:'dau', ve:(x,m) => dat(x,74,m.tren-22,.98,.3,y=>no(y,['#f79ab4','#e2708f','#ffd9e4','#a63d5d']),1)},
    kep:{t:'Kẹp tóc', loai:'dau', ve:(x,m) => { dat(x,-92,m.tren+36,1,-1.02,y=>{ nhan(y,-46,-9,92,18,9,'#ffd766','#b9821d',4); for(let i=-32;i<=32;i+=16) tron(y,i,0,4.5,'#fffbe9'); },1); dat(x,-72,m.tren+8,1,-.95,y=>{ nhan(y,-44,-9,88,18,9,'#9fd4f2','#4c86ad',4); for(let i=-30;i<=30;i+=15) tron(y,i,0,4.5,'#fff'); },1); dat(x,-46,m.tren-18,1.12,.2,y=>hoa(y,'#fff'),1); dat(x,90,m.tren+16,.78,.4,y=>{ to(y,TIM,'#f2607f','#a63d5d',6); net(y,'M-22 -20Q-28 -14 -26 -4','#ffd0da',5); },1); }},
    vonghoa:{t:'Vòng hoa', loai:'dau', ve:(x,m) => { net(x,`M-114 ${m.tren+44}C-100 ${m.tren-62} 100 ${m.tren-62} 114 ${m.tren+44}`,'#4c8f5c',9); const P = [[-114,44,.86,'#fff'],[-90,8,1.02,'#f7a8c4'],[-56,-18,1.1,'#fff'],[-19,-32,1.22,'#f2809f'],[22,-32,1.14,'#ffe1a8'],[58,-18,1.12,'#f7a8c4'],[91,8,1,'#fff'],[114,44,.84,'#f2809f']]; for(const [a,b] of P) for(const g of [-.9,.9]) dat(x,a,m.tren+b,.34,(a<0?Math.PI:0)+g,y=>to(y,'M0 0C20 -30 70 -34 110 0C70 34 20 30 0 0Z','#69ad72','#3c7a4a',8)); P.forEach(([a,b,c,mau],i)=>dat(x,a,m.tren+b,c,i,y=>hoa(y,mau),1)); }},
    tho:{t:'Tai thỏ', loai:'dau', ve:(x,m) => { doi(x,(y,d)=>dat(y,46,dinh(m)+12,1,d>0?.2:.1,z=>{ to(z,'M-26 8C-48 -70 -36 -168 2 -176C40 -168 46 -70 26 8Z','#fffafb','#d9a7b4',5); to(z,'M-12 -6C-26 -70 -20 -136 2 -144C24 -136 26 -70 13 -6Z','#f9b9c8'); },1)); goiCong(x,m,13,'#fffafb','#d9a7b4'); dat(x,-46,dinh(m)+14,.46,-.1,y=>no(y,['#f79ab4','#e2708f','#ffd9e4','#a63d5d'])); }},
    meo:{t:'Tai mèo', loai:'dau', ve:(x,m) => { doi(x,y=>dat(y,68,dinh(m)+22,1,.3,z=>{ to(z,'M-46 14C-42 -34 -22 -80 4 -92C30 -76 46 -30 46 14Z','#3a3440','#1e1a22',5); to(z,'M-24 6C-22 -26 -10 -54 4 -62C18 -52 26 -24 26 6Z','#f4a3b6'); },1)); goiCong(x,m,11,'#3a3440','#1e1a22'); }},
    gau:{t:'Tai gấu', loai:'dau', ve:(x,m) => { doi(x,y=>dat(y,76,dinh(m)+2,1,0,z=>{ tron(z,0,0,43,'#6f4526'); tron(z,0,0,38,'#b98052'); z.shadowColor='transparent'; tron(z,0,5,23,'#f3cfae'); },1)); goiCong(x,m,12,'#b98052','#6f4526'); }},
    vuong:{t:'Vương miện', loai:'dau', ve:(x,m) => dat(x,0,m.tren-14,1,0,y=>{ const g = y.createLinearGradient(0,-110,0,10); g.addColorStop(0,'#fff0a8'); g.addColorStop(.5,'#f6c544'); g.addColorStop(1,'#d9942a'); to(y,'M-88 4L-104 -74L-54 -38L0 -108L54 -38L104 -74L88 4Q0 24 -88 4Z',g,'#9a6512',6); net(y,'M-84 -12Q0 8 84 -12','#fff3c4',5); for(const [a,b,r,c] of [[-104,-78,11,'#f2607f'],[0,-114,14,'#f2607f'],[104,-78,11,'#f2607f']]){ tron(y,a,b,r+2.5,'#9a6512'); tron(y,a,b,r,c); tron(y,a-3,b-4,3.2,'#fff'); } for(const [a,b,c] of [[-46,-18,'#5bb8e8'],[0,-28,'#ef5a78'],[46,-18,'#5bb8e8']]){ to(y,`M${a} ${b-17}L${a+13} ${b}L${a} ${b+17}L${a-13} ${b}Z`,c,'#9a6512',4); } },1)},
    cunhan:{t:'Mũ cử nhân', loai:'dau', ve:(x,m) => dat(x,0,m.tren-8,1,-.04,y=>{ to(y,'M-96 4C-98 -34 -92 -56 -88 -62H88C92 -56 98 -34 96 4Q0 -26 -96 4Z','#23345f','#121c38',5); to(y,'M0 -122L156 -70L0 -20L-156 -70Z','#2f467e','#121c38',6); net(y,'M-128 -70L0 -110L60 -92','#6d86c4',4); tron(y,0,-72,8,'#f6c544'); net(y,'M0 -72Q70 -70 118 -54V8','#f6c544',6); to(y,'M108 8H128L134 52H102Z','#f6c544','#b9821d',4); net(y,'M112 20V46M118 20V48M124 20V46','#b9821d',2.5); },1)},
    kinhkeo:{t:'Kính kẹo gậy', loai:'mat', noel:1, ve:x => { kinh(x,50,'#d8303f'); doi(x,y=>{ y.fillStyle='rgba(255,255,255,.14)'; y.beginPath(); y.arc(50,4,40,0,7); y.fill(); y.strokeStyle='#8a1722'; y.lineWidth=19; y.stroke(); y.strokeStyle='#fff'; y.lineWidth=14; y.stroke(); y.strokeStyle='#d8303f'; y.setLineDash([15.7,15.7]); y.stroke(); y.setLineDash([]); }); dat(x,88,-34,.46,.3,oRo,1); }},
    kinhtim:{t:'Kính trái tim', loai:'mat', ve:x => { kinh(x,52,'#e0466b'); doi(x,y=>dat(y,51,4,1.26,0,z=>{ to(z,TIM,'rgba(255,120,160,.42)','#e0466b',8); net(z,'M-24 -18Q-28 -10 -24 0','rgba(255,255,255,.85)',5); })); }},
    kinhram:{t:'Kính râm', loai:'mat', ve:x => { kinh(x,54); doi(x,(y,d)=>{ const g = y.createLinearGradient(0,-34,0,44); g.addColorStop(0,'#15161c'); g.addColorStop(1,'#4d4f63'); to(y,'M10 -26C34 -36 78 -38 102 -28C104 8 92 42 56 42C22 42 10 12 10 -26Z',g,'#15161c',7); net(y,d>0?'M28 -14L46 -18M26 4L34 2':'M88 -20L70 -20M90 -4L82 -4','rgba(255,255,255,.7)',6); }); }},
    kinhtron:{t:'Kính tròn', loai:'mat', ve:x => { kinh(x,50,'#6b4a30'); doi(x,y=>{ y.fillStyle='rgba(255,255,255,.12)'; y.strokeStyle='#6b4a30'; y.lineWidth=8; y.beginPath(); y.arc(50,4,40,0,7); y.fill(); y.stroke(); net(y,'M30 -14Q36 -22 46 -24','rgba(255,255,255,.75)',5); }); }},
    kinhsao:{t:'Kính ngôi sao', loai:'mat', ve:x => { kinh(x,58,'#e39a1c'); doi(x,y=>dat(y,53,4,1,0,z=>{ sao5(z,52,'rgba(255,190,50,.4)','#e39a1c',15); sao5(z,52,'rgba(0,0,0,0)','#ffd45e',8); net(z,'M-14 -12L-4 -20','rgba(255,255,255,.9)',6); })); }},
    tuyetma:{t:'Bông tuyết', loai:'ma', noel:1, ve:(x,m) => m.ma.forEach((p,i)=>{ hongMa(x,p,.5); const d = i?1:-1; for(const [a,b,c] of [[0,0,.3],[d*26,-16,.2],[-d*20,-20,.17]]) dat(x,p.x+a,p.y+b,c,a,y=>{ bongTuyet(y,'#6fb1e0',13); bongTuyet(y,'#fff',7); }); })},
    mahong:{t:'Má hồng', loai:'ma', ve:(x,m) => m.ma.forEach(p=>{ hongMa(x,p,.75); for(const a of [-10,2,14]) net(x,`M${p.x+a} ${p.y+6}l6 -11`,'rgba(226,72,104,.75)',3.5); })},
    raumeo:{t:'Râu mèo', loai:'ma', ve:(x,m) => { to(x,`M${m.mui.x-17} ${m.mui.y-10}Q${m.mui.x} ${m.mui.y-18} ${m.mui.x+17} ${m.mui.y-10}Q${m.mui.x+12} ${m.mui.y+8} ${m.mui.x} ${m.mui.y+13}Q${m.mui.x-12} ${m.mui.y+8} ${m.mui.x-17} ${m.mui.y-10}Z`,'#f28aa3','#7d3b4d',3.5); m.ma.forEach((p,i)=>{ const d = i?1:-1; hongMa(x,p,.4); for(const [b,c] of [[-6,-12],[10,8],[26,28]]) net(x,`M${p.x-d*8} ${p.y+b}Q${p.x+d*28} ${p.y+b-6} ${p.x+d*62} ${p.y+c-6}`,'#3a3440',4.5); }); }},
    saoma:{t:'Sao dán má', loai:'ma', ve:(x,m) => m.ma.forEach((p,i)=>{ const d = i?1:-1; hongMa(x,p,.35); for(const [a,b,r,c] of [[0,-4,11,'#ffd45e'],[d*24,-15,8,'#f79ac0'],[-d*20,-17,7.5,'#8fd3f5']]) dat(x,p.x+a,p.y+b,1,a*.02,y=>sao5(y,r,c,'#fff',2)); })}
  };
  function hongMa(x, p, dam){ x.save(); x.translate(p.x,p.y); x.scale(1,.72); const g = x.createRadialGradient(0,0,2,0,0,40); g.addColorStop(0,`rgba(255,96,128,${dam})`); g.addColorStop(1,'rgba(255,96,128,0)'); x.fillStyle = g; x.beginPath(); x.arc(0,0,40,0,7); x.fill(); x.restore(); }

  /* Phông nền: ve(x,W,H), đơn vị u co giãn theo cỡ ảnh để hoạ tiết không bị quá to hay quá nhỏ. */
  const doc = (x,H,m) => { const g = x.createLinearGradient(0,0,0,H); m.forEach(([a,c])=>g.addColorStop(a,c)); return g; };
  const ran = i => (i*0.618034)%1, ran2 = i => (i*0.754878)%1;
  const rem = (a,b,c) => (x,W,H) => { const n = 11, w = W/n; for(let i=0;i<n;i++){ const g = x.createLinearGradient(i*w,0,(i+1)*w,0); g.addColorStop(0,c); g.addColorStop(.35,a); g.addColorStop(.62,b); g.addColorStop(1,c); x.fillStyle = g; x.fillRect(i*w-1,0,w+2,H); } x.fillStyle = doc(x,H,[[0,'rgba(0,0,0,.28)'],[.16,'rgba(0,0,0,0)'],[.8,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.2)']]); x.fillRect(0,0,W,H); };
  const may = (x,a,b,c) => dat(x,a,b,c,0,y=>{ y.fillStyle = 'rgba(255,255,255,.92)'; for(const [p,q,r] of [[-70,8,34],[-34,-14,44],[14,-24,52],[60,-4,40],[92,12,28]]){ y.beginPath(); y.arc(p,q,r,0,7); y.fill(); } y.beginPath(); y.roundRect(-104,4,224,38,19); y.fill(); });
  const denDay = (x,W,b,vong,co) => { const M = ['#ffd45e','#ff7a70','#7fd0f0','#8fdc8b','#f79ac0'], n = Math.max(5,Math.round(W/(95*co))); let d = `M0 ${b}`; for(let i=0;i<n;i++) d += `Q${(i+.5)*W/n} ${b+vong} ${(i+1)*W/n} ${b}`; net(x,d,'#143a2a',4*co); for(let i=0;i<n;i++) for(const [t,j] of [[.22,0],[.5,1],[.78,2]]){ const y0 = b+vong*2*t*(1-t); dat(x,(i+t)*W/n,y0+3,co*.62,0,z=>h.den(z,M[(i*3+j)%5])); } };
  const PHONG = {
    loSuoi:{t:'Lò sưởi', noel:1, ve:(x,W,H) => { const u = H/600; x.fillStyle = '#6d2230'; x.fillRect(0,0,W,H); x.fillStyle = 'rgba(255,225,190,.07)'; for(let i=0;i<W;i+=44*u) x.fillRect(i,0,20*u,H); x.fillStyle = '#4a2a1c'; x.fillRect(0,H*.9,W,H*.1);
      const c = W/2, g = x.createRadialGradient(c,H*.75,20,c,H*.75,H*.8); g.addColorStop(0,'rgba(255,180,90,.55)'); g.addColorStop(1,'rgba(255,180,90,0)'); x.fillStyle = '#b9553f'; x.fillRect(c-230*u,H*.4,460*u,H*.52); x.strokeStyle = '#efc7ab'; x.lineWidth = 3*u; for(let r=0;r<9;r++){ const y = H*.4+r*36*u; x.beginPath(); x.moveTo(c-230*u,y); x.lineTo(c+230*u,y); for(let i=-3;i<=3;i++){ const q = c+(i*76+(r%2?38:0))*u; if(Math.abs(q-c)<228*u){ x.moveTo(q,y); x.lineTo(q,y+36*u); } } x.stroke(); }
      nhan(x,c-128*u,H*.56,256*u,H*.36,[90*u,90*u,0,0],'#22100d','#7c3428',10*u); x.save(); x.translate(c,H*.92); x.scale(u*1.5,u*1.5); to(x,'M-58 0C-66 -46 -34 -58 -36 -98C-10 -84 -8 -66 2 -112C30 -88 26 -62 40 -78C62 -44 58 -20 54 0Z','#f2762c'); to(x,'M-34 0C-38 -30 -14 -40 -12 -66C10 -48 14 -44 24 -50C38 -28 34 -12 32 0Z','#ffd45e'); x.restore(); x.fillStyle = g; x.fillRect(0,0,W,H);
      nhan(x,c-262*u,H*.355,524*u,30*u,8*u,'#8a5530','#4a2a1c',4*u); [-190,-95,95,190].forEach((a,i)=>dat(x,c+a*u,H*.42,u*.9,.06,y=>{ to(y,'M-20 0H20V48C22 62 44 62 46 78C46 94 20 94 6 86C-14 78 -20 66 -20 48Z',i%2?'#2f8a5b':'#d8303f','rgba(0,0,0,.35)',4); nhan(y,-25,-10,50,22,9,'#fff'); }));
      for(const a of [-215,215]) dat(x,c+a*u,H*.33,u*.8,0,y=>{ nhan(y,-13,-34,26,56,4,'#fff3dc'); to(y,'M0 -72C14 -52 12 -40 0 -38C-12 -40 -14 -52 0 -72Z','#ffc24a'); }); dat(x,c,H*.17,u*1.25,0,y=>{ for(let i=0;i<22;i++) dat(y,62*Math.cos(i*.2856),62*Math.sin(i*.2856),.42,i*.2856+.8,z=>to(z,'M-40 0C-20 -30 30 -30 50 0C30 30 -20 30 -40 0Z',i%2?'#2c7a4f':'#3a8b5c')); for(let i=0;i<7;i++) tron(y,62*Math.cos(i*.9),62*Math.sin(i*.9),7,'#e24a4f'); dat(y,0,60,.6,0,no); });
      denDay(x,W,8*u,70*u,u); }},
    rungTuyet:{t:'Rừng tuyết', noel:1, ve:(x,W,H) => { const u = H/600; x.fillStyle = doc(x,H,[[0,'#7fb4e0'],[.6,'#d7ebfa'],[1,'#fff']]); x.fillRect(0,0,W,H); tron(x,W*.78,H*.17,46*u,'rgba(255,250,225,.95)');
      for(const [n,y,c,f] of [[11,.5,1.1,.45],[8,.62,1.7,.75],[5,.72,2.5,1]]) for(let i=0;i<n;i++){ x.globalAlpha = f; dat(x,(i+.5)*W/n+(ran(i+n)-.5)*50*u,H*y+(ran2(i+n)-.5)*30*u,c*u,0,thongTuyet); } x.globalAlpha = 1;
      x.fillStyle = '#fff'; x.beginPath(); x.moveTo(0,H*.86); x.bezierCurveTo(W*.3,H*.78,W*.6,H*.92,W,H*.82); x.lineTo(W,H); x.lineTo(0,H); x.fill(); for(let i=0;i<80;i++) tron(x,ran(i)*W,ran2(i)*H,(2+i%4*1.6)*u,'rgba(255,255,255,.95)'); }},
    denVang:{t:'Đèn lấp lánh', noel:1, ve:(x,W,H) => { const u = H/600; x.fillStyle = doc(x,H,[[0,'#0f2f25'],[1,'#1f5a41']]); x.fillRect(0,0,W,H); x.globalCompositeOperation = 'lighter'; for(let i=0;i<64;i++){ const a = ran(i)*W, b = ran2(i)*H, r = (16+i%5*11)*u, g = x.createRadialGradient(a,b,r*.2,a,b,r), m = ['255,196,92','255,226,160','255,120,90'][i%3]; g.addColorStop(0,`rgba(${m},.4)`); g.addColorStop(.85,`rgba(${m},.24)`); g.addColorStop(1,`rgba(${m},0)`); tron(x,a,b,r,g); } x.globalCompositeOperation = 'source-over'; denDay(x,W,14*u,80*u,u*1.1); }},
    doNoel:{t:'Đỏ Noel', noel:1, ve:(x,W,H) => { const u = H/600; x.fillStyle = doc(x,H,[[0,'#c52a39'],[1,'#941624']]); x.fillRect(0,0,W,H); const n = Math.ceil(W/(150*u)); for(let r=0;r<5;r++) for(let i=0;i<=n;i++){ const a = (i+(r%2?.5:0))*150*u, b = (r+.35)*130*u; dat(x,a,b,(r+i)%2?.62*u:.5*u,r,(r+i)%2?y=>bongTuyet(y,'rgba(255,255,255,.88)'):y=>sao4(y,'#f3cf7a')); } }},
    remHong:{t:'Rèm hồng', ve:rem('#ffc6d5','#f7a3b8','#dd7f98')},
    remXanh:{t:'Rèm xanh', ve:rem('#a8cdf0','#84b1de','#5b8bbf')},
    remKem:{t:'Rèm kem', ve:rem('#fff3df','#f0dcc0','#d2b795')},
    mayXanh:{t:'Trời mây', ve:(x,W,H) => { const u = H/600; x.fillStyle = doc(x,H,[[0,'#8cc8f7'],[.6,'#cfe6ff'],[1,'#fbd7ea']]); x.fillRect(0,0,W,H); [[.14,.16,.9],[.56,.1,.7],[.88,.27,1.05],[.3,.42,.7],[.05,.62,1.1],[.74,.58,.9],[.42,.82,1.2],[.98,.86,1]].forEach(([a,b,c])=>may(x,a*W,b*H,c*u)); }},
    caroHong:{t:'Caro hồng', ve:(x,W,H) => { const s = H/12; x.fillStyle = '#fff5f7'; x.fillRect(0,0,W,H); x.fillStyle = 'rgba(243,140,168,.38)'; for(let i=0;i<W;i+=s*2) x.fillRect(i,0,s,H); for(let i=0;i<H;i+=s*2) x.fillRect(0,i,W,s); }},
    timBay:{t:'Trái tim', ve:(x,W,H) => { const u = H/600; x.fillStyle = doc(x,H,[[0,'#ffe3ec'],[1,'#ffc2d4']]); x.fillRect(0,0,W,H); for(let i=1;i<34;i++) dat(x,ran(i)*W,ran2(i)*H,(.4+i%4*.22)*u,(ran(i*3)-.5)*.9,y=>to(y,TIM,['#f2607f','#fff','#f79ab4'][i%3])); }},
    bangDen:{t:'Bảng đen', ve:(x,W,H) => { const u = H/600; x.fillStyle = '#f0e2c8'; x.fillRect(0,0,W,H); nhan(x,-20,H*.05,W+40,H*.74,0,'#235442','#a9743f',22*u); x.fillStyle = 'rgba(255,255,255,.88)'; x.textAlign = 'left'; [['a² + b² = c²',.06,.18,46,-.04],['Δ = b² − 4ac',.6,.17,40,.04],['∫',.05,.5,110,0],['x² dx',.12,.46,40,0],['sin²x + cos²x = 1',.5,.32,34,-.03],['π ≈ 3,14',.72,.6,40,.05],['10 điểm!',.08,.68,44,-.05]].forEach(([t,a,b,s,g])=>{ x.save(); x.translate(a*W,b*H); x.rotate(g); x.font = `400 ${s*u}px KaTeX_Main,"Be Vietnam Pro",serif`; x.fillText(t,0,0); x.restore(); }); x.fillStyle = '#a9743f'; x.fillRect(0,H*.8,W,16*u); }}
  };

  /* ---------- Nhận diện (MediaPipe, chạy trên máy) ---------- */
  let mat = null, nguoi = null, tai = null, hang = Promise.resolve();
  const kieu = {};
  const G = '/vendor/mediapipe/';
  async function taiMay(canMat, canNguoi, k='VIDEO'){
    if(!tai) tai = import(G+'vision_bundle.mjs').catch(e=>{ tai = null; throw e; });
    const V = await tai, tep = {wasmLoaderPath:G+'vision_wasm_internal.js', wasmBinaryPath:G+'vision_wasm_internal.wasm'};
    if(canMat && !mat) kieu.mat = k, mat = V.FaceLandmarker.createFromOptions(tep,{baseOptions:{modelAssetPath:G+'face_landmarker.task', delegate:'CPU'}, runningMode:k, numFaces:4, minFaceDetectionConfidence:.4}).catch(e=>{ mat = null; throw e; });
    if(canMat) await mat;
    if(canNguoi && !nguoi) kieu.nguoi = k, nguoi = V.ImageSegmenter.createFromOptions(tep,{baseOptions:{modelAssetPath:G+'selfie_segmenter.tflite', delegate:'CPU'}, runningMode:k, outputConfidenceMasks:true, outputCategoryMask:false}).catch(e=>{ nguoi = null; throw e; });
    if(canNguoi) await nguoi;
  }
  async function doiKieu(k){ if(mat && kieu.mat!==k){ kieu.mat = k; await (await mat).setOptions({runningMode:k}); } if(nguoi && kieu.nguoi!==k){ kieu.nguoi = k; await (await nguoi).setOptions({runningMode:k}); } }
  const MOI_NGOAI = [61,185,40,39,37,0,267,269,270,409,291,375,321,405,314,17,84,181,91,146], MOI_TRONG = [78,191,80,81,82,13,312,311,310,415,308,324,318,402,317,14,87,178,88,95];
  const VIEN_MAT = [10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109];
  // Đổi 478 điểm trên mặt thành hệ toạ độ của phụ kiện
  function khungMat(p, W, H){
    const P = i => ({x:p[i].x*W, y:p[i].y*H}), giua = (a,b) => ({x:(a.x+b.x)/2, y:(a.y+b.y)/2});
    const e1 = giua(P(33),P(133)), e2 = giua(P(362),P(263)), o = giua(e1,e2), g = Math.atan2(e2.y-e1.y,e2.x-e1.x), c = Math.cos(g), s = Math.sin(g);
    const rong = Math.hypot(P(454).x-P(234).x,P(454).y-P(234).y), cao = Math.hypot(P(152).x-P(10).x,P(152).y-P(10).y), co = Math.max(rong,cao*.74)/200;
    const ve = q => ({x:((q.x-o.x)*c+(q.y-o.y)*s)/co, y:(-(q.x-o.x)*s+(q.y-o.y)*c)/co}), tran = ve(P(10));
    return {o, g, co, vien:VIEN_MAT.map(P), moi:[MOI_NGOAI,MOI_TRONG].map(l=>l.map(P)), m:{tren:tran.y, lech:tran.x, mui:ve(P(4)), ma:[ve(P(50)),ve(P(280))].sort((a,b)=>a.x-b.x)}};
  }
  // Mỗi lúc chỉ nhận diện một ảnh; truc = đang xem trực tiếp từ camera
  const tim = (...a) => hang = hang.catch(()=>{}).then(()=>timMot(...a));
  async function timMot(cv, canMat, canNguoi, truc, canh){
    const kieuMoi = truc?'VIDEO':'IMAGE'; await taiMay(canMat,canNguoi,kieuMoi); await doiKieu(kieuMoi);
    const kq = {}, t = performance.now();
    if(canMat){ const f = await mat; kq.mat = truc ? giuMat(f.detectForVideo(cv,t).faceLandmarks.map(p=>khungMat(p,cv.width,cv.height)),t) : timKy(f,cv); }
    if(canNguoi){ const s = await nguoi, r = truc?s.segmentForVideo(cv,t):s.segment(cv), k = r.confidenceMasks[0], a = k.getAsFloat32Array(), n = canh && doiCanh(canh,cv,a,k.width,k.height,truc,t); kq.nen = n ? matNa(n,canh.W,canh.H,truc?null:cv) : matNa(a,k.width,k.height,truc?null:cv); r.close(); }
    return kq;
  }
  // Ảnh chụp xong: tìm thêm trong từng phần ảnh phóng to, vì chụp nhóm thì mặt nhỏ dễ bị sót
  function timKy(f, cv){
    const W = cv.width, H = cv.height, a = Math.round(Math.min(W,H)*.62), ds = [], o = xuong(a,a), x = o.getContext('2d');
    const gom = (lm,u,v,b) => lm.forEach(p=>{ const m = khungMat(p.map(q=>({x:(u+q.x*b[0])/W, y:(v+q.y*b[1])/H, z:q.z*b[0]/W})),W,H); if(!ds.some(n=>Math.hypot(n.o.x-m.o.x,n.o.y-m.o.y)<90*Math.max(n.co,m.co))) ds.push(m); });
    gom(f.detect(cv).faceLandmarks,0,0,[W,H]);
    for(const v of [0,H-a]) for(const u of [0,(W-a)/2,W-a]){ x.drawImage(cv,u,v,a,a,0,0,a,a); gom(f.detect(o).faceLandmarks,u,v,[a,a]); }
    return ds.slice(0,8);
  }
  // Mặt bị tay che hay cử động nhanh thì có khung hình không nhận ra: giữ chỗ cũ thêm chốc lát cho phụ kiện khỏi nháy
  let matCu = [];
  function giuMat(ds, t){
    const con = matCu.filter(m=>t-m.luc<350 && !ds.some(n=>Math.hypot(n.o.x-m.o.x,n.o.y-m.o.y)<140*Math.max(n.co,m.co)));
    ds.forEach(m=>{ m.luc = t; }); return matCu = [...ds,...con];
  }

  /* Bộ tách người hay bỏ sót bàn tay đang đưa lên hoặc đang cử động. Camera thường đứng yên, nên máy nhớ dần cảnh phía sau:
     chỗ nào khác hẳn cảnh đã nhớ và dính liền với người thì cũng là người. Camera bị xê dịch thì bỏ phần nhớ, học lại từ đầu. */
  const taoCanh = (w,h2) => { const W = 256, H = Math.round(256*h2/w), n = W*H; return {W, H, mau:new Float32Array(n*3), dem:new Uint8Array(n), khac:new Float32Array(n), truoc:null, luc:0, cv:xuong(W,H)}; };
  const chepCanh = c => ({...c, mau:c.mau.slice(), dem:c.dem.slice(), khac:c.khac.slice(), cv:xuong(c.W,c.H)});
  // Em chọn phông sau khi chụp: học cảnh nền từ các khung hình nhỏ đã giữ trong lúc mở camera
  const hocCanh = ds => ds.canh = ds.canh || (hang = hang.catch(()=>{}).then(async()=>{ await taiMay(false,true,'IMAGE'); await doiKieu('IMAGE'); const s = await nguoi, C = taoCanh(ds[0].width,ds[0].height); let t = 1;
    for(let v=0;v<Math.ceil(26/ds.length);v++) for(const c of ds){ const r = s.segment(c), k = r.confidenceMasks[0]; doiCanh(C,c,k.getAsFloat32Array(),k.width,k.height,true,t+=100); r.close(); } return C; }));
  // Camera xê dịch bao nhiêu điểm ảnh so với cảnh đã nhớ (dời, xoay, phóng), tính theo mép vật ở phần nền
  function lechMay(mau, dem, d, g, a, W, H, ro){
    const A = Array.from({length:4},()=>[0,0,0,0,0]), S = (o) => mau[o*3]+mau[o*3+1]+mau[o*3+2]; let so = 0;
    for(let y=2;y<H-2;y++) for(let i=2;i<W-2;i++){ const j = y*W+i; if(a[j]>.1 || dem[j]<ro || dem[j-1]<ro || dem[j+1]<ro || dem[j-W]<ro || dem[j+W]<ro) continue;
      const gx = (S(j+1)-S(j-1))/6, gy = (S(j+W)-S(j-W))/6, e = (d[j*4]*g[0]+d[j*4+1]*g[1]+d[j*4+2]*g[2]-S(j))/3; if(gx*gx+gy*gy<16 || Math.abs(e)>70) continue;
      const u = (i-W/2)/(W/2), v = (y-H/2)/(W/2), q = [gx,gy,gx*u+gy*v,-gx*v+gy*u]; so++; for(let r=0;r<4;r++){ for(let c=0;c<4;c++) A[r][c] += q[r]*q[c]; A[r][4] -= q[r]*e; } }
    if(so<60) return 0;
    for(let r=0;r<4;r++) A[r][r] = A[r][r]*1.02+so*.5;
    for(let r=0;r<4;r++) for(let k=0;k<4;k++) if(k!==r){ const f = A[k][r]/A[r][r]; for(let c=r;c<5;c++) A[k][c] -= f*A[r][c]; }
    const [tx,ty,z,x] = A.map((h,r)=>h[4]/h[r]); return Math.hypot(tx,ty)+Math.hypot(z,x)*.7;
  }
  const mauDa = (d,p) => { const R = d[p], G = d[p+1], B = d[p+2]; return R<50 ? 0 : Math.min(1,Math.max(0,(1-Math.hypot((-.169*R-.331*G+.5*B+20)/19,(.5*R-.419*G-.081*B-24)/16))/.35)); };
  function doiCanh(C, anh, f, fw, fh, hoc, luc){
    const {W,H,mau,dem} = C, n = W*H, x = C.cv.getContext('2d',{willReadFrequently:true}); x.drawImage(anh,0,0,W,H);
    const d = x.getImageData(0,0,W,H).data, a = new Float32Array(n), ro = 12;
    for(let y=0;y<H;y++){ const v = Math.min(fh-1,Math.max(0,(y+.5)*fh/H-.5)), v0 = v|0, v1 = Math.min(fh-1,v0+1), t = v-v0; for(let i=0;i<W;i++){ const u = Math.min(fw-1,Math.max(0,(i+.5)*fw/W-.5)), u0 = u|0, u1 = Math.min(fw-1,u0+1), s = u-u0; a[y*W+i] = (f[v0*fw+u0]*(1-s)+f[v0*fw+u1]*s)*(1-t)+(f[v1*fw+u0]*(1-s)+f[v1*fw+u1]*s)*t; } }
    // Chỗ có màu da mà bộ tách còn lưỡng lự (tay nhoè vì cử động) thì nghiêng về phía người; dùng được cả khi cầm máy trên tay
    for(let i=0;i<n;i++) if(a[i]>.06 && a[i]<.8){ const da = mauDa(d,i*4); if(da>0) a[i] = Math.max(a[i],Math.min(1,(a[i]-.06)/.3)*da); }
    // Camera tự chỉnh sáng: cân lại độ sáng theo phần nền trước khi so
    const S = [0,0,0], M = [0,0,0]; let biet = 0;
    for(let i=0;i<n;i++) if(dem[i]>=ro && a[i]<.1){ biet++; for(let k=0;k<3;k++){ S[k] += d[i*4+k]; M[k] += mau[i*3+k]; } }
    const dt = C.luc ? Math.min(.2,(luc-C.luc)/1000) : 0, dung = biet>n*.08, g = [0,1,2].map(k=>dung?Math.min(1.7,Math.max(.6,(M[k]+n*.05)/(S[k]+n*.05))):1), k2 = new Float32Array(n);
    if(dung) for(let y=0;y<H;y++) for(let i=0;i<W;i++){ const j = y*W+i; if(dem[j]<ro) continue; const R = d[j*4]*g[0], G = d[j*4+1]*g[1], B = d[j*4+2]*g[2]; let be = 1e9;
      for(let q=0;q<5;q++){ const u = i+(q===1?1:q===2?-1:0), v = y+(q===3?1:q===4?-1:0), o = v*W+u; if(u<0||v<0||u>=W||v>=H||dem[o]<ro) continue; const r = R-mau[o*3], e = G-mau[o*3+1], b = B-mau[o*3+2], l = (r+e+b)/3, c = Math.abs(r-l)+Math.abs(e-l)+Math.abs(b-l), z = Math.abs(l)*(l<0?.7:1)+c*1.3; if(z<be) be = z; } k2[j] = be; }
    const kh = dung ? hop(k2,W,H,1) : k2, O = new Uint8Array(24), T = new Uint16Array(24), D = new Uint16Array(24);
    if(dung){ for(let y=0;y<H;y++) for(let i=0;i<W;i++){ const j = y*W+i, o = (y*4/H|0)*6+(i*6/W|0); if(dem[j]>=ro && a[j]<.1){ T[o]++; if(kh[j]>26) D[o]++; } }
      let co = 0, doi = 0; for(let o=0;o<24;o++) if(T[o]>40){ co++; if(D[o]>T[o]*.1) doi++; } O[0] = co>3 && doi>co*.55 || lechMay(mau,dem,d,g,a,W,H,ro)>.6; }
    if(hoc) C.rung = Math.max(0,(C.rung||0)+(O[0]?dt:-dt*.15));   // cầm tay thì rung hoài: thôi không dùng cảnh đã nhớ nữa
    if(C.rung>1) return a;
    if(O[0]){ if(hoc){ C.lech = (C.lech||0)+dt; if(C.lech>.35){ dem.fill(0); C.khac.fill(0); C.lech = 0; } C.luc = luc; } return a; }
    C.lech = 0;
    // Lan từ người ra những chỗ khác cảnh nền
    const noi = new Uint8Array(n), hang2 = new Int32Array(n); let dau = 0, cuoi = 0;
    if(dung){ for(let i=0;i<n;i++) if(a[i]>.5){ noi[i] = 1; hang2[cuoi++] = i; }
      while(dau<cuoi){ const j = hang2[dau++], i = j%W; for(const o of [i?j-1:-1,i<W-1?j+1:-1,j-W,j+W]) if(o>=0 && o<n && !noi[o] && (kh[o]>20 || a[o]>.3)){ noi[o] = 1; hang2[cuoi++] = o; } }
      // Bàn tay rời khỏi thân trong khung hình (cánh tay nằm ngoài khung): nhận cả mảng khác nền đủ lớn và khác rõ
      const qua = new Uint8Array(n); for(let i=0;i<n;i++) if(kh[i]>30 && !noi[i] && !qua[i]){ dau = 0; cuoi = 1; hang2[0] = i; qua[i] = 1; let tong = 0;
        while(dau<cuoi){ const j = hang2[dau++], u = j%W; tong += kh[j]; for(const o of [u?j-1:-1,u<W-1?j+1:-1,j-W,j+W]) if(o>=0 && o<n && !noi[o] && !qua[o] && kh[o]>22){ qua[o] = 1; hang2[cuoi++] = o; } }
        if(cuoi>n*.008 && tong/cuoi>38) for(let q=0;q<cuoi;q++) noi[hang2[q]] = 1; } }
    // Phần thêm vào phải có màu da và đủ dày: tay thì đúng vậy, còn mép tường, bóng đổ, vệt sáng thì không
    const them = new Float32Array(n); if(dung){ for(let i=0;i<n;i++) if(noi[i] && a[i]<.5){ if(mauDa(d,i*4)>.1) them[i] = 1; }
      const day = hop(Float32Array.from(them,(v,i)=>v||(a[i]>.5?1:0)),W,H,3), loi = new Float32Array(n); for(let i=0;i<n;i++) loi[i] = day[i]>.72?1:0; const quanh = hop(loi,W,H,3); for(let i=0;i<n;i++) if(!(quanh[i]>.02)) them[i] = 0; }
    const ra = new Float32Array(n);
    for(let i=0;i<n;i++){ let v = a[i]; if(dung && dem[i]>=ro){ if(them[i]) v = Math.max(v,Math.min(1,(kh[i]-12)/22)); if(kh[i]<9 && a[i]<.85) v *= kh[i]/9; } ra[i] = v; }
    if(dung){ const tb = hop(ra,W,H,2); for(let i=0;i<n;i++) if(tb[i]>.6 && kh[i]>14) ra[i] = Math.max(ra[i],Math.min(1,(tb[i]-.5)/.2)); }   // lấp các vết nứt nhỏ trong bàn tay
    if(hoc){ const gan = hop(a,W,H,3);
      for(let i=0;i<n;i++){ const p = i*4, q = i*3; if(a[i]<.12 && gan[i]<.12 && !(noi[i] && kh[i]>20)){
          const l = Math.abs(d[p]*g[0]-mau[q])+Math.abs(d[p+1]*g[1]-mau[q+1])+Math.abs(d[p+2]*g[2]-mau[q+2]);
          if(!dem[i] || (dem[i]<ro && l>60)){ mau[q] = d[p]*g[0]; mau[q+1] = d[p+1]*g[1]; mau[q+2] = d[p+2]*g[2]; dem[i] = 1; } else { const e = dem[i]<ro?.25:.05; for(let k=0;k<3;k++) mau[q+k] += (d[p+k]*g[k]-mau[q+k])*e; if(dem[i]<ro) dem[i]++; } C.khac[i] = 0; }
        else if(dem[i]>=ro && a[i]<.25 && kh[i]>20 && C.truoc && Math.abs(d[p]-C.truoc[p])+Math.abs(d[p+1]-C.truoc[p+1])+Math.abs(d[p+2]-C.truoc[p+2])<24){ C.khac[i] += dt; if(C.khac[i]>3){ dem[i] = 0; C.khac[i] = 0; } } else C.khac[i] = Math.max(0,C.khac[i]-dt); }
      C.truoc = d; C.luc = luc; }
    return ra;
  }

  // Mặt nạ người. Ảnh chụp xong thì gọt mép theo ảnh thật (guided filter) cho tóc và vai gọn hơn.
  function matNa(f, w, h2, anh){
    let a = f, W = w, H = h2;
    if(anh){ const k = Math.min(1,400/Math.max(w,h2)); W = Math.round(w*k); H = Math.round(h2*k); const c = xuong(W,H), x = c.getContext('2d',{willReadFrequently:true}); x.drawImage(anh,0,0,W,H); const d = x.getImageData(0,0,W,H).data, I = new Float32Array(W*H), p = new Float32Array(W*H);
      for(let y=0;y<H;y++) for(let i=0;i<W;i++){ const j = y*W+i; I[j] = (.3*d[j*4]+.59*d[j*4+1]+.11*d[j*4+2])/255; p[j] = f[Math.min(h2-1,Math.round((y+.5)/k-.5))*w+Math.min(w-1,Math.round((i+.5)/k-.5))]; } a = locMep(I,p,W,H,Math.max(3,Math.round(W/60)),.0008); }
    const c = xuong(W,H), x = c.getContext('2d'), im = x.createImageData(W,H), [lo,hi] = anh?[.32,.72]:[.35,.75];
    for(let i=0;i<W*H;i++){ const t = Math.min(1,Math.max(0,(a[i]-lo)/(hi-lo))); im.data[i*4+3] = 255*t*t*(3-2*t); } x.putImageData(im,0,0); return c;
  }
  function xuong(w,h2){ const c = document.createElement('canvas'); c.width = w; c.height = h2; return c; }
  function hop(a, W, H, r){ const t = new Float32Array(W*H), o = new Float32Array(W*H);
    for(let y=0;y<H;y++){ let s = 0; for(let i=-r;i<=r;i++) s += a[y*W+Math.min(W-1,Math.max(0,i))]; for(let i=0;i<W;i++){ t[y*W+i] = s/(2*r+1); s += a[y*W+Math.min(W-1,i+r+1)]-a[y*W+Math.max(0,i-r)]; } }
    for(let i=0;i<W;i++){ let s = 0; for(let y=-r;y<=r;y++) s += t[Math.min(H-1,Math.max(0,y))*W+i]; for(let y=0;y<H;y++){ o[y*W+i] = s/(2*r+1); s += t[Math.min(H-1,y+r+1)*W+i]-t[Math.max(0,y-r)*W+i]; } } return o; }
  function locMep(I, p, W, H, r, e){ const n = W*H, nh = (a,b) => { const o = new Float32Array(n); for(let i=0;i<n;i++) o[i] = a[i]*b[i]; return o; }, mI = hop(I,W,H,r), mp = hop(p,W,H,r), cIp = hop(nh(I,p),W,H,r), vI = hop(nh(I,I),W,H,r), A = new Float32Array(n), B = new Float32Array(n);
    for(let i=0;i<n;i++){ A[i] = (cIp[i]-mI[i]*mp[i])/(vI[i]-mI[i]*mI[i]+e); B[i] = mp[i]-A[i]*mI[i]; } const a = hop(A,W,H,r), b = hop(B,W,H,r), o = new Float32Array(n); for(let i=0;i<n;i++) o[i] = a[i]*I[i]+b[i]; return o; }

  /* Làm đẹp nhẹ: mịn da (chỉ vùng màu da, giữ nét mắt và tóc), môi và má hồng. Cố ý không bóp mặt hay phóng to mắt, vì học sinh còn nhỏ tuổi. */
  function lamDep(nguon, kq, min, moi){
    const W = nguon.width, H = nguon.height, c = xuong(W,H), x = c.getContext('2d',{willReadFrequently:true}); x.drawImage(nguon,0,0);
    if(min>0){ const im = x.getImageData(0,0,W,H), d = im.data, n = W*H, r = Math.max(3,Math.round(W/110)), K = [0,1,2].map(()=>new Float32Array(n)), da = new Float32Array(n);
      for(let i=0;i<n;i++){ const R = d[i*4], G = d[i*4+1], B = d[i*4+2], cb = 128-.169*R-.331*G+.5*B, cr = 128+.5*R-.419*G-.081*B; K[0][i] = R/255; K[1][i] = G/255; K[2][i] = B/255; da[i] = Math.max(0,Math.min(1,1.6-Math.hypot((cb-108)/17,(cr-152)/15))); }
      const m = hop(da,W,H,r), k = min/100*.9; K.forEach((a,q)=>{ const o = locMep(a,a,W,H,r,.006); for(let i=0;i<n;i++) d[i*4+q] = 255*(a[i]+(o[i]-a[i])*k*m[i]); }); x.putImageData(im,0,0); }
    if(moi>0 && kq && kq.mat) for(const f of kq.mat){ const v = new Path2D(); for(const l of f.moi){ l.forEach((q,i)=>i?v.lineTo(q.x,q.y):v.moveTo(q.x,q.y)); v.closePath(); }
      x.save(); x.globalCompositeOperation = 'multiply'; x.fillStyle = `rgba(232,72,104,${moi/100*.62})`; x.shadowColor = `rgba(232,72,104,${moi/100*.5})`; x.shadowBlur = 5*f.co; x.fill(v,'evenodd'); x.restore();
      x.save(); x.beginPath(); f.vien.forEach(q=>x.lineTo(q.x,q.y)); x.clip(); dat(x,f.o.x,f.o.y,f.co,f.g,y=>f.m.ma.forEach(q=>hongMa(y,q,moi/100*.36))); x.restore(); }
    return c;
  }

  const kho = new Map();   // phông đã vẽ, khỏi vẽ lại mỗi khung hình
  function vePhong(chon, W, H){
    if(chon.k==='anh'){ const c = xuong(W,H), a = chon.anh, t = Math.max(W/a.width,H/a.height); c.getContext('2d').drawImage(a,(W-a.width*t)/2,(H-a.height*t)/2,a.width*t,a.height*t); return c; }
    const khoa = [chon.k,chon.k==='mau'?chon.mau:'',W,H].join(); if(kho.has(khoa)) return kho.get(khoa);
    const c = xuong(W,H), x = c.getContext('2d'); if(chon.k==='mau'){ x.fillStyle = chon.mau; x.fillRect(0,0,W,H); } else PHONG[chon.k].ve(x,W,H);
    if(kho.size>24) kho.clear(); kho.set(khoa,c); return c;
  }
  const lop = xuong(1,1);
  // Vẽ trọn một ảnh lên x: phông, người, phụ kiện. chon: {pk:[tên…], phong:{k,mau,anh}|null}
  function ghep(x, nguon, W, H, kq, chon){
    if(chon.phong && kq && kq.nen){
      x.drawImage(vePhong(chon.phong,W,H),0,0);
      if(lop.width!==W || lop.height!==H){ lop.width = W; lop.height = H; } const y = lop.getContext('2d'); y.globalCompositeOperation = 'copy'; y.drawImage(nguon,0,0,W,H); y.globalCompositeOperation = 'destination-in'; y.imageSmoothingQuality = 'high'; y.drawImage(kq.nen,0,0,W,H); y.globalCompositeOperation = 'source-over'; x.drawImage(lop,0,0);
    } else x.drawImage(nguon,0,0,W,H);
    if(kq && kq.mat) for(const f of kq.mat) for(const k of chon.pk) dat(x,f.o.x,f.o.y,f.co,f.g,y=>PHU_KIEN[k].ve(y,f.m));
  }
  // Hình nhỏ trên nút chọn
  function nutPK(cv, k){ const x = cv.getContext('2d'), v = PHU_KIEN[k]; x.clearRect(0,0,cv.width,cv.height); x.save(); x.translate(cv.width/2,cv.height*(v.loai==='dau'?.66:.47)); const c = cv.width/(v.loai==='dau'?345:270); x.scale(c,c);
    x.fillStyle = '#f8d9c0'; x.beginPath(); x.ellipse(0,20,100,125,0,0,7); x.fill(); if(v.loai!=='mat') for(const a of [-44,44]) tron(x,a,2,8,'#4a3a35'); net(x,'M-20 78Q0 94 20 78','#b8605a',6); v.ve(x,{tren:-98, lech:0, mui:{x:0,y:42}, ma:[{x:-60,y:46},{x:60,y:46}]}); x.restore(); }
  function nutPhong(cv, chon){ cv.getContext('2d').drawImage(vePhong(chon,cv.width,cv.height),0,0); }
  return {PHU_KIEN, PHONG, tim, taoCanh, chepCanh, hocCanh, lamDep, ghep, nutPK, nutPhong};
};
