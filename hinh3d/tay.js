/* Nhận bàn tay, chạy ở luồng riêng để hình 3D không bị khựng. Hình camera chỉ xử lý trong máy, không gửi đi đâu.
   Nhận: {mo: địa chỉ thư mục vendor/mediapipe/} rồi {anh: ImageBitmap, t}. Trả: {san:1} | {tay: null hoặc {x,y (giữa hai đầu ngón), c: độ chụm, l: cỡ bàn tay}} | {loi} */
let L = null;
onmessage = async e => {
  const d = e.data;
  if(d.mo){
    try{
      const M = await import(d.mo+'vision_bundle.mjs'), tep = {wasmLoaderPath:d.mo+'vision_wasm_internal.js', wasmBinaryPath:d.mo+'vision_wasm_internal.wasm'};
      const tao = may => M.HandLandmarker.createFromOptions(tep, {baseOptions:{modelAssetPath:d.mo+'hand_landmarker.task', delegate:may}, runningMode:'VIDEO', numHands:1});
      try{ if(d.cpu) throw 0; L = await tao('GPU'); }catch(x){ L = await tao('CPU'); }
      postMessage({san:1});
    }catch(x){ postMessage({loi:String(x && x.message || x)}); }
    return;
  }
  if(!L || !d.anh) return;
  try{
    const W = d.anh.width, H = d.anh.height, p = L.detectForVideo(d.anh, d.t).landmarks[0], kc = (a,b) => Math.hypot((a.x-b.x)*W,(a.y-b.y)*H);
    // Cỡ bàn tay: cổ tay tới gốc ngón giữa, và bề ngang lòng bàn tay, lấy số lớn hơn cho đỡ lệch khi tay nghiêng
    if(!p) postMessage({tay:null}); else { const l = Math.max(kc(p[0],p[9]), kc(p[5],p[17])*1.25); postMessage({tay:{x:(p[4].x+p[8].x)/2, y:(p[4].y+p[8].y)/2, c:kc(p[4],p[8])/l, l:l/W}}); }
  }catch(x){ postMessage({tay:null, sai:String(x)}); }
  d.anh.close();
};
