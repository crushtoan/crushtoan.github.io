/* Phần thêm của Photobook: phụ kiện bám theo mặt và phông nền sau lưng.
   Chỉ tải khi học sinh mở Photobook; phần nhận diện (vendor/mediapipe) chỉ tải khi em chọn món đầu tiên.
   Nhận diện chạy ngay trên máy của em, không có ảnh nào được gửi đi.
   h: các hàm vẽ có sẵn trong index.html.

   Vẽ phụ kiện: gốc (0,0) ở giữa hai mắt, bề ngang mặt = 200, trục y hướng xuống.
   m.tren: mép trên trán (âm), m.mui: chóp mũi, m.ma: hai gò má. Mỗi loại (dau, mat, ma) đeo được một món.
   mua:'noel' hoặc 'tet' thì chỉ hiện đúng mùa, xem PB_MUA trong index.html. */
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
    santa:{t:'Mũ Noel', loai:'dau', mua:'noel', ve:(x,m) => dat(x,0,m.tren-6,1,-.06,y=>{ to(y,'M-104 -4C-96 -120 -30 -176 40 -172C112 -168 158 -112 166 -38C140 -78 116 -86 98 -74C102 -48 104 -24 104 -4Z','#d8303f','#8a1722',5); net(y,'M-70 -52C-58 -104 -26 -136 14 -146','#f58d90',9); net(y,'M98 -74C92 -96 78 -112 60 -120','#a51b2a',5);
      tron(y,166,-22,27,'#c9d6e6'); tron(y,165,-24,24,'#fff'); y.fillStyle='#c9d6e6'; y.beginPath(); y.roundRect(-126,-26,252,50,25); y.fill(); y.fillStyle='#fff'; y.beginPath(); y.roundRect(-124,-27,248,45,22); y.fill(); for(let i=-104;i<=104;i+=26) tron(y,i,-24+(i%52?0:3),14,'#fff'); },1)},
    tuanloc:{t:'Tuần lộc', loai:'dau', mua:'noel', ve:(x,m) => { goiCong(x,m,9,'#7a4a28','#4e2d16'); doi(x,y=>{ const d = 'M46 0C54 -34 58 -62 50 -112M52 -40C76 -48 88 -62 92 -90M54 -72C38 -82 32 -94 32 -112'; dat(y,0,dinh(m)+4,1,0,z=>{ net(z,d,'#5d3519',23); net(z,d,'#a66d3d',16); net(z,'M50 -30C55 -54 56 -78 49 -106','#c99463',4); },1); dat(y,96,m.tren-2,1,.5,z=>{ to(z,'M-22 14C-30 -26 -4 -50 40 -46C38 -8 14 18 -22 14Z','#a66d3d','#5d3519',5); to(z,'M-8 4C-10 -18 6 -32 26 -32C24 -12 10 4 -8 4Z','#f1b9a4'); }); });
      dat(x,0,dinh(m)+2,.62,0,oRo,1); dat(x,m.mui.x,m.mui.y,1,0,y=>{ const g = y.createRadialGradient(-8,-9,2,0,0,27); g.addColorStop(0,'#ffc4bd'); g.addColorStop(.35,'#e9313d'); g.addColorStop(1,'#b0121f'); tron(y,0,0,25,g); tron(y,-9,-10,5.5,'rgba(255,255,255,.9)'); },1); }},
    nodo:{t:'Nơ đỏ', loai:'dau', mua:'noel', ve:(x,m) => { dat(x,0,m.tren-66,1.1,0,y=>no(y),1); dat(x,-6,m.tren-24,.5,.12,y=>{ to(y,'M-24 20C-24 -28 24 -28 24 20L32 30H-32Z','#f3c14b','#9a6512',5); tron(y,0,34,8,'#9a6512'); net(y,'M-10 6C-10 -8 -4 -14 2 -14','#fff3c4',5); },1); }},
    caithong:{t:'Cây thông', loai:'dau', mua:'noel', ve:(x,m) => { goiCong(x,m,10,'#2f8a5b','#174a30'); doi(x,(y,d)=>{ const b = dinh(m)+10; net(y,`M52 ${b}q10 -8 0 -16q-10 -8 2 -16q12 -8 2 -18`,'#d9b04c',5); dat(y,58,b-98,.92,d*0+.14,z=>{ thongTuyet(z); z.shadowColor = 'transparent'; for(const [a,c,f] of [[-26,62,'#e24a4f'],[8,52,'#ffd766'],[30,68,'#7fc4e8'],[-10,24,'#ffd766'],[16,14,'#e24a4f']]) tron(z,a,c,6.5,f); dat(z,0,-84,1,0,q=>sao5(q,17,'#ffd766','#c98a24',2.5)); },1); }); }},
    bittai:{t:'Bịt tai bông', loai:'dau', mua:'noel', ve:(x,m) => { const y0 = 22, d = `M-116 ${y0}C-124 ${m.tren-112} 124 ${m.tren-112} 116 ${y0}`; net(x,d,'#a82a45',20); net(x,d,'#f28aa3',13); doi(x,y=>dat(y,120,y0,1,0,z=>{ for(let i=0;i<14;i++){ const t = i*Math.PI/7; tron(z,34*Math.cos(t),40*Math.sin(t),14,'#f3d3da'); } for(let i=0;i<14;i++){ const t = i*Math.PI/7+.2; tron(z,31*Math.cos(t)-2,37*Math.sin(t)-2,13,'#fff7f8'); } z.shadowColor = 'transparent'; const g = z.createRadialGradient(-8,-10,4,0,0,38); g.addColorStop(0,'#fff'); g.addColorStop(1,'#fbe6ea'); z.fillStyle = g; z.beginPath(); z.ellipse(0,0,32,38,0,0,7); z.fill(); },1)); }},
    mulen:{t:'Mũ len', loai:'dau', mua:'noel', ve:(x,m) => dat(x,0,m.tren+4,1,0,y=>{ const b = 'M-116 -10C-128 -156 128 -156 116 -10Z'; to(y,b,'#3f6fb5','#22406e',5); y.save(); y.clip(new Path2D(b)); y.fillStyle='#fff'; y.fillRect(-130,-72,260,9); y.fillRect(-130,-30,260,7); for(let i=-112;i<=112;i+=28) dat(y,i,-51,.2,0,z=>bongTuyet(z,'#fff',11)); y.fillStyle='#d8303f'; y.fillRect(-130,-92,260,12); y.restore(); y.fillStyle='#d8303f'; y.strokeStyle='#8a1722'; y.lineWidth=5; y.beginPath(); y.roundRect(-126,-20,252,44,20); y.fill(); y.stroke(); for(let i=-104;i<=104;i+=16) net(y,`M${i} -12V16`,'#f0757f',4);
      for(let i=0;i<12;i++) tron(y,24*Math.cos(i*.524),-128+24*Math.sin(i*.524),12,'#d7e2f0'); for(let i=0;i<12;i++) tron(y,21*Math.cos(i*.524+.2)-2,-130+21*Math.sin(i*.524+.2),12,'#fff'); tron(y,0,-130,20,'#fff'); },1)},
    daulan:{t:'Đầu lân', loai:'dau', mua:'tet', cao:1, ve:(x,m) => dat(x,0,m.tren-52,.98,0,y=>h.lan(y),1)},
    kepxi:{t:'Kẹp lì xì', loai:'dau', mua:'tet', ve:(x,m) => { dat(x,84,m.tren+14,.62,.34,y=>h.liXi(y),1); dat(x,46,m.tren-22,.66,.2,y=>h.hoaMai(y),1); dat(x,-88,m.tren+12,.62,-.3,y=>no(y),1); }},
    khandong:{t:'Khăn đóng', loai:'dau', mua:'tet', ve:(x,m) => dat(x,0,m.tren+10,1,0,y=>{ to(y,'M-112 6C-124 -84 -60 -104 0 -104S124 -84 112 6Q0 -40 -112 6Z','#d92f3c','#7c1220',5); y.save(); y.clip(new Path2D('M-112 6C-124 -84 -60 -104 0 -104S124 -84 112 6Q0 -40 -112 6Z')); for(const b of [0,1,2,3]){ net(y,`M-126 ${-14-b*22}Q0 ${-62-b*20} 126 ${-14-b*22}`,'#a5152a',5); net(y,`M-126 ${-19-b*22}Q0 ${-67-b*20} 126 ${-19-b*22}`,'#f2685f',3); } y.restore(); net(y,'M-108 2Q0 -44 108 2','#f6c544',7); dat(y,0,-54,.72,0,z=>h.hoaMai(z),1); },1)},
    nonla:{t:'Nón lá', loai:'dau', cao:1, mua:'tet', ve:(x,m) => dat(x,0,m.tren+16,1,-.03,y=>{ to(y,'M-176 6Q-90 -78 0 -156Q90 -78 176 6Q0 52 -176 6Z','#f5e3b3','#a87a34',5); y.save(); y.clip(new Path2D('M-176 6Q-90 -78 0 -156Q90 -78 176 6Q0 52 -176 6Z')); for(let i=-7;i<=7;i++) net(y,`M0 -156L${i*27} 50`,'rgba(168,122,52,.38)',2.5); for(const b of [-112,-82,-52,-22]) net(y,`M-190 ${b+22}Q0 ${b+62} 190 ${b+22}`,'rgba(168,122,52,.5)',3); y.restore(); net(y,'M-60 -88Q-104 -48 -140 -12','rgba(255,255,255,.7)',6); dat(y,70,-20,.62,.3,z=>h.hoaMai(z),1); dat(y,104,-4,.4,1,z=>h.hoaMai(z),1); },1)},
    caimai:{t:'Hoa mai', loai:'dau', mua:'tet', ve:(x,m) => { for(const [a,b,g] of [[-112,m.tren+40,2.2],[-24,m.tren-34,-1.1],[-96,m.tren-18,-2.4]]) dat(x,a,b,.42,g,y=>to(y,'M0 0C20 -30 70 -34 110 0C70 34 20 30 0 0Z','#8cc152','#4d7f2c',8)); dat(x,-98,m.tren+30,.86,.2,y=>h.hoaMai(y),1); dat(x,-62,m.tren-10,1.08,.7,y=>h.hoaMai(y),1); dat(x,-16,m.tren-30,.74,.1,y=>h.hoaMai(y),1); }},
    caidao:{t:'Vòng hoa đào', loai:'dau', mua:'tet', ve:(x,m) => { net(x,`M-114 ${m.tren+44}C-100 ${m.tren-62} 100 ${m.tren-62} 114 ${m.tren+44}`,'#7a4a2c',8); [[-112,44,.66],[-88,8,.84],[-50,-20,.94],[0,-32,1.08],[50,-20,.94],[88,8,.84],[112,44,.66]].forEach(([a,b,c],i)=>dat(x,a,m.tren+b,c,i,y=>h.hoaMai(y,i%2?['#fff4f7','#ffc0d2','#d98aa4','#d92f55']:['#ffc0d2','#f27fa3','#b6436a','#d92f55']),1)); }},
    sungde:{t:'Sừng dê', loai:'dau', cao:1, mua:'tet', nam:2027, ve:(x,m) => { doi(x,y=>{ dat(y,56,dinh(m)+18,1.05,0,z=>{ to(z,'M-24 4C-30 -58 0 -116 52 -108C92 -98 94 -46 62 -40C44 -38 40 -56 52 -62C44 -78 20 -64 20 4Z','#dba860','#84552a',5); net(z,'M-22 -24L16 -20M-12 -56L22 -44M14 -88L34 -68M50 -106L50 -80','#84552a',4); },1); dat(y,104,m.tren+14,1,.2,z=>{ to(z,'M-16 -14C14 -38 58 -26 66 4C40 20 6 18 -16 8Z','#fffaf2','#b99a86',5); to(z,'M0 -8C18 -20 42 -14 48 2C32 10 12 8 0 2Z','#f9b9c4'); },1); }); goiCong(x,m,12,'#fffaf2','#b99a86'); for(const [a,b,r] of [[-30,-2,20],[0,-8,24],[30,-2,20]]) tron(x,a,dinh(m)+b,r+3,'#b99a86'); for(const [a,b,r] of [[-30,-2,20],[0,-8,24],[30,-2,20]]) tron(x,a,dinh(m)+b,r,'#fffaf2'); }},
    mutiec:{t:'Mũ tiệc', loai:'dau', cao:1, mua:'tet', ve:(x,m) => dat(x,14,m.tren-4,1,.1,y=>{ const d = 'M-74 0L0 -168L74 0Q0 26 -74 0Z'; to(y,d,'#4a3bb8','#241a6b',5); y.save(); y.clip(new Path2D(d)); for(const [b,c] of [[0,'#ff7a9c'],[-52,'#ffd45e'],[-104,'#7fe0ff']]) net(y,`M-90 ${b-14}Q0 ${b+14} 90 ${b-14}`,c,14); y.restore(); for(let i=0;i<12;i++){ y.save(); y.translate(0,-168); y.rotate(i*Math.PI/6); net(y,'M0 -6V-30',i%2?'#ffd45e':'#ff7a9c',7); y.restore(); } for(let i=-66;i<=66;i+=22) tron(y,i,12-Math.abs(i)*.14,12,'#ffd45e'); },1)},
    nguyetque:{t:'Vòng nguyệt quế', loai:'dau', ve:(x,m) => { doi(x,y=>{ net(y,`M116 ${m.tren+52}C112 ${m.tren-34} 62 ${m.tren-64} 14 ${m.tren-58}`,'#b9821d',7); for(const [a,b,g] of [[118,42,-1.9],[112,14,-2.1],[98,-14,-2.3],[76,-36,-2.6],[48,-50,-2.8]]) for(const q of [-.5,.55]) dat(y,a,m.tren+b,.46,g+q,z=>to(z,'M0 0C20 -28 66 -30 104 0C66 30 20 28 0 0Z',q<0?'#ffd766':'#f3b93f','#9a6512',9)); }); dat(x,0,m.tren-58,1,0,y=>sao5(y,24,'#ffe58a','#b9821d',5),1); }},
    no:{t:'Nơ hồng', loai:'dau', ve:(x,m) => dat(x,74,m.tren-22,.98,.3,y=>no(y,['#f79ab4','#e2708f','#ffd9e4','#a63d5d']),1)},
    kep:{t:'Kẹp tóc', loai:'dau', ve:(x,m) => { dat(x,-92,m.tren+36,1,-1.02,y=>{ nhan(y,-46,-9,92,18,9,'#ffd766','#b9821d',4); for(let i=-32;i<=32;i+=16) tron(y,i,0,4.5,'#fffbe9'); },1); dat(x,-72,m.tren+8,1,-.95,y=>{ nhan(y,-44,-9,88,18,9,'#9fd4f2','#4c86ad',4); for(let i=-30;i<=30;i+=15) tron(y,i,0,4.5,'#fff'); },1); dat(x,-46,m.tren-18,1.12,.2,y=>hoa(y,'#fff'),1); dat(x,90,m.tren+16,.78,.4,y=>{ to(y,TIM,'#f2607f','#a63d5d',6); net(y,'M-22 -20Q-28 -14 -26 -4','#ffd0da',5); },1); }},
    vonghoa:{t:'Vòng hoa', loai:'dau', ve:(x,m) => { net(x,`M-114 ${m.tren+44}C-100 ${m.tren-62} 100 ${m.tren-62} 114 ${m.tren+44}`,'#4c8f5c',9); const P = [[-114,44,.86,'#fff'],[-90,8,1.02,'#f7a8c4'],[-56,-18,1.1,'#fff'],[-19,-32,1.22,'#f2809f'],[22,-32,1.14,'#ffe1a8'],[58,-18,1.12,'#f7a8c4'],[91,8,1,'#fff'],[114,44,.84,'#f2809f']]; for(const [a,b] of P) for(const g of [-.9,.9]) dat(x,a,m.tren+b,.34,(a<0?Math.PI:0)+g,y=>to(y,'M0 0C20 -30 70 -34 110 0C70 34 20 30 0 0Z','#69ad72','#3c7a4a',8)); P.forEach(([a,b,c,mau],i)=>dat(x,a,m.tren+b,c,i,y=>hoa(y,mau),1)); }},
    tho:{t:'Tai thỏ', loai:'dau', ve:(x,m) => { doi(x,(y,d)=>dat(y,46,dinh(m)+12,1,d>0?.2:.1,z=>{ to(z,'M-26 8C-48 -70 -36 -168 2 -176C40 -168 46 -70 26 8Z','#fffafb','#d9a7b4',5); to(z,'M-12 -6C-26 -70 -20 -136 2 -144C24 -136 26 -70 13 -6Z','#f9b9c8'); },1)); goiCong(x,m,13,'#fffafb','#d9a7b4'); dat(x,-46,dinh(m)+14,.46,-.1,y=>no(y,['#f79ab4','#e2708f','#ffd9e4','#a63d5d'])); }},
    meo:{t:'Tai mèo', loai:'dau', ve:(x,m) => { doi(x,y=>dat(y,68,dinh(m)+22,1,.3,z=>{ to(z,'M-46 14C-42 -34 -22 -80 4 -92C30 -76 46 -30 46 14Z','#3a3440','#1e1a22',5); to(z,'M-24 6C-22 -26 -10 -54 4 -62C18 -52 26 -24 26 6Z','#f4a3b6'); },1)); goiCong(x,m,11,'#3a3440','#1e1a22'); }},
    gau:{t:'Tai gấu', loai:'dau', ve:(x,m) => { doi(x,y=>dat(y,76,dinh(m)+2,1,0,z=>{ tron(z,0,0,43,'#6f4526'); tron(z,0,0,38,'#b98052'); z.shadowColor='transparent'; tron(z,0,5,23,'#f3cfae'); },1)); goiCong(x,m,12,'#b98052','#6f4526'); }},
    vuong:{t:'Vương miện', loai:'dau', ve:(x,m) => dat(x,0,m.tren-14,1,0,y=>{ const g = y.createLinearGradient(0,-110,0,10); g.addColorStop(0,'#fff0a8'); g.addColorStop(.5,'#f6c544'); g.addColorStop(1,'#d9942a'); to(y,'M-88 4L-104 -74L-54 -38L0 -108L54 -38L104 -74L88 4Q0 24 -88 4Z',g,'#9a6512',6); net(y,'M-84 -12Q0 8 84 -12','#fff3c4',5); for(const [a,b,r,c] of [[-104,-78,11,'#f2607f'],[0,-114,14,'#f2607f'],[104,-78,11,'#f2607f']]){ tron(y,a,b,r+2.5,'#9a6512'); tron(y,a,b,r,c); tron(y,a-3,b-4,3.2,'#fff'); } for(const [a,b,c] of [[-46,-18,'#5bb8e8'],[0,-28,'#ef5a78'],[46,-18,'#5bb8e8']]){ to(y,`M${a} ${b-17}L${a+13} ${b}L${a} ${b+17}L${a-13} ${b}Z`,c,'#9a6512',4); } },1)},
    cunhan:{t:'Mũ cử nhân', loai:'dau', ve:(x,m) => dat(x,0,m.tren-8,1,-.04,y=>{ to(y,'M-96 4C-98 -34 -92 -56 -88 -62H88C92 -56 98 -34 96 4Q0 -26 -96 4Z','#23345f','#121c38',5); to(y,'M0 -122L156 -70L0 -20L-156 -70Z','#2f467e','#121c38',6); net(y,'M-128 -70L0 -110L60 -92','#6d86c4',4); tron(y,0,-72,8,'#f6c544'); net(y,'M0 -72Q70 -70 118 -54V8','#f6c544',6); to(y,'M108 8H128L134 52H102Z','#f6c544','#b9821d',4); net(y,'M112 20V46M118 20V48M124 20V46','#b9821d',2.5); },1)},
    kinhkeo:{t:'Kính kẹo gậy', loai:'mat', mua:'noel', ve:x => { kinh(x,50,'#d8303f'); doi(x,y=>{ y.fillStyle='rgba(255,255,255,.14)'; y.beginPath(); y.arc(50,4,40,0,7); y.fill(); y.strokeStyle='#8a1722'; y.lineWidth=19; y.stroke(); y.strokeStyle='#fff'; y.lineWidth=14; y.stroke(); y.strokeStyle='#d8303f'; y.setLineDash([15.7,15.7]); y.stroke(); y.setLineDash([]); }); dat(x,88,-34,.46,.3,oRo,1); }},
    kinhnam:{t:'Kính năm mới', loai:'mat', mua:'tet', ve:x => { kinh(x,54,'#c98a24'); doi(x,y=>{ y.fillStyle = 'rgba(255,214,110,.24)'; y.strokeStyle = '#9a6512'; y.lineWidth = 15; y.beginPath(); y.arc(52,6,41,0,7); y.fill(); y.stroke(); y.strokeStyle = '#ffd45e'; y.lineWidth = 9; y.stroke(); }); dat(x,0,-50,1,0,y=>h.bong(y,String(h.nam()),76,undefined,.07),1); }},
    kinhtim:{t:'Kính trái tim', loai:'mat', ve:x => { kinh(x,52,'#e0466b'); doi(x,y=>dat(y,51,4,1.26,0,z=>{ to(z,TIM,'rgba(255,120,160,.42)','#e0466b',8); net(z,'M-24 -18Q-28 -10 -24 0','rgba(255,255,255,.85)',5); })); }},
    kinhram:{t:'Kính râm', loai:'mat', ve:x => { kinh(x,54); doi(x,(y,d)=>{ const g = y.createLinearGradient(0,-34,0,44); g.addColorStop(0,'#15161c'); g.addColorStop(1,'#4d4f63'); to(y,'M10 -26C34 -36 78 -38 102 -28C104 8 92 42 56 42C22 42 10 12 10 -26Z',g,'#15161c',7); net(y,d>0?'M28 -14L46 -18M26 4L34 2':'M88 -20L70 -20M90 -4L82 -4','rgba(255,255,255,.7)',6); }); }},
    kinhtron:{t:'Kính tròn', loai:'mat', ve:x => { kinh(x,50,'#6b4a30'); doi(x,y=>{ y.fillStyle='rgba(255,255,255,.12)'; y.strokeStyle='#6b4a30'; y.lineWidth=8; y.beginPath(); y.arc(50,4,40,0,7); y.fill(); y.stroke(); net(y,'M30 -14Q36 -22 46 -24','rgba(255,255,255,.75)',5); }); }},
    kinhsao:{t:'Kính ngôi sao', loai:'mat', ve:x => { kinh(x,58,'#e39a1c'); doi(x,y=>dat(y,53,4,1,0,z=>{ sao5(z,52,'rgba(255,190,50,.4)','#e39a1c',15); sao5(z,52,'rgba(0,0,0,0)','#ffd45e',8); net(z,'M-14 -12L-4 -20','rgba(255,255,255,.9)',6); })); }},
    tuyetma:{t:'Bông tuyết', loai:'ma', mua:'noel', ve:(x,m) => m.ma.forEach((p,i)=>{ hongMa(x,p,.5); const d = i?1:-1; for(const [a,b,c] of [[0,0,.3],[d*26,-16,.2],[-d*20,-20,.17]]) dat(x,p.x+a,p.y+b,c,a,y=>{ bongTuyet(y,'#6fb1e0',13); bongTuyet(y,'#fff',7); }); })},
    maihoa:{t:'Hoa dán má', loai:'ma', mua:'tet', ve:(x,m) => m.ma.forEach((p,i)=>{ const d = i?1:-1; hongMa(x,p,.4); dat(x,p.x+d*6,p.y-6,.34,.2,y=>h.hoaMai(y)); dat(x,p.x+d*30,p.y-22,.22,.9,y=>h.hoaMai(y,['#ffc0d2','#f27fa3','#b6436a','#d92f55'])); })},
    diemma:{t:'Điểm 10', loai:'ma', ve:(x,m) => m.ma.forEach((p,i)=>{ hongMa(x,p,.35); dat(x,p.x+(i?8:-8),p.y-2,1,i?.16:-.16,y=>{ y.fillStyle = '#fff'; y.strokeStyle = '#d4313a'; y.lineWidth = 3; y.beginPath(); y.ellipse(0,0,25,18,0,0,7); y.fill(); y.stroke(); y.fillStyle = '#d4313a'; y.font = '800 24px "Be Vietnam Pro",sans-serif'; y.textAlign = 'center'; y.fillText('10',0,8.5); }); })},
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
    loSuoi:{t:'Lò sưởi', mua:'noel', ve:(x,W,H) => { const u = H/600; x.fillStyle = '#6d2230'; x.fillRect(0,0,W,H); x.fillStyle = 'rgba(255,225,190,.07)'; for(let i=0;i<W;i+=44*u) x.fillRect(i,0,20*u,H); x.fillStyle = '#4a2a1c'; x.fillRect(0,H*.9,W,H*.1);
      const c = W/2, g = x.createRadialGradient(c,H*.75,20,c,H*.75,H*.8); g.addColorStop(0,'rgba(255,180,90,.55)'); g.addColorStop(1,'rgba(255,180,90,0)'); x.fillStyle = '#b9553f'; x.fillRect(c-230*u,H*.4,460*u,H*.52); x.strokeStyle = '#efc7ab'; x.lineWidth = 3*u; for(let r=0;r<9;r++){ const y = H*.4+r*36*u; x.beginPath(); x.moveTo(c-230*u,y); x.lineTo(c+230*u,y); for(let i=-3;i<=3;i++){ const q = c+(i*76+(r%2?38:0))*u; if(Math.abs(q-c)<228*u){ x.moveTo(q,y); x.lineTo(q,y+36*u); } } x.stroke(); }
      nhan(x,c-128*u,H*.56,256*u,H*.36,[90*u,90*u,0,0],'#22100d','#7c3428',10*u); x.save(); x.translate(c,H*.92); x.scale(u*1.5,u*1.5); to(x,'M-58 0C-66 -46 -34 -58 -36 -98C-10 -84 -8 -66 2 -112C30 -88 26 -62 40 -78C62 -44 58 -20 54 0Z','#f2762c'); to(x,'M-34 0C-38 -30 -14 -40 -12 -66C10 -48 14 -44 24 -50C38 -28 34 -12 32 0Z','#ffd45e'); x.restore(); x.fillStyle = g; x.fillRect(0,0,W,H);
      nhan(x,c-262*u,H*.355,524*u,30*u,8*u,'#8a5530','#4a2a1c',4*u); [-190,-95,95,190].forEach((a,i)=>dat(x,c+a*u,H*.42,u*.9,.06,y=>{ to(y,'M-20 0H20V48C22 62 44 62 46 78C46 94 20 94 6 86C-14 78 -20 66 -20 48Z',i%2?'#2f8a5b':'#d8303f','rgba(0,0,0,.35)',4); nhan(y,-25,-10,50,22,9,'#fff'); }));
      for(const a of [-215,215]) dat(x,c+a*u,H*.33,u*.8,0,y=>{ nhan(y,-13,-34,26,56,4,'#fff3dc'); to(y,'M0 -72C14 -52 12 -40 0 -38C-12 -40 -14 -52 0 -72Z','#ffc24a'); }); dat(x,c,H*.17,u*1.25,0,y=>{ for(let i=0;i<22;i++) dat(y,62*Math.cos(i*.2856),62*Math.sin(i*.2856),.42,i*.2856+.8,z=>to(z,'M-40 0C-20 -30 30 -30 50 0C30 30 -20 30 -40 0Z',i%2?'#2c7a4f':'#3a8b5c')); for(let i=0;i<7;i++) tron(y,62*Math.cos(i*.9),62*Math.sin(i*.9),7,'#e24a4f'); dat(y,0,60,.6,0,no); });
      denDay(x,W,8*u,70*u,u); }},
    rungTuyet:{t:'Rừng tuyết', mua:'noel', ve:(x,W,H) => { const u = H/600; x.fillStyle = doc(x,H,[[0,'#7fb4e0'],[.6,'#d7ebfa'],[1,'#fff']]); x.fillRect(0,0,W,H); tron(x,W*.78,H*.17,46*u,'rgba(255,250,225,.95)');
      for(const [n,y,c,f] of [[11,.5,1.1,.45],[8,.62,1.7,.75],[5,.72,2.5,1]]) for(let i=0;i<n;i++){ x.globalAlpha = f; dat(x,(i+.5)*W/n+(ran(i+n)-.5)*50*u,H*y+(ran2(i+n)-.5)*30*u,c*u,0,thongTuyet); } x.globalAlpha = 1;
      x.fillStyle = '#fff'; x.beginPath(); x.moveTo(0,H*.86); x.bezierCurveTo(W*.3,H*.78,W*.6,H*.92,W,H*.82); x.lineTo(W,H); x.lineTo(0,H); x.fill(); for(let i=0;i<80;i++) tron(x,ran(i)*W,ran2(i)*H,(2+i%4*1.6)*u,'rgba(255,255,255,.95)'); }},
    denVang:{t:'Đèn lấp lánh', mua:'noel', ve:(x,W,H) => { const u = H/600; x.fillStyle = doc(x,H,[[0,'#0f2f25'],[1,'#1f5a41']]); x.fillRect(0,0,W,H); x.globalCompositeOperation = 'lighter'; for(let i=0;i<64;i++){ const a = ran(i)*W, b = ran2(i)*H, r = (16+i%5*11)*u, g = x.createRadialGradient(a,b,r*.2,a,b,r), m = ['255,196,92','255,226,160','255,120,90'][i%3]; g.addColorStop(0,`rgba(${m},.4)`); g.addColorStop(.85,`rgba(${m},.24)`); g.addColorStop(1,`rgba(${m},0)`); tron(x,a,b,r,g); } x.globalCompositeOperation = 'source-over'; denDay(x,W,14*u,80*u,u*1.1); }},
    doNoel:{t:'Đỏ Noel', mua:'noel', ve:(x,W,H) => { const u = H/600; x.fillStyle = doc(x,H,[[0,'#c52a39'],[1,'#941624']]); x.fillRect(0,0,W,H); const n = Math.ceil(W/(150*u)); for(let r=0;r<5;r++) for(let i=0;i<=n;i++){ const a = (i+(r%2?.5:0))*150*u, b = (r+.35)*130*u; dat(x,a,b,(r+i)%2?.62*u:.5*u,r,(r+i)%2?y=>bongTuyet(y,'rgba(255,255,255,.88)'):y=>sao4(y,'#f3cf7a')); } }},
    remDo:{t:'Rèm đỏ', mua:'tet', ve:rem('#ef4650','#cc2433','#8f1420')},
    queNha:{t:'Làng quê', mua:'tet', ve:(x,W,H) => { const u = H/600; x.fillStyle = doc(x,H,[[0,'#9fd6f2'],[.6,'#eaf5ea'],[1,'#ffe3b0']]); x.fillRect(0,0,W,H); tron(x,W*.5,H*.3,110*u,'rgba(255,246,200,.8)'); [[.2,.16,.8],[.82,.22,.9]].forEach(([a,b,c])=>may(x,a*W,b*H,c*u)); dat(x,W*.68,H*.1,.7*u,0,y=>h.en(y)); dat(x,W*.56,H*.17,.5*u,.1,y=>h.en(y)); x.save(); x.translate(0,H); h.canhQue(x,W,1.15*u); x.restore(); dat(x,W*.15,H*.76,1.25*u,0,y=>h.nhaLa(y)); dat(x,W*.84,H*.7,1.02*u,0,y=>h.neu(y)); }},
    phaoHoa:{t:'Pháo hoa', mua:'tet', ve:(x,W,H) => { const u = H/600; x.fillStyle = doc(x,H,[[0,'#120c38'],[.6,'#4b2280'],[1,'#d3578c']]); x.fillRect(0,0,W,H); for(let i=0;i<60;i++) tron(x,ran(i)*W,ran2(i)*H*.7,(1+i%3)*u,'rgba(255,255,255,.7)'); [[.14,.2,1.25,['#ffd45e','#ff7a9c']],[.5,.13,.85,['#7fe0ff','#fff3a8']],[.86,.22,1.35,['#ff9ad0','#ffd45e']],[.04,.56,.7,['#9dffcf','#7fe0ff']],[.95,.6,.75,['#fff3a8','#ff7a9c']],[.32,.38,.5,['#ff9ad0','#fff']],[.68,.4,.55,['#ffd45e','#9dffcf']]].forEach(([a,b,c,m])=>dat(x,a*W,b*H,c*u,a*3,y=>h.phao(y,m,18)));
      x.fillStyle = '#1b1145'; for(let a=0,i=0;a<W;i++){ const w = (40+i*37%46)*u, t = (70+i*61%7*22)*u; x.fillRect(a,H-t,w+1,t); a += w; } for(let i=0;i<90;i++) nhan(x,ran(i)*W,H-(8+ran2(i)*62)*u,6*u,8*u,1,'#ffd766'); }},
    vuonMai:{t:'Vườn mai', mua:'tet', ve:(x,W,H) => { const u = H/600; x.fillStyle = doc(x,H,[[0,'#fff1c9'],[.6,'#ffe3b0'],[1,'#f9c98d']]); x.fillRect(0,0,W,H); tron(x,W*.5,H*.36,190*u,'rgba(255,255,255,.4)'); [[-.02,.1,1.35,.16,1],[1.02,.08,1.35,-.16,-1],[-.02,.46,1.05,.02,1],[1.02,.44,1.05,-.02,-1],[-.02,.8,.95,-.1,1],[1.02,.8,.95,.1,-1]].forEach(([a,b,c,g,d])=>dat(x,a*W,b*H,d*c*u,g,y=>h.canh(y))); for(let i=1;i<26;i++) dat(x,ran(i)*W,ran2(i)*H,.16*u,i,y=>to(y,'M0 -2C-30 -14 -28 -46 -7 -47Q0 -40 7 -47C28 -46 30 -14 0 -2Z','#f3b41c')); }},
    hoaDao:{t:'Hoa đào', mua:'tet', ve:(x,W,H) => { const u = H/600, M = ['#ffc0d2','#f27fa3','#b6436a','#d92f55']; x.fillStyle = doc(x,H,[[0,'#bfe3f7'],[.55,'#ffeaf0'],[1,'#ffc9d8']]); x.fillRect(0,0,W,H); [[.2,.3,.8],[.8,.4,.9],[.5,.2,.7]].forEach(([a,b,c])=>may(x,a*W,b*H,c*u)); [[-.02,.1,1.4,.2,1],[1.02,.1,1.4,-.2,-1],[-.02,.56,1.05,-.06,1],[1.02,.6,1.05,.06,-1]].forEach(([a,b,c,g,d])=>dat(x,a*W,b*H,d*c*u,g,y=>h.canh(y,M))); for(let i=1;i<34;i++) dat(x,ran(i)*W,ran2(i)*H,.2*u,i,y=>to(y,'M0 -2C-30 -14 -28 -46 -7 -47Q0 -40 7 -47C28 -46 30 -14 0 -2Z','#f79ab8')); }},
    denLong:{t:'Phố đèn lồng', mua:'tet', ve:(x,W,H) => { const u = H/600, L = [['#e5343f','#8f1420','#ff9a8d'],['#ffb92e','#a8620f','#ffe9a8'],['#f27fa3','#a03a60','#ffd0de'],['#3fa3a0','#1c5a58','#a8e6e0'],['#8a5fd0','#46288a','#d6c0ff']]; x.fillStyle = doc(x,H,[[0,'#2a1a4a'],[.6,'#6d2f55'],[1,'#c9683f']]); x.fillRect(0,0,W,H);
      for(let a=0,i=0;a<W;i++){ const w = (120+i*47%50)*u, t = H*(.5+i%3*.06), q = ['#e9b04c','#d99a3c','#f0c060'][i%3]; x.fillStyle = q; x.fillRect(a,H-t,w,t); x.fillStyle = '#7a3a2a'; x.beginPath(); x.moveTo(a-6*u,H-t); x.lineTo(a+16*u,H-t-34*u); x.lineTo(a+w-16*u,H-t-34*u); x.lineTo(a+w+6*u,H-t); x.fill(); for(const c of [.27,.73]) nhan(x,a+w*c-15*u,H-t+36*u,30*u,58*u,[15*u,15*u,0,0],'#ffe9a0','#6b4a2a',4*u); nhan(x,a+w*.5-26*u,H-t+140*u,52*u,H,4*u,'#5a3a2a','#3d2418',4*u); a += w; }
      x.fillStyle = doc(x,H,[[0,'rgba(30,10,40,.1)'],[1,'rgba(60,20,30,.45)']]); x.fillRect(0,0,W,H); for(const [r,y,c] of [[0,.02,.62],[1,.14,.86]]){ const n = Math.max(3,Math.round(W/((150+r*50)*u))); net(x,`M0 ${y*H}Q${W/2} ${(y+.12)*H} ${W} ${y*H}`,'#2a1020',3*u); for(let i=0;i<n;i++){ const t = (i+.5)/n, a = t*W, b = (y+.24*t*(1-t))*H+118*c*u; const g = x.createRadialGradient(a,b,4,a,b,110*c*u); g.addColorStop(0,'rgba(255,210,120,.5)'); g.addColorStop(1,'rgba(255,210,120,0)'); tron(x,a,b,110*c*u,g); dat(x,a,b,c*u,0,z=>h.long(z,L[(i+r*2)%5],'')); } } }},
    toaSang:{t:'Toả sáng', ve:(x,W,H) => { const u = H/600; x.fillStyle = '#ffd45e'; x.fillRect(0,0,W,H); x.fillStyle = '#ffc02e'; for(let i=0;i<18;i++){ x.beginPath(); x.moveTo(W/2,H*.6); x.arc(W/2,H*.6,W+H,i*Math.PI/9,(i+.5)*Math.PI/9); x.fill(); } for(let i=1;i<30;i++){ const a = ran(i)*W, b = ran2(i)*H; dat(x,a,b,(.5+i%3*.25)*u,i,y=>sao5(y,28,['#fff','#ff7a9c','#4b7bec'][i%3],'rgba(154,101,18,.35)',2)); } [[.12,.2,-.2,'10'],[.88,.24,.2,'10'],[.1,.72,.15,'9,5'],[.9,.74,-.15,'10']].forEach(([a,b,g,t])=>dat(x,a*W,b*H,1.05*u,g,y=>h.huy(y,t))); }},
    remHong:{t:'Rèm hồng', ve:rem('#ffc6d5','#f7a3b8','#dd7f98')},
    remXanh:{t:'Rèm xanh', ve:rem('#a8cdf0','#84b1de','#5b8bbf')},
    remKem:{t:'Rèm kem', ve:rem('#fff3df','#f0dcc0','#d2b795')},
    mayXanh:{t:'Trời mây', ve:(x,W,H) => { const u = H/600; x.fillStyle = doc(x,H,[[0,'#8cc8f7'],[.6,'#cfe6ff'],[1,'#fbd7ea']]); x.fillRect(0,0,W,H); [[.14,.16,.9],[.56,.1,.7],[.88,.27,1.05],[.3,.42,.7],[.05,.62,1.1],[.74,.58,.9],[.42,.82,1.2],[.98,.86,1]].forEach(([a,b,c])=>may(x,a*W,b*H,c*u)); }},
    caroHong:{t:'Caro hồng', ve:(x,W,H) => { const s = H/12; x.fillStyle = '#fff5f7'; x.fillRect(0,0,W,H); x.fillStyle = 'rgba(243,140,168,.38)'; for(let i=0;i<W;i+=s*2) x.fillRect(i,0,s,H); for(let i=0;i<H;i+=s*2) x.fillRect(0,i,W,s); }},
    timBay:{t:'Trái tim', ve:(x,W,H) => { const u = H/600; x.fillStyle = doc(x,H,[[0,'#ffe3ec'],[1,'#ffc2d4']]); x.fillRect(0,0,W,H); for(let i=1;i<34;i++) dat(x,ran(i)*W,ran2(i)*H,(.4+i%4*.22)*u,(ran(i*3)-.5)*.9,y=>to(y,TIM,['#f2607f','#fff','#f79ab4'][i%3])); }},
    bangDen:{t:'Bảng đen', ve:(x,W,H) => { const u = H/600; x.fillStyle = '#f0e2c8'; x.fillRect(0,0,W,H); nhan(x,-20,H*.05,W+40,H*.74,0,'#235442','#a9743f',22*u); x.fillStyle = 'rgba(255,255,255,.88)'; x.textAlign = 'left'; [['a² + b² = c²',.06,.18,46,-.04],['Δ = b² − 4ac',.6,.17,40,.04],['∫',.05,.5,110,0],['x² dx',.12,.46,40,0],['sin²x + cos²x = 1',.5,.32,34,-.03],['π ≈ 3,14',.72,.6,40,.05],['10 điểm!',.08,.68,44,-.05]].forEach(([t,a,b,s,g])=>{ x.save(); x.translate(a*W,b*H); x.rotate(g); x.font = `400 ${s*u}px KaTeX_Main,"Be Vietnam Pro",serif`; x.fillText(t,0,0); x.restore(); }); x.fillStyle = '#a9743f'; x.fillRect(0,H*.8,W,16*u); }}
  };

  // Trang bản cũ còn mở sẵn chưa có các hình vẽ mới thì bỏ những món cần tới chúng
  if(!h.lan){ delete PHU_KIEN.daulan; delete PHU_KIEN.kepxi; delete PHONG.queNha; }
  if(!h.hoaMai) for(const o of [PHU_KIEN,PHONG]) for(const k in o) if(o[k].mua==='tet' || k==='toaSang') delete o[k];

  /* ---------- Nhận diện (MediaPipe, chạy trên máy) ---------- */
  let mat = null, nguoi = null, ki = null, tai = null, hang = Promise.resolve();
  // Ở crushtoan.web.app thì tải các bộ nặng này từ địa chỉ cũ, vì chỗ mới chỉ cho tải 10 GB mỗi tháng
  const KHO = /\.web\.app$/.test(location.hostname) ? 'https://crushtoan.github.io' : location.origin;
  const G = KHO+'/vendor/mediapipe/';
  /* MODNet chạy bằng onnxruntime-web, trong luồng riêng để trang không bị đứng. Trả về null thì chỉ dùng hai bộ kia.
     Tải hỏng thì lần sau thử lại; máy chạy không nổi (lỗi hoặc quá 45 giây) thì thôi hẳn cho tới khi mở lại trang. */
  let mayNet = null;
  const cho = p => Promise.race([p,new Promise((_,hong)=>setTimeout(()=>hong(new Error('Quá 45 giây')),45000))]);
  const boNet = e => { console.warn(e); mayNet = Promise.resolve(null); return null; };
  function taiNet(){
    const N = KHO+'/vendor/tachnen/', lay = t => fetch(N+t).then(r=>{ if(!r.ok) throw new Error(t+' '+r.status); return r.arrayBuffer(); });
    return mayNet = mayNet || Promise.all([import(N+'ort.wasm.min.mjs'),lay('modnet.onnx'),lay('ort-wasm-simd-threaded.wasm')]).then(([O,m,w])=>{
      Object.assign(O.env.wasm,{wasmPaths:N, wasmBinary:w, numThreads:1, proxy:true}); return cho(O.InferenceSession.create(new Uint8Array(m),{executionProviders:['wasm']})).then(may=>({O,may})).catch(boNet);
    }, e=>{ console.warn(e); mayNet = null; return null; });
  }
  async function taiMay(canMat, canNguoi){
    if(!tai) tai = import(G+'vision_bundle.mjs').catch(e=>{ tai = null; throw e; });
    const V = await tai, tep = {wasmLoaderPath:G+'vision_wasm_internal.js', wasmBinaryPath:G+'vision_wasm_internal.wasm'};
    const tach = t => V.ImageSegmenter.createFromOptions(tep,{baseOptions:{modelAssetPath:G+t, delegate:'CPU'}, runningMode:'IMAGE', outputConfidenceMasks:true, outputCategoryMask:false});
    if(canMat && !mat) mat = V.FaceLandmarker.createFromOptions(tep,{baseOptions:{modelAssetPath:G+'face_landmarker.task', delegate:'CPU'}, runningMode:'IMAGE', numFaces:4, minFaceDetectionConfidence:.4}).catch(e=>{ mat = null; throw e; });
    if(canNguoi && !nguoi) nguoi = tach('selfie_segmenter.tflite').catch(e=>{ nguoi = null; throw e; });
    // Bộ kĩ nặng 16 MB: tải hỏng thì vẫn tách được bằng bộ nhỏ, lần sau thử lại
    if(canNguoi && !ki) ki = tach('selfie_multiclass_256x256.tflite').catch(e=>{ console.warn(e); ki = null; return null; });
    if(canMat) await mat; if(canNguoi) await Promise.all([nguoi,ki,taiNet()]);
  }
  const MOI_NGOAI = [61,185,40,39,37,0,267,269,270,409,291,375,321,405,314,17,84,181,91,146], MOI_TRONG = [78,191,80,81,82,13,312,311,310,415,308,324,318,402,317,14,87,178,88,95];
  const VIEN_MAT = [10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109];
  // Đổi 478 điểm trên mặt thành hệ toạ độ của phụ kiện
  function khungMat(p, W, H){
    const P = i => ({x:p[i].x*W, y:p[i].y*H}), giua = (a,b) => ({x:(a.x+b.x)/2, y:(a.y+b.y)/2});
    const e1 = giua(P(33),P(133)), e2 = giua(P(362),P(263)), o = giua(e1,e2), g = Math.atan2(e2.y-e1.y,e2.x-e1.x), c = Math.cos(g), s = Math.sin(g);
    const rong = Math.hypot(P(454).x-P(234).x,P(454).y-P(234).y), cao = Math.hypot(P(152).x-P(10).x,P(152).y-P(10).y), co = Math.max(rong,cao*.74)/200;
    const ve = q => ({x:((q.x-o.x)*c+(q.y-o.y)*s)/co, y:(-(q.x-o.x)*s+(q.y-o.y)*c)/co}), tran = ve(P(10));
    return {o, g, co, vien:VIEN_MAT.map(P), moi:[MOI_NGOAI,MOI_TRONG].map(l=>l.map(P)), m:{tren:tran.y, lech:tran.x, mui:ve(P(4)), ma:[ve(P(50)),ve(P(280))].sort((a,b)=>a.x-b.x)},
      hai:{mat:[ve(e1),ve(e2)], ma:[ve(P(207)),ve(P(427))], mieng:ve(giua(giua(P(61),P(291)),giua(P(13),P(14)))), rong:Math.hypot(P(61).x-P(291).x,P(61).y-P(291).y)/co/2, cam:ve(P(152)), tran:tran}};
  }
  // Mỗi lúc chỉ nhận diện một ảnh
  const tim = (...a) => hang = hang.catch(()=>{}).then(()=>timMot(...a));
  async function timMot(cv, canMat, canNguoi){
    await taiMay(canMat,canNguoi); const kq = {};
    if(canMat) kq.mat = timKy(await mat,cv);
    if(canNguoi){ const m = await taiNet(), n = m && await cho(chayNet(m,cv)).catch(boNet); kq.nen = matNa(tachNguoi(await nguoi,await ki,cv,!n),cv,n); }
    return kq;
  }
  // MODNet: mép tóc, ngón tay, khe giữa tay và đầu rất sắc, nhưng đôi khi nhầm đồ vật phía sau là người
  async function chayNet({O,may}, cv){
    const k = 512/Math.min(cv.width,cv.height), w = Math.max(32,Math.round(Math.min(1024,cv.width*k)/32)*32), h2 = Math.max(32,Math.round(Math.min(1024,cv.height*k)/32)*32), n = w*h2;
    const c = xuong(w,h2), x = c.getContext('2d',{willReadFrequently:true}); x.imageSmoothingQuality = 'high'; x.drawImage(cv,0,0,w,h2); const d = x.getImageData(0,0,w,h2).data, v = new Float32Array(3*n);
    for(let i=0;i<n;i++) for(let q=0;q<3;q++) v[q*n+i] = d[i*4+q]/127.5-1;
    const r = await may.run({[may.inputNames[0]]:new O.Tensor('float32',v,[1,3,h2,w])}); return {a:Float32Array.from(r[may.outputNames[0]].data), w, h:h2};
  }
  const lay = (m,u,v) => { u = Math.min(m.w-1.001,Math.max(0,u*m.w-.5)); v = Math.min(m.h-1.001,Math.max(0,v*m.h-.5)); const x = u|0, y = v|0, s = u-x, t = v-y, o = y*m.w+x; return (m.a[o]*(1-s)+m.a[o+1]*s)*(1-t)+(m.a[o+m.w]*(1-s)+m.a[o+m.w+1]*s)*t; };
  const muot = (x,a,b) => { const t = Math.min(1,Math.max(0,(x-a)/(b-a))); return t*t*(3-2*t); };
  /* Ảnh đứng yên nên tách kĩ: mỗi bộ xem toàn ảnh, bản lật gương, rồi từng phần phóng to, lấy trung bình.
     Có MODNet thì nghiêng về bộ lớn, vì bộ nhỏ hay nhầm gối, chăn có hoa văn là người (matNa sẽ hỏi MODNet ở chỗ còn lưỡng lự); không có thì bộ nào nhận ra người cũng lấy. */
  function tachNguoi(nho, lon, cv, rong){
    const W = cv.width, H = cv.height, k = 400/Math.max(W,H), w = Math.round(W*k), h2 = Math.round(H*k), a = Math.min(W,H), dai = Math.max(W,H)-a, ngang = W>=H;
    const chay = (may, c, dao) => { const r = may.segment(c), b = r.confidenceMasks[0], m = {a:Float32Array.from(b.getAsFloat32Array()), w:b.width, h:b.height}; r.close(); if(dao) for(let i=0;i<m.a.length;i++) m.a[i] = 1-m.a[i]; return m; };
    const cat = (x0,y0,b,c,lat) => { const o = xuong(b,c), x = o.getContext('2d'); if(lat){ x.translate(b,0); x.scale(-1,1); } x.drawImage(cv,-x0,-y0); return o; };
    const guong = cat(0,0,W,H,true), manh = dai>a*.1 ? [0,dai/2,dai].map(d=>[d,cat(ngang?d:0,ngang?0:d,a,a)]) : [], ra = new Float32Array(w*h2);
    const xem = (may, dao) => ({toan:chay(may,cv,dao), guong:chay(may,guong,dao), manh:manh.map(([d,c])=>[d,chay(may,c,dao)])}), N = xem(nho), L = lon && xem(lon,true);
    for(let y=0;y<h2;y++) for(let i=0;i<w;i++){ const u = (i+.5)/w, v = (y+.5)/h2; 
      const hoi = (k, phanManh) => { const p = (lay(k.toan,u,v)+lay(k.guong,1-u,v))/2; let s = 0, n = 0; for(const [d,m] of k.manh){ const q = ((ngang?u*W:v*H)-d)/a; if(q<=0 || q>=1) continue; const g = Math.min(q,1-q,.25)+.001; s += g*lay(m,ngang?q:u,ngang?v:q); n += g; } return n ? (1-phanManh)*p+phanManh*s/n : p; };
      const p = hoi(N,.6), l = L ? hoi(L,.33) : p; ra[y*w+i] = rong ? Math.max(p,l) : .3*p+.7*l; }
    return {a:rong ? boVun(ra,w,h2) : ra, w, h:h2};
  }
  // Bỏ các mảng vụn nằm rời, quá nhỏ để là người hay bàn tay
  function boVun(a, W, H){
    const n = W*H, xem = new Uint8Array(n), hg = new Int32Array(n);
    for(let i=0;i<n;i++) if(a[i]>.3 && !xem[i]){ let d = 0, c = 1; hg[0] = i; xem[i] = 1; while(d<c){ const j = hg[d++], u = j%W; for(const q of [u?j-1:-1,u<W-1?j+1:-1,j-W,j+W]) if(q>=0 && q<n && !xem[q] && a[q]>.3){ xem[q] = 1; hg[c++] = q; } } if(c<n*.003) for(let q=0;q<c;q++) a[hg[q]] = 0; }
    return a;
  }
  // Ảnh chụp xong: tìm thêm trong từng phần ảnh phóng to, vì chụp nhóm thì mặt nhỏ dễ bị sót
  function timKy(f, cv){
    const W = cv.width, H = cv.height, a = Math.round(Math.min(W,H)*.62), ds = [], o = xuong(a,a), x = o.getContext('2d');
    const gom = (lm,u,v,b) => lm.forEach(p=>{ const m = khungMat(p.map(q=>({x:(u+q.x*b[0])/W, y:(v+q.y*b[1])/H, z:q.z*b[0]/W})),W,H); if(!ds.some(n=>Math.hypot(n.o.x-m.o.x,n.o.y-m.o.y)<90*Math.max(n.co,m.co))) ds.push(m); });
    gom(f.detect(cv).faceLandmarks,0,0,[W,H]);
    for(const v of [0,H-a]) for(const u of [0,(W-a)/2,W-a]){ x.drawImage(cv,u,v,a,a,0,0,a,a); gom(f.detect(o).faceLandmarks,u,v,[a,a]); }
    return ds.slice(0,8);
  }
  // Mặt nạ người, gọt mép theo ảnh thật (guided filter) cho tóc và vai gọn hơn
  function matNa(chung, anh, mn){
    if(mn){ // hai bộ kia chắc chắn (gần 0 hoặc gần 1) thì theo, còn lưỡng lự thì theo MODNet. MODNet lệch hẳn hai bộ kia (nền rối làm nó nhầm) thì bớt tin nó
      const {a:m, w, h:h2} = mn, ra = new Float32Array(w*h2); let giao = 0, hop2 = 1; for(let y=0,i=0;y<h2;y++) for(let x=0;x<w;x++,i++){ const q = ra[i] = lay(chung,(x+.5)/w,(y+.5)/h2), a = q>.5, b = m[i]>.5; if(a && b) giao++; if(a || b) hop2++; }
      const tin = muot(giao/hop2,.7,.86); for(let i=0;i<w*h2;i++){ const q = ra[i], chac = Math.min(1,Math.max(0,(Math.abs(q-.5)-.25)/.2)), k = (1-chac)*tin; ra[i] = m[i]*k+muot(q,.3,.7)*(1-k); }
      boVun(ra,w,h2); const c = xuong(w,h2), x = c.getContext('2d'), im = x.createImageData(w,h2); for(let i=0;i<w*h2;i++) im.data[i*4+3] = 255*muot(ra[i],.04,.96); x.putImageData(im,0,0); return c; }
    const {a:p, w:W, h:H} = chung;
    const c = xuong(W,H), x = c.getContext('2d',{willReadFrequently:true}); x.drawImage(anh,0,0,W,H); const d = x.getImageData(0,0,W,H).data, I = new Float32Array(W*H); for(let i=0;i<W*H;i++) I[i] = (.3*d[i*4]+.59*d[i*4+1]+.11*d[i*4+2])/255;
    const a = locMep(I,p,W,H,Math.max(3,Math.round(W/60)),.0008), im = x.createImageData(W,H), lo = .32, hi = .72;
    for(let i=0;i<W*H;i++)im.data[i*4+3] = 255*muot(a[i],lo,hi); x.putImageData(im,0,0); return c;
  }
  function xuong(w,h2){ const c = document.createElement('canvas'); c.width = w; c.height = h2; return c; }
  function hop(a, W, H, r){ const t = new Float32Array(W*H), o = new Float32Array(W*H);
    for(let y=0;y<H;y++){ let s = 0; for(let i=-r;i<=r;i++) s += a[y*W+Math.min(W-1,Math.max(0,i))]; for(let i=0;i<W;i++){ t[y*W+i] = s/(2*r+1); s += a[y*W+Math.min(W-1,i+r+1)]-a[y*W+Math.max(0,i-r)]; } }
    for(let i=0;i<W;i++){ let s = 0; for(let y=-r;y<=r;y++) s += t[Math.min(H-1,Math.max(0,y))*W+i]; for(let y=0;y<H;y++){ o[y*W+i] = s/(2*r+1); s += t[Math.min(H-1,y+r+1)*W+i]-t[Math.max(0,y-r)*W+i]; } } return o; }
  function locMep(I, p, W, H, r, e){ const n = W*H, nh = (a,b) => { const o = new Float32Array(n); for(let i=0;i<n;i++) o[i] = a[i]*b[i]; return o; }, mI = hop(I,W,H,r), mp = hop(p,W,H,r), cIp = hop(nh(I,p),W,H,r), vI = hop(nh(I,I),W,H,r), A = new Float32Array(n), B = new Float32Array(n);
    for(let i=0;i<n;i++){ A[i] = (cIp[i]-mI[i]*mp[i])/(vI[i]-mI[i]*mI[i]+e); B[i] = mp[i]-A[i]*mI[i]; } const a = hop(A,W,H,r), b = hop(B,W,H,r), o = new Float32Array(n); for(let i=0;i<n;i++) o[i] = a[i]*I[i]+b[i]; return o; }

  /* Làm đẹp nhẹ: mịn da (chỉ vùng màu da, giữ nét mắt và tóc), môi và má hồng. Cố ý không bóp mặt hay phóng to mắt để làm đẹp, vì học sinh còn nhỏ tuổi. */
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

  /* ---------- Mặt vui: kéo méo khuôn mặt kiểu gương cười ----------
     Mỗi kiểu trả về các vùng phồng [tâm, bán kính ngang, bán kính dọc, độ phồng] trong hệ toạ độ của phụ kiện (bề ngang mặt = 200).
     Độ phồng từ 0 đến dưới 1 là to ra, âm (không quá -1) là thu nhỏ lại. Cố ý làm quá tay cho buồn cười, không phải để làm đẹp. */
  const HAI = {
    phongma:{t:'Phồng má', vung:q => [...q.ma.map((c,i)=>[{x:c.x+(i?16:-16),y:c.y-4},92,88,.72]), [q.mieng,q.rong+16,40,-.5]]},
    matmoi:{t:'Mắt môi to', vung:q => [...q.mat.map(c=>[c,54,54,.64]), [q.mieng,q.rong+36,66,.64]]},
    embe:{t:'Mặt em bé', vung:q => [...q.mat.map(c=>[{x:c.x,y:c.y+4},56,62,.6]), [q.mieng,q.rong+20,40,-.75], ...q.ma.map(c=>[c,66,62,.42]), [{x:q.tran.x*.6,y:q.tran.y*.72},124,80,.42]]},
    miengto:{t:'Miệng to', vung:q => [[q.mieng,Math.max(108,q.rong*2.3),92,.74]]}
  };
  const SO_VUNG = 48; let gl = null;
  function moGL(){
    if(gl && !gl.isContextLost()) return gl;
    const c = xuong(2,2), g = c.getContext('webgl'); if(!g) throw new Error('Máy không có WebGL');
    const lam = (k,t) => { const o = g.createShader(k); g.shaderSource(o,t); g.compileShader(o); return o; }, p = g.createProgram();
    g.attachShader(p,lam(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x+1.,1.-a.y)*.5;gl_Position=vec4(a,0.,1.);}'));
    g.attachShader(p,lam(g.FRAGMENT_SHADER,`precision highp float;varying vec2 u;uniform sampler2D anh;uniform vec2 co;uniform vec4 A[${SO_VUNG}];uniform vec3 B[${SO_VUNG}];uniform int n;
      void main(){vec2 p=u*co;for(int i=0;i<${SO_VUNG};i++){if(i>=n)break;vec2 d=p-A[i].xy,q=vec2(B[i].x*d.x+B[i].y*d.y,B[i].x*d.y-B[i].y*d.x)/A[i].zw;float w=1.-dot(q,q);if(w>0.)p=A[i].xy+d*(1.-B[i].z*w*w);}gl_FragColor=texture2D(anh,p/co);}`));
    g.linkProgram(p); if(!g.getProgramParameter(p,g.LINK_STATUS)) throw new Error('WebGL: '+g.getProgramInfoLog(p)); g.useProgram(p);
    g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer()); g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW); const a = g.getAttribLocation(p,'a'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
    g.bindTexture(g.TEXTURE_2D,g.createTexture()); for(const [k,v] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D,k,v);
    g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true); g.o = {co:g.getUniformLocation(p,'co'), A:g.getUniformLocation(p,'A'), B:g.getUniformLocation(p,'B'), n:g.getUniformLocation(p,'n')};
    return gl = g;
  }
  const coHai = () => { try{ return !!moGL(); }catch(e){ console.warn(e); return false; } };
  // Vẽ nguon đã méo lên ra (canvas). W, H: cỡ ảnh mà mat (các khuôn mặt) được đo trên đó; mặt nạ người nhỏ hơn ảnh vẫn dùng chung được.
  function meo(nguon, mat, ten, W, H, ra){
    const g = moGL(), A = new Float32Array(SO_VUNG*4), B = new Float32Array(SO_VUNG*3); let n = 0;
    for(const f of mat){ const c = Math.cos(f.g), s = Math.sin(f.g); for(const [t,rx,ry,k] of HAI[ten].vung(f.hai)) if(n<SO_VUNG){ A.set([f.o.x+(t.x*c-t.y*s)*f.co,f.o.y+(t.x*s+t.y*c)*f.co,rx*f.co,ry*f.co],n*4); B.set([c,s,k],n*3); n++; } }
    const w = nguon.width, h2 = nguon.height; if(g.canvas.width!==w || g.canvas.height!==h2){ g.canvas.width = w; g.canvas.height = h2; } g.viewport(0,0,w,h2);
    g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,nguon); g.uniform2f(g.o.co,W,H); g.uniform4fv(g.o.A,A); g.uniform3fv(g.o.B,B); g.uniform1i(g.o.n,n); g.clearColor(0,0,0,0); g.clear(g.COLOR_BUFFER_BIT); g.drawArrays(g.TRIANGLES,0,3);
    ra = ra || xuong(w,h2); if(ra.width!==w || ra.height!==h2){ ra.width = w; ra.height = h2; } const x = ra.getContext('2d',{willReadFrequently:!nguon.song}); x.globalCompositeOperation = 'copy'; x.drawImage(g.canvas,0,0); x.globalCompositeOperation = 'source-over'; return ra;
  }
  // Xem thử ngay trên camera: bộ nhận diện riêng chạy theo video, tắt camera thì đóng cho đỡ tốn bộ nhớ
  let song = null, maySong = null, diem = [];
  function moSong(){
    if(song) return song;
    if(!tai) tai = import(G+'vision_bundle.mjs').catch(e=>{ tai = null; throw e; });
    const p = song = tai.then(V=>V.FaceLandmarker.createFromOptions({wasmLoaderPath:G+'vision_wasm_internal.js', wasmBinaryPath:G+'vision_wasm_internal.wasm'},{baseOptions:{modelAssetPath:G+'face_landmarker.task', delegate:'CPU'}, runningMode:'VIDEO', numFaces:4, minFaceDetectionConfidence:.4}))
      .then(m=>{ if(song===p) maySong = m; else m.close(); }, e=>{ if(song===p) song = null; throw e; });
    return p;
  }
  function dongSong(){ song = null; diem = []; if(maySong){ maySong.close(); maySong = null; } }
  // Vẽ một khung hình lên ra, đã cắt giữa theo tỉ lệ w:h. Trả về số khuôn mặt, hoặc -1 khi chưa sẵn sàng.
  const khung = xuong(1,1); khung.song = 1;
  function veSong(v, w, h2, ten, ra){
    if(!maySong || !v.videoWidth) return -1;
    const W = Math.min(720,w), H = Math.round(W*h2/w), t = Math.max(W/v.videoWidth,H/v.videoHeight); if(khung.width!==W || khung.height!==H){ khung.width = W; khung.height = H; }
    khung.getContext('2d',{willReadFrequently:true}).drawImage(v,(W-v.videoWidth*t)/2,(H-v.videoHeight*t)/2,v.videoWidth*t,v.videoHeight*t);
    // Điểm trên mặt hay rung nhẹ: đứng yên thì lấy trung bình với khung trước, cử động thì theo ngay
    const cu = diem; diem = maySong.detectForVideo(khung,performance.now()).faceLandmarks.map(p=>{ const c = cu.find(q=>Math.hypot(q[4].x-p[4].x,q[4].y-p[4].y)<.06); if(!c) return p; const k = Math.min(1,.35+Math.hypot(c[4].x-p[4].x,c[4].y-p[4].y)*60); return p.map((q,i)=>({x:c[i].x+(q.x-c[i].x)*k, y:c[i].y+(q.y-c[i].y)*k})); });
    meo(khung,diem.map(p=>khungMat(p,W,H)),ten,W,H,ra); return diem.length;
  }
  // Hình nhỏ trên nút chọn mặt vui, k rỗng là mặt thật
  function nutHai(cv, k){ const x = cv.getContext('2d'), V = '#7a4a35'; x.clearRect(0,0,cv.width,cv.height); x.save(); x.translate(cv.width/2,cv.height/2+6); const c = cv.width/270; x.scale(c,c);
    const mat = (r,y=-14) => { for(const d of [-1,1]){ tron(x,d*40,y,r+3,V); tron(x,d*40,y,r,'#fff'); tron(x,d*40,y+r*.1,r*.62,'#2f2430'); tron(x,d*40+r*.2,y-r*.2,r*.22,'#fff'); } };
    const ma = (a,b,r) => { for(const d of [-1,1]) tron(x,d*a,b,r,'rgba(255,110,120,.5)'); }, cuoi = (w,h2,y) => { to(x,`M${-w} ${y}Q0 ${y+h2*.28} ${w} ${y}Q${w*.8} ${y+h2} 0 ${y+h2}Q${-w*.8} ${y+h2} ${-w} ${y}Z`,'#a32238',V,5); to(x,`M${-w*.86} ${y+h2*.09}Q0 ${y+h2*.3} ${w*.86} ${y+h2*.09}L${w*.76} ${y+h2*.38}Q0 ${y+h2*.58} ${-w*.76} ${y+h2*.38}Z`,'#fff'); };
    to(x,k==='phongma'?'M0 -104C66 -104 84 -60 84 -18C132 8 124 92 62 96Q0 116 -62 96C-124 92 -132 8 -84 -18C-84 -60 -66 -104 0 -104Z':k==='embe'?'M0 -112C84 -112 108 -52 102 2C98 62 46 90 0 90S-98 62 -102 2C-108 -52 -84 -112 0 -112Z':'M0 -104C72 -104 92 -50 90 4C88 68 44 108 0 108S-88 68 -90 4C-92 -50 -72 -104 0 -104Z','#ffdcbc',V,6);
    if(k==='embe') net(x,'M0 -112C-16 -136 16 -146 14 -124',V,8); else to(x,'M-92 -22C-104 -132 104 -132 92 -22C74 -40 62 -62 52 -78C20 -52 -50 -48 -70 -58C-76 -44 -84 -32 -92 -22Z','#4a3040');
    if(k==='phongma'){ mat(13,-24); ma(74,44,30); net(x,'M-9 46Q0 38 9 46Q0 56 -9 46',V,6); } else if(k==='matmoi'){ mat(32,-16); to(x,'M-46 58C-28 30 -10 34 0 42C10 34 28 30 46 58C26 92 -26 92 -46 58Z','#e8455f',V,5); net(x,'M-42 58Q0 66 42 58',V,5); }
    else if(k==='embe'){ mat(25,0); ma(70,38,17); net(x,'M-9 48Q0 58 9 48',V,6); } else if(k==='miengto'){ mat(11,-30); cuoi(74,80,8); } else { mat(14); ma(58,26,13); net(x,'M-24 46Q0 66 24 46',V,6); }
    x.restore(); }

  const kho = new Map();   // phông đã vẽ, khỏi vẽ lại mỗi khung hình
  function vePhong(chon, W, H){
    if(chon.k==='anh'){ const c = xuong(W,H), a = chon.anh, t = Math.max(W/a.width,H/a.height); c.getContext('2d').drawImage(a,(W-a.width*t)/2,(H-a.height*t)/2,a.width*t,a.height*t); return c; }
    const khoa = [chon.k,chon.k==='mau'?chon.mau:'',W,H].join(); if(kho.has(khoa)) return kho.get(khoa);
    const c = xuong(W,H), x = c.getContext('2d'); if(chon.k==='mau'){ x.fillStyle = chon.mau; x.fillRect(0,0,W,H); } else PHONG[chon.k].ve(x,W,H);
    if(kho.size>24) kho.clear(); kho.set(khoa,c); return c;
  }
  const lop = xuong(1,1);
  // Người đã tách, đã khử màu nền thật còn ám ở mép (viền sáng quanh má, tóc): đoán màu người và màu nền quanh mỗi điểm mép rồi trừ phần nền ra
  function nguoiSach(nguon, nen, W, H){
    if(lop.width!==W || lop.height!==H){ lop.width = W; lop.height = H; } const y = lop.getContext('2d',{willReadFrequently:true}); y.globalCompositeOperation = 'copy'; y.imageSmoothingQuality = 'high';
    y.drawImage(nen,0,0,W,H); const m = y.getImageData(0,0,W,H).data; y.drawImage(nguon,0,0,W,H); y.globalCompositeOperation = 'source-over'; const im = y.getImageData(0,0,W,H), d = im.data;
    const w = Math.round(W/2), h2 = Math.round(H/2), n = w*h2, r = Math.max(3,Math.round(Math.max(w,h2)/70)), F = [], B = [], a = new Float32Array(n), b = new Float32Array(n), t = new Float32Array(n), v = new Float32Array(n), o = new Int32Array(n);
    for(let j=0,i=0;j<h2;j++) for(let u=0;u<w;u++,i++){ o[i] = (Math.min(H-1,j*2)*W+Math.min(W-1,u*2))*4; const p = m[o[i]+3]/255; a[i] = p*p*p+1e-4; b[i] = (1-p)**3+1e-4; }
    const ma = hop(a,w,h2,r), mb = hop(b,w,h2,r);
    for(let q=0;q<3;q++){ for(let i=0;i<n;i++){ t[i] = a[i]*d[o[i]+q]; v[i] = b[i]*d[o[i]+q]; } F[q] = hop(t,w,h2,r); B[q] = hop(v,w,h2,r); for(let i=0;i<n;i++){ F[q][i] /= ma[i]; B[q][i] /= mb[i]; } }
    for(let j=0,i=0;j<H;j++) for(let u=0;u<W;u++,i+=4){ const p = m[i+3]/255; d[i+3] = m[i+3]; if(p<=.01 || p>=.99) continue; const g = Math.min(h2-1,j>>1)*w+Math.min(w-1,u>>1); for(let q=0;q<3;q++){ const f = F[q][g]; d[i+q] = f+p*(d[i+q]-p*f-(1-p)*B[q][g]); } }
    y.putImageData(im,0,0); return lop;
  }
  // Vẽ trọn một ảnh lên x: phông, người, phụ kiện. chon: {pk:[tên…], phong:{k,mau,anh}|null}
  function ghep(x, nguon, W, H, kq, chon){
    if(chon.phong && kq && kq.nen){
      x.drawImage(vePhong(chon.phong,W,H),0,0);
      x.drawImage(nguoiSach(nguon,kq.nen,W,H),0,0);
    } else x.drawImage(nguon,0,0,W,H);
    if(kq && kq.mat) for(const f of kq.mat) for(const k of chon.pk) dat(x,f.o.x,f.o.y,f.co,f.g,y=>PHU_KIEN[k].ve(y,f.m));
  }
  // Xem nhanh lúc đang tô sửa vết cắt; moGoc>0 thì hiện mờ ảnh gốc để biết chỗ nào bị mất
  function xemSua(x, goc, nen, phong, moGoc){
    const W = goc.width, H = goc.height, c = xemSua.c = xemSua.c || xuong(1,1); if(c.width!==W || c.height!==H){ c.width = W; c.height = H; }
    const y = c.getContext('2d'); y.globalCompositeOperation = 'copy'; y.drawImage(goc,0,0); y.globalCompositeOperation = 'destination-in'; y.imageSmoothingQuality = 'high'; y.drawImage(nen,0,0,W,H);
    x.drawImage(vePhong(phong,W,H),0,0); if(moGoc){ x.globalAlpha = moGoc; x.drawImage(goc,0,0); x.globalAlpha = 1; } x.drawImage(c,0,0);
  }
  // Tô một nét lên mặt nạ người: xoá nền thừa hoặc lấy lại phần bị mất. Toạ độ tính theo tỉ lệ 0..1 của ảnh.
  function toNen(nen, tu, den, co, lay){
    const x = nen.getContext('2d'), W = nen.width, H = nen.height; x.save(); x.globalCompositeOperation = lay ? 'source-over' : 'destination-out'; x.lineCap = 'round'; x.lineWidth = co*W; x.beginPath(); x.moveTo(tu.x*W,tu.y*H); x.lineTo(den.x*W+.01,den.y*H); x.stroke(); x.restore();
  }
  // Hình nhỏ trên nút chọn
  function nutPK(cv, k){ const x = cv.getContext('2d'), v = PHU_KIEN[k]; x.clearRect(0,0,cv.width,cv.height); x.save(); x.translate(cv.width/2,cv.height*(v.cao?.72:v.loai==='dau'?.66:.47)); const c = cv.width/(v.cao?400:v.loai==='dau'?345:270); x.scale(c,c);
    x.fillStyle = '#f8d9c0'; x.beginPath(); x.ellipse(0,20,100,125,0,0,7); x.fill(); if(v.loai!=='mat') for(const a of [-44,44]) tron(x,a,2,8,'#4a3a35'); net(x,'M-20 78Q0 94 20 78','#b8605a',6); v.ve(x,{tren:-98, lech:0, mui:{x:0,y:42}, ma:[{x:-60,y:46},{x:60,y:46}]}); x.restore(); }
  function nutPhong(cv, chon){ cv.getContext('2d').drawImage(vePhong(chon,cv.width,cv.height),0,0); }
  return {PHU_KIEN, PHONG, HAI, coHai, meo, moSong, dongSong, veSong, nutHai, tim, lamDep, ghep, xemSua, toNen, nutPK, nutPhong};
};
