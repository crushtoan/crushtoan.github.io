// Giúp "Thi Điểm Cao" cài được như app và mở được khi mất mạng.
// Sửa đề trong index.html thì KHÔNG cần đụng tệp này: có mạng là app luôn lấy bản mới nhất.
// Chỉ tăng số VERSION khi thêm/bớt tệp trong danh sách ASSETS.
const VERSION = 'v108';
const CACHE = 'tdc-' + VERSION;
const PAGE = '/';
// Ở crushtoan.web.app thì lấy đề, phông chữ… từ địa chỉ cũ, vì chỗ mới chỉ cho tải 10 GB mỗi tháng. Địa chỉ cũ hỏng thì lấy tại chỗ.
const KHO = location.hostname.endsWith('.web.app') ? 'https://crushtoan.github.io' : '';
async function lay(duong, opt) {
  if (KHO) try {
    const r = await fetch(KHO + duong, {...opt, mode: 'cors', credentials: 'omit'});
    // Gói lại để trình duyệt coi như tệp của chính trang này (đường dẫn phông trong tệp CSS mới đúng)
    if (r.ok) return new Response(r.body, {headers: {'Content-Type': r.headers.get('Content-Type') || ''}});
  } catch (e) {}
  return fetch(duong, opt);
}
const ASSETS = [
  '/vendor/fonts/be-vietnam-pro-latin-400-normal.woff2',
  '/vendor/fonts/be-vietnam-pro-latin-500-normal.woff2',
  '/vendor/fonts/be-vietnam-pro-latin-600-normal.woff2',
  '/vendor/fonts/be-vietnam-pro-latin-700-normal.woff2',
  '/vendor/fonts/be-vietnam-pro-latin-800-normal.woff2',
  '/vendor/fonts/be-vietnam-pro-vietnamese-400-normal.woff2',
  '/vendor/fonts/be-vietnam-pro-vietnamese-500-normal.woff2',
  '/vendor/fonts/be-vietnam-pro-vietnamese-600-normal.woff2',
  '/vendor/fonts/be-vietnam-pro-vietnamese-700-normal.woff2',
  '/vendor/fonts/be-vietnam-pro-vietnamese-800-normal.woff2',
  '/vendor/fonts/be-vietnam-pro.css',
  '/vendor/fonts/dancing-script-latin-700-normal.woff2',
  '/vendor/fonts/dancing-script-vietnamese-700-normal.woff2',
  '/vendor/fonts/dancing-script.css',
  '/vendor/katex/auto-render.min.js',
  '/vendor/katex/fonts/KaTeX_AMS-Regular.woff2',
  '/vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2',
  '/vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2',
  '/vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2',
  '/vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2',
  '/vendor/katex/fonts/KaTeX_Main-Bold.woff2',
  '/vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2',
  '/vendor/katex/fonts/KaTeX_Main-Italic.woff2',
  '/vendor/katex/fonts/KaTeX_Main-Regular.woff2',
  '/vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2',
  '/vendor/katex/fonts/KaTeX_Math-Italic.woff2',
  '/vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2',
  '/vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2',
  '/vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2',
  '/vendor/katex/fonts/KaTeX_Script-Regular.woff2',
  '/vendor/katex/fonts/KaTeX_Size1-Regular.woff2',
  '/vendor/katex/fonts/KaTeX_Size2-Regular.woff2',
  '/vendor/katex/fonts/KaTeX_Size3-Regular.woff2',
  '/vendor/katex/fonts/KaTeX_Size4-Regular.woff2',
  '/vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2',
  '/vendor/katex/katex.min.css',
  '/vendor/katex/katex.min.js',
  '/vendor/supabase/supabase.js',
  '/manifest.webmanifest',
  '/photobook/them.js',
  '/so-tay/so-tay.js',
  '/so-tay/so-tay.css',
  '/hinh3d/khung.js',
  '/hinh3d/bai.js',
  '/hinh3d/hinh3d.js',
  '/hinh3d/hinh3d.css',
  '/hinh3d/tay.js',
  '/hinh3d/dung.js',
  '/may-tinh/tinh.js',
  '/may-tinh/may.js',
  '/may-tinh/may.css',
  '/may-tinh/ngon-ngu.js',
  '/may-tinh/mat-thay-hoang.webp',
  '/may-tinh/ibm-plex-mono-latin-500-normal.woff2',
  '/may-tinh/ibm-plex-mono-vietnamese-500-normal.woff2',
  '/may-tinh/ibm-plex-mono-latin-500-italic.woff2',
  '/de/tsa-1.json',
  '/de/tsa-2.json',
  '/de/tsa-3.json',
  '/de/tsa-4.json',
  '/de/tsa-5.json',
  '/de/vact-1.json',
  '/de/vact-2.json',
  '/de/vact-3.json',
  '/de/vact-4.json',
  '/de/vact-5.json',
  '/de/vact-6.json',
  '/de/hsa-1.json',
  '/de/hsa-2.json',
  '/de/hsa-3.json',
  '/de/hsa-4.json',
  '/de/hsa-5.json',
  '/de/ck1-10-de1.json',
  '/de/ck1-11-de1.json',
  '/de/ck1-12-de1.json',
  '/de/ct10-lqd-2627.json',
  '/de/ct10-lqd-2526.json',
  '/de/ct10-pct-2526.json',
  '/de/ct10-tp-2526.json',
  '/de/ct10-hva-2526.json',
  '/de/ct11-tp-2627.json',
  '/de/ct11-tp-2526.json',
  '/de/ct12-tp-2627.json',
  '/de/ct12-tp-2526.json',
  '/de/ct12-tp-2425.json',
  '/de/ct10-nh-2526.json',
  '/de/ct10-nk-2627.json',
  '/de/ct11-lqd-2627.json',
  '/de/ct10-nt-2526.json',
  '/de/ct10-qs-2526.json',
  '/de/ct11-pct-2526.json',
  '/de/ct11-hva-2526.json',
  '/de/ct11-ttt-2526.json',
  '/de/ct11-nt-2526.json',
  '/de/ct11-qs-2526.json',
  '/de/ct11-hva-2425.json',
  '/de/ct12-lqd-2627.json',
  '/de/ct12-hva-2526.json',
  '/de/ct12-nt-2526.json',
  '/de/ct12-qs-2526.json',
  '/de/ct10-qs-2425.json',
  '/de/ct11-qs-2425.json',
  '/de/ct12-qs-2425.json',
  '/de/ct10-nth-2425.json',
  '/de/ct11-nth-2425.json',
  '/de/ct12-nth-2425.json',
  '/de/ct12-nthien-2627.json',
  '/de/ct12-hva-2627.json',
  '/de/ct12-nh-2627.json',
  '/de/ct12-nvt-2627.json',
  '/de/ct12-pct-2526.json',
  '/de/ct10-pct-2627.json',
  '/de/ct10-tkh-2627.json',
  '/de/ct12-tph-2627.json',
  '/de/ct10-ptt-2627.json',
  '/de/ct11-pct-2627.json',
  '/de/ct11-pct-2627-113.json',
  '/de/ct12-cle-2627.json',
  '/de/ct12-pct-2627.json',
  '/de/ct12-pct-2627-223.json',
  '/de/ct10-ltt-2425.json',
  '/de/ct11-ltt-2425.json',
  '/de/ct11-cva-2425.json',
  '/de/ct12-ltt-2425.json',
  '/de/ct12-cva-2425.json',
  '/de/ct11-ppt-2425.json',
  '/de/ct11-lqd-2425.json',
  '/de/ct10-hva-2627.json',
  '/de/ct12-hva-2425.json',
  '/de/gk1-11-pct-2627.json',
  '/de/gk1-11-tp-2627.json',
  '/de/gk1-11-tp-2627-101.json',
  '/de/gk1-11-nt-2526.json',
  '/de/gk1-11-qs-2526.json',
  '/de/gk1-11-lttr-2526.json',
  '/de/gk1-11-pbc-2526.json',
  '/de/gk1-11-hva-2425.json',
  '/de/gk1-11-qs-2425.json',
  '/de/gk1-11-hv-2425.json',
  '/de/gk1-11-htk-2425.json',
  '/de/gk1-12-lqd-2627.json',
  '/de/gk1-12-pct-2627.json',
  '/de/gk1-12-hva-2627.json',
  '/de/gk1-12-nk-2627.json',
  '/de/gk1-12-nvt-2627.json',
  '/de/gk1-12-cle-2627.json',
  '/de/gk1-12-ttt-2526.json',
  '/de/gk1-12-qs-2526.json',
  '/de/gk1-12-htk-2425.json',
  '/de/gk1-12-nt-2526.json',
  '/de/gk1-12-nth-2526.json',
  '/de/gk1-12-ltr-2526.json',
  '/de/gk1-12-hva-2425.json',
  '/de/gk1-12-qs-2425.json',
  '/de/gk1-12-hv-2425.json',
  '/de/gk1-10-lqd-2627.json',
  '/de/gk1-10-pct-2627.json',
  '/de/gk1-10-tp-2627.json',
  '/de/gk1-10-hva-2627.json',
  '/de/gk1-10-pct-2526.json',
  '/de/gk1-10-hva-2526.json',
  '/de/gk1-10-ttt-2526.json',
  '/de/gk1-10-nt-2526.json',
  '/de/gk1-10-qs-2526.json',
  '/de/gk1-10-pbc-2526.json',
  '/de/gk1-10-ltr-2526.json',
  '/de/gk1-10-ntb-2526.json',
  '/de/gk1-10-hva-2425.json',
  '/de/gk1-10-qs-2425.json',
  '/de/gk1-10-hv-2425.json',
  '/de/gk1-10-tcv-2425.json',
  '/de/gk1-10-htk-2425.json',
  '/de/gk2-10-pct-2526.json',
  '/de/gk2-10-qs-2526.json',
  '/de/gk2-10-nth-2526.json',
  '/de/gk2-10-hv-2526.json',
  '/de/gk2-10-sn-2526.json',
  '/de/gk2-10-lqd-2425.json',
  '/de/gk2-10-hva-2425.json',
  '/de/gk2-10-ac-2425.json',
  '/de/gk2-11-pct-2526.json',
  '/de/gk2-11-qs-2526.json',
  '/de/gk2-11-nth-2526.json',
  '/de/gk2-11-hv-2526.json',
  '/de/gk2-11-sn-2526.json',
  '/de/gk2-11-pct-2425.json',
  '/de/gk2-11-nh-2425.json',
  '/de/gk2-11-cle-2425.json',
  '/de/gk2-11-auc-2425.json',
  '/de/gk2-12-pct-2526.json',
  '/de/gk2-12-qs-2526.json',
  '/de/gk2-12-nth-2526.json',
  '/de/gk2-12-hv-2526.json',
  '/de/gk2-12-sn-2526.json',
  '/de/gk2-12-hva-2425.json',
  '/de/gk2-12-nvt-2425.json',
  '/de/gk2-12-ac-2425.json',
  '/de/ck2-10-pct-2526.json',
  '/de/ck2-10-qs-2526.json',
  '/de/ck2-10-nth-2526.json',
  '/de/ck2-10-sn-2526.json',
  '/de/ck2-10-ddt-2526.json',
  '/de/ck2-10-qs-2425.json',
  '/de/ck2-10-ltt-2425.json',
  '/de/ck2-10-nhs-2425.json',
  '/de/ck2-10-hn-2425.json',
  '/de/ck2-11-pct-2526.json',
  '/de/ck2-11-qs-2526.json',
  '/de/ck2-11-nth-2526.json',
  '/de/ck2-11-sn-2526.json',
  '/de/ck2-11-ddt-2526.json',
  '/de/ck2-11-nh-2425.json',
  '/de/ck2-11-ppt-2425.json',
  '/de/ck2-11-qs-2425.json',
  '/de/ck2-11-ltt-2425.json',
  '/de/ck2-11-nhs-2425.json',
  '/de/ck2-12-pct-2526.json',
  '/de/ck2-12-qs-2526.json',
  '/de/ck2-12-nth-2526.json',
  '/de/ck2-12-ddt-2526.json',
  '/de/ck2-12-qs-2425.json',
  '/de/ck2-12-ltt-2425.json',
  '/de/ck2-12-cle-2425.json',
  '/de/ck2-12-nhs-2425.json',
  '/de/ck2-12-hn-2425.json',
  '/de/nghi-le-1.json',
  '/de/nghi-le-2.json',
  '/de/nghi-le-3.json',
  '/de/nghi-le-4.json',
  '/de/nghi-le-5.json',
  '/de/thpt-de1.json',
  '/de/thpt-moi-1.json',
  '/de/thpt-moi-2.json',
  '/de/tsa-dm-1.json',
  '/de/hsa-dm-1.json',
  '/de/vact-dm-1.json',
  '/de/tsa-t1-1.json',
  '/de/tsa-t1-2.json',
  '/de/tsa-t1-3.json',
  '/de/tsa-t1-4.json',
  '/de/tsa-t1-5.json',
  '/de/hsa-t1-1.json',
  '/de/hsa-t1-2.json',
  '/de/hsa-t1-3.json',
  '/de/hsa-t1-4.json',
  '/de/hsa-t1-5.json',
  '/de/vact-t1-1.json',
  '/de/vact-t1-2.json',
  '/de/vact-t1-3.json',
  '/de/vact-t1-4.json',
  '/de/vact-t1-5.json',
  '/de/tn2025.json',
  '/de/tn2026.json',
  '/de/tn2026-l2.json',
  '/de/hsg12-danang-2526.json',
  '/de/hsg12-danang-2425.json',
  '/de/hsg9-danang-2526.json',
  '/de/hsg9-danang-2425.json',
  '/de/ts10-dn-2627.json',
  '/de/ts10-dn-2526.json',
  '/de/ts10-angiang-2627.json',
  '/de/ts10-bacninh-2627.json',
  '/de/ts10-cantho-2627.json',
  '/de/ts10-daklak-2627.json',
  '/de/ts10-dongnai-2627.json',
  '/de/ts10-dongthap-2627.json',
  '/de/ts10-gialai-2627.json',
  '/de/ts10-haiphong-2627.json',
  '/de/ts10-hanoi-2627.json',
  '/de/ts10-hatinh-2627.json',
  '/de/ts10-hcm-2627.json',
  '/de/ts10-hue-2627.json',
  '/de/ts10-hungyen-2627.json',
  '/de/ts10-khanhhoa-2627.json',
  '/de/ts10-laichau-2627.json',
  '/de/ts10-lamdong-2627.json',
  '/de/ts10-langson-2627.json',
  '/de/ts10-laocai-2627.json',
  '/de/ts10-nghean-2627.json',
  '/de/ts10-ninhbinh-2627.json',
  '/de/ts10-phutho-2627.json',
  '/de/ts10-quangngai-2627.json',
  '/de/ts10-quangninh-2627.json',
  '/de/ts10-quangtri-2627.json',
  '/de/ts10-sonla-2627.json',
  '/de/ts10-tayninh-2627.json',
  '/de/ts10-thainguyen-2627.json',
  '/de/ts10-thanhhoa-2627.json',
  '/de/ts10-tuyenquang-2627.json',
  '/de/ts10-vinhlong-2627.json',
  '/de/ts10-hermanngmeiner-2627.json',
  '/de/ts10-huynhbachanh-2627.json',
  '/de/ts10-kimdong-2526.json',
  '/de/ts10-leloi-2627.json',
  '/de/ts10-nbkhiem-2627.json',
  '/de/ts10-ngduyhieu-2627.json',
  '/de/ts10-ngkhuyen-2627.json',
  '/de/ts10-ngluongbang-2627.json',
  '/de/ts10-nguyenchon-2627.json',
  '/de/ts10-nguyentraitk-2627.json',
  '/de/ts10-ongichduong-2627.json',
  '/de/ts10-trandainghia-2627.json',
  '/de/ts10-tranquoctuan-2627.json',
  '/de/ts10-vns-2627.json',
  '/de/ts10-nghonganh-2627.json',
  '/de/ts10-ngvanlinh-2526.json',
  '/de/ts10-ngvanlinh-2627.json',
  '/de/ts10-ntminhkhai-2627.json',
  '/de/gk1-hoacuong-2627.json',
  '/de/ck1-dodangtuyen-2425.json',
  '/de/ck1-luongthevinh-2627.json',
  '/de/ck1-nguyenhuehc-2627.json',
  '/de/ck1-tranhungdao-2526.json',
  '/de/ck1-trungvuong-2526.json',
  '/de/ck1-trungvuong-2627.json',
  '/de/ck2-ledo-2526.json',
  '/de/ck2-nguyenhuehc-2526.json',
  '/de/ck2-trungvuong-2526.json',
  '/de/gk1-chuvanan-2526.json',
  '/de/gk1-huynhtkhangtk-2526.json',
  '/de/gk1-lethanhton-2526.json',
  '/de/gk1-nguyenkhuyen-2526.json',
  '/de/gk1-nguyentraitk-2425.json',
  '/de/gk1-nguyentraitk-2526.json',
  '/de/gk1-nguyenvietxuan-2526.json',
  '/de/gk1-pdphung-2425.json',
  '/de/gk1-tranquangkhai-2526.json',
  '/de/gk1-trungvuong-2627.json',
  '/de/gk2-ddtuyen-2526.json',
  '/de/gk2-ledo-2425.json',
  '/de/gk1-kimdong-2627.json',
  '/de/gk1-ledo-2627.json',
  '/de/gk1-lethihonggam-2526.json',
  '/de/gk1-luongthevinh-2627.json',
  '/de/gk1-lytutrong-2526.json',
  '/de/gk1-ngcongtru-2425.json',
  '/de/gk1-nguyendu-2425.json',
  '/de/gk1-nguyentrai-2627.json',
  '/de/gk1-ngvanlinh-2526.json',
  '/de/gk1-phuongdong-2526.json',
  '/de/gk1-quethuan-2526.json',
  '/de/gk1-tranquycap-2526.json',
  '/de/gk1-trandainghia-2526.json',
  '/de/ck1-chuvanan-2526.json',
  '/de/ck1-ddtuyen-2526.json',
  '/de/ck1-dqtrung-2627.json',
  '/de/ck1-honghinh-2627.json',
  '/de/ck1-huynhtkhang-2526.json',
  '/de/ck1-kimdong-2425.json',
  '/de/ck1-kimdong-2627.json',
  '/de/ck1-luongthevinh-2425.json',
  '/de/ck1-lythuongkiet-2526.json',
  '/de/ck1-lytutrong-2425.json',
  '/de/ck1-myhoa-2627.json',
  '/de/ck1-ndchieu-2425.json',
  '/de/ck1-ndchieu-2627.json',
  '/de/ck1-ngcongtru-2425.json',
  '/de/ck1-nghonganh-2627.json',
  '/de/ck1-nguyentrai-2425.json',
  '/de/ck1-ntminhkhai-2526.json',
  '/de/ck1-tayson-2526.json',
  '/de/ck1-tranquycap-2526.json',
  '/de/ck1-lehongphong-2526.json',
  '/de/ck1-ngcongtru-2425-de2.json',
  '/de/gk2-chuvanan-2526.json',
  '/de/gk2-huynhtkhang-2526.json',
  '/de/gk2-lytutrong-2526.json',
  '/de/gk2-nbkhiem-2526.json',
  '/de/gk2-ngchithanh-2526.json',
  '/de/gk2-nguyenhue-2526.json',
  '/de/gk2-ngthidinh-2526.json',
  '/de/gk2-quethuan-2526.json',
  '/de/gk2-ngcongtru-2425.json',
  '/de/gk2-nguyentrai-2425.json',
  '/de/gk2-quethuan-2425.json',
  '/de/gk2-trungvuong-2425.json',
  '/de/gk2-tranphu-2425.json',
  '/de/ck2-chuvanan-2526.json',
  '/de/ck2-nbkhiem-2526.json',
  '/de/ck2-nguyenhue-2526.json',
  '/de/ck2-pdphung-2526.json',
  '/de/ck2-phuongdong-2526.json',
  '/de/ck2-ngcongtru-2425.json',
  '/de/ck2-ndchieu-2425.json',
  '/de/ck2-tranhungdao-2425.json',
  '/de/ck2-oiduong-2425.json',
  '/de/ck2-ddtuyen-2425.json',
  '/de/t6-gk1-chuvanan-2627.json',
  '/de/t6-gk1-hoacuong-2627.json',
  '/de/t6-gk1-huynhtkhang-2627.json',
  '/de/t6-gk1-lythuongkiet-2526.json',
  '/de/t6-gk1-lytutrong-2526.json',
  '/de/t6-gk1-phuongdong-2526.json',
  '/de/t6-gk1-quethuan-2526.json',
  '/de/t6-gk1-tranquycap-2526.json',
  '/de/t6-gk1-trungvuong-2526.json',
  '/de/t6-gk1-ngcongtru-2425.json',
  '/de/t6-gk1-nguyendu-2425.json',
  '/de/t6-ck1-damqtrung-2627.json',
  '/de/t6-ck1-myhoa-2627.json',
  '/de/t6-ck1-myhoatk-2627.json',
  '/de/t6-ck1-nguyenhue-2627.json',
  '/de/t6-ck1-ongichduong-2627.json',
  '/de/t6-ck1-tayson-2627.json',
  '/de/t6-ck1-huynhtkhang-2526.json',
  '/de/t6-ck1-lehongphong-2526.json',
  '/de/t6-ck1-leloi-2526.json',
  '/de/t6-ck1-lythuongkiet-2526.json',
  '/de/t6-ck1-ngtmkhai-2526.json',
  '/de/t6-ck1-phuongdong-2526.json',
  '/de/t6-ck1-tranquycap-2526.json',
  '/de/t6-ck1-trungvuong-2526.json',
  '/de/t6-ck1-lytutrong-2425.json',
  '/de/t6-ck1-ngcongtru-2425.json',
  '/de/t6-ck1-nguyentrai-2425.json',
  '/de/t6-gk2-lytutrong-2526.json',
  '/de/t6-gk2-nguyenhue-2526.json',
  '/de/t6-gk2-quethuan-2526.json',
  '/de/t6-gk2-trungvuong-2526.json',
  '/de/t6-gk2-ngcongtru-2425.json',
  '/de/t6-gk2-ngtthuat-2425.json',
  '/de/t6-gk2-nguyentrai-2425.json',
  '/de/t6-gk2-quethuan-2425.json',
  '/de/t6-gk2-tranphu-2425.json',
  '/de/t6-ck2-nguyenhue-2526.json',
  '/de/t6-ck2-lehongphong-2425.json',
  '/de/t6-ck2-ngcongtru-2425.json',
  '/de/t6-ck2-tranhungdao-2425.json',
  '/de/t7-gk1-dqtrung-2627.json',
  '/de/t7-gk1-hoacuong-2627.json',
  '/de/t7-gk1-kimdong-2627.json',
  '/de/t7-gk1-letrivien-2627.json',
  '/de/t7-gk1-nguyentrai-2627.json',
  '/de/t7-gk1-chuvanan-2526.json',
  '/de/t7-gk1-lthonggam-2526.json',
  '/de/t7-gk1-lytutrong-2526.json',
  '/de/t7-gk1-phuongdong-2526.json',
  '/de/t7-gk1-quethuan-2526.json',
  '/de/t7-gk1-tranquycap-2526.json',
  '/de/t7-gk1-trungvuong-2526.json',
  '/de/t7-gk1-ngcongtru-2425.json',
  '/de/t7-ck1-dqtrung-2627.json',
  '/de/t7-ck1-myhoa-2627.json',
  '/de/t7-ck1-myhoatk-2627.json',
  '/de/t7-ck1-huynhtkhang-2526.json',
  '/de/t7-ck1-leloi-2526.json',
  '/de/t7-ck1-nguyenhue-2526.json',
  '/de/t7-ck1-phuongdong-2526.json',
  '/de/t7-ck1-tayson-2526.json',
  '/de/t7-ck1-tranquycap-2526.json',
  '/de/t7-ck1-lytutrong-2425.json',
  '/de/t7-ck1-ngcongtru-2425.json',
  '/de/t7-ck1-nguyentrai-2425.json',
  '/de/t7-ck1-nguyenhuehc-2627.json',
  '/de/t7-ck1-huynhtkhangtk-2526.json',
  '/de/t7-gk2-lytutrong-2526.json',
  '/de/t7-gk2-ncthanh-2526.json',
  '/de/t7-gk2-nguyenhue-2526.json',
  '/de/t7-gk2-quethuan-2526.json',
  '/de/t7-gk2-ngcongtru-2425.json',
  '/de/t7-gk2-nguyenhue-2425.json',
  '/de/t7-gk2-nguyentrai-2425.json',
  '/de/t7-gk2-quethuan-2425.json',
  '/de/t7-gk2-tranphu-2425.json',
  '/de/t7-gk2-trungvuong-2425.json',
  '/de/t7-gk2-nguyentraitk-2425.json',
  '/de/t7-ck2-nguyenhue-2526.json',
  '/de/t7-ck2-phuongdong-2526.json',
  '/de/t7-ck2-lehongphong-2425.json',
  '/de/t7-ck2-ngcongtru-2425.json',
  '/de/t7-ck2-tranhungdao-2425.json',
  '/de/t8-gk1-huynhtkhang-2526.json',
  '/de/t8-gk1-lytutrong-2526.json',
  '/de/t8-gk1-nguyenchon-2526.json',
  '/de/t8-gk1-phuongdong-2526.json',
  '/de/t8-gk1-quethuan-2526.json',
  '/de/t8-gk1-ngcongtru-2425.json',
  '/de/t8-gk1-nguyendu-2425.json',
  '/de/t8-gk1-ntminhkhai-2526.json',
  '/de/t8-gk1-nguyentraitk-2526.json',
  '/de/t8-gk1-nguyenthienthuat-2627.json',
  '/de/t8-gk1-lythuongkiet-2526.json',
  '/de/t8-gk1-leloi-2526.json',
  '/de/t8-gk1-chuvanan-2526.json',
  '/de/t8-gk1-kimdong-2627.json',
  '/de/t8-ck1-myhoa-2627.json',
  '/de/t8-ck1-myhoatk-2627.json',
  '/de/t8-ck1-ngdchieu-2627.json',
  '/de/t8-ck1-nguyenhue-2627.json',
  '/de/t8-ck1-tayson-2627.json',
  '/de/t8-ck1-dodtuyen-2526.json',
  '/de/t8-ck1-huynhtkhang-2526.json',
  '/de/t8-ck1-ngtmkhai-2526.json',
  '/de/t8-ck1-phuongdong-2526.json',
  '/de/t8-ck1-tayson-2526.json',
  '/de/t8-ck1-tranquycap-2526.json',
  '/de/t8-ck1-trungvuong-2526.json',
  '/de/t8-ck1-chuvanan-2425.json',
  '/de/t8-ck1-lytutrong-2425.json',
  '/de/t8-ck1-ngcongtru-2425.json',
  '/de/t8-ck1-nguyentrai-2425.json',
  '/de/t8-ck1-saonam-2526.json',
  '/de/t8-ck1-luongthevinh-2627.json',
  '/de/t8-ck1-huynhtkhangtk-2526.json',
  '/de/t8-gk2-lytutrong-2526.json',
  '/de/t8-gk2-nguyenhue-2526.json',
  '/de/t8-gk2-quethuan-2526.json',
  '/de/t8-gk2-trungvuong-2526.json',
  '/de/t8-gk2-ngcongtru-2425.json',
  '/de/t8-gk2-nguyentrai-2425.json',
  '/de/t8-gk2-quethuan-2425.json',
  '/de/t8-ck2-nguyenhue-2526.json',
  '/de/t8-ck2-lehongphong-2425.json',
  '/de/t8-ck2-ngcongtru-2425.json',
  '/de/t8-ck2-tranhungdao-2425.json',
  '/de/hinh/ts10-2526-1b.png',
  '/de/hinh/ts10-2526-1c.png',
  '/de/hinh/ts10-2526-3b.png',
  '/de/hinh/ts10-2526-5.png',
  '/de/hinh/ts10-2627-1b.png',
  '/de/hinh/ts10-2627-4a.png',
  '/de/hinh/ts10-2627-4b.png',
  '/de/hinh/ts10-2627-4c.png',
  '/icons/icon.svg',
  '/icons/icon-192.png',
  '/icons/apple-touch-icon.png',
];

self.addEventListener('install', ev => {
  ev.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.add(new Request(PAGE, {cache: 'reload'}));
    await Promise.all(ASSETS.map(async u => {
      const r = await lay(u, {cache: 'reload'});
      if (!r.ok) throw new Error(u + ' ' + r.status);
      await c.put(u, r);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', ev => {
  ev.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('tdc-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', ev => {
  const req = ev.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  const own = url.origin === location.origin;
  if (own && req.mode === 'navigate' && (url.pathname === '/' || url.pathname === '/index.html')) return page(ev);
  if (own && ASSETS.includes(url.pathname)) return asset(ev);
  if ((own || url.origin === KHO) && /^\/vendor\/(mediapipe|tachnen)\//.test(url.pathname)) return may(ev);
  if (own && url.pathname.startsWith('/de/hinh/')) return hinh(ev);
  if (own && url.pathname.startsWith('/ngon-ngu/')) return tieng(ev);
  // Còn lại (api/, chatbot, đăng nhập…) đi thẳng ra mạng, không lưu lại.
});

// Trang chính: ưu tiên bản mới trên mạng; mạng hỏng hoặc quá 4 giây thì dùng bản đã lưu.
function page(ev) {
  const net = fetch(ev.request).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(PAGE, r.clone());
    return r;
  });
  ev.waitUntil(net.catch(() => {}));
  ev.respondWith((async () => {
    const saved = await caches.match(PAGE);
    if (!saved) return net;
    const slow = new Promise(ok => setTimeout(ok, 4000, saved));
    return Promise.race([net.then(r => r.ok ? r : saved, () => saved), slow]);
  })());
}

// Bộ nhận diện khuôn mặt và tách nền của Photobook (gần 60 MB): chỉ lưu khi có em dùng tới, và không tải lại khi web đổi bản.
// Thay tệp trong vendor/mediapipe hoặc vendor/tachnen thì đổi tên kho này.
function may(ev) {
  ev.respondWith((async () => {
    const c = await caches.open('photobook-may-1'), saved = await c.match(ev.request);
    if (saved) return saved;
    const r = await fetch(ev.request);
    if (r.ok) ev.waitUntil(c.put(ev.request, r.clone()).catch(() => {}));
    return r;
  })());
}

// Hình của đề vào 10 các tỉnh: nhiều nên không tải sẵn, em mở đề nào thì mới lưu hình đề đó.
function hinh(ev) {
  ev.respondWith((async () => {
    const c = await caches.open(CACHE), duong = new URL(ev.request.url).pathname, saved = await c.match(duong);
    if (saved) return saved;
    const r = await lay(duong);
    if (r.ok) ev.waitUntil(c.put(duong, r.clone()).catch(() => {}));
    return r;
  })());
}

// Bảng dịch giao diện: em chọn tiếng khác tiếng Việt mới tải. Số bản (?2) đổi thì lấy bản mới, mất mạng thì dùng bản đang có.
function tieng(ev) {
  ev.respondWith((async () => {
    const c = await caches.open(CACHE), u = new URL(ev.request.url), dia = u.pathname + u.search, saved = await c.match(dia);
    if (saved) return saved;
    try {
      const r = await lay(dia);
      if (r.ok) ev.waitUntil(c.put(dia, r.clone()).catch(() => {}));
      return r;
    } catch (e) {
      const cu = await caches.match(u.pathname, {ignoreSearch: true});
      if (cu) return cu;
      throw e;
    }
  })());
}

// Phông chữ, bộ gõ công thức, biểu tượng: dùng bản đã lưu cho nhanh, đồng thời cập nhật ngầm.
// Địa chỉ có số bản (?7) mà chưa lưu đúng số đó thì phải lấy từ mạng, kẻo trang mới chạy với tệp cũ; mất mạng mới dùng tạm bản đang có.
function asset(ev) {
  const u = new URL(ev.request.url);
  const net = (KHO ? lay(u.pathname + u.search) : fetch(ev.request)).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(ev.request, r.clone());
    return r;
  });
  ev.waitUntil(net.catch(() => {}));
  ev.respondWith((async () => {
    const c = await caches.open(CACHE), saved = await c.match(ev.request);
    if (saved) return saved;
    const gan = await c.match(ev.request, {ignoreSearch: true});
    if (!new URL(ev.request.url).search) return gan || net;
    return net.then(r => r.ok ? r : gan || r, e => { if (gan) return gan; throw e; });
  })());
}

// Nhắc ôn bài: máy chủ (api/remind-send.js) gửi tới, hiện thành thông báo trên điện thoại.
self.addEventListener('push', ev => {
  let m = {};
  try { m = ev.data.json(); } catch (e) {}
  ev.waitUntil(self.registration.showNotification(m.title || 'Đến giờ ôn bài rồi!', {
    body: m.body || 'Vào làm một đề với tớ nhé.', icon: '/icons/icon-192.png?v=3', badge: '/icons/badge.png?v=3', tag: 'nhac-on-bai', lang: 'vi',
  }));
});
self.addEventListener('notificationclick', ev => {
  ev.notification.close();
  ev.waitUntil((async () => {
    const [w] = await self.clients.matchAll({type: 'window', includeUncontrolled: true});
    return w ? w.focus() : self.clients.openWindow(PAGE);
  })());
});
