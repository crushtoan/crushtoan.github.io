# Đưa "Thi Điểm Cao" lên mạng, miễn phí hoàn toàn

Bạn cần 4 tài khoản miễn phí: **GitHub** (cất mã và cất bản gốc của trang; học sinh vào ở **crushtoan.web.app**), **Supabase** (đăng nhập + lưu điểm), **Cloudflare** (chatbot AI), **Vercel** (chạy phần máy chủ của chatbot). Không cần thẻ ngân hàng.

**Vì sao cần cả Vercel?** GitHub Pages chỉ hiện được trang tĩnh, không chạy được phần máy chủ giữ khoá AI (thư mục `api`). Nên trang web nằm ở `crushtoan.github.io`, còn chatbot gọi sang máy chủ nhỏ ở `crushtoangithubio.vercel.app`. Cả hai lấy mã từ cùng một kho GitHub, sửa một chỗ là cả hai tự cập nhật.

Trong thư mục này có:

| Tệp | Là gì |
|---|---|
| `index.html` | Toàn bộ giao diện web (đề thi, chấm điểm, Crush, hồ sơ) |
| `de/tsa-1.json` … `de/tsa-5.json` | 5 đề luyện TSA, chỉ tải khi học sinh bấm Làm bài |
| `de/vact-1.json` … `de/vact-6.json` | 6 đề luyện V-ACT (phần Toán học), chỉ tải khi học sinh bấm Làm bài |
| `de/hsa-1.json` … `de/hsa-5.json` | 5 đề luyện HSA (Toán học và xử lí số liệu), chỉ tải khi học sinh bấm Làm bài |
| `de/ck1-10-de1.json`, `de/ck1-11-de1.json`, `de/ck1-12-de1.json` | Đề luyện cuối kì 1 tự soạn đủ cấu trúc, có tự luận (Kiểm tra → Toán 10, 11, 12 → Cuối kì 1 → Bộ đề phủ dạng thi) |
| `de/ct10-…json`, `de/ct11-…json`, `de/ct12-…json` | 52 đề cuối kì 1 chính thức của các trường, thêm 2 mã đề luyện thêm (Kiểm tra → Toán 10, 11, 12 → Cuối kì 1 → Các đề thi chính thức) |
| `de/gk1-10-…json`, `de/gk1-11-…json`, `de/gk1-12-…json` | 42 đề giữa kì 1 chính thức của các trường (17 đề Toán 10, 10 đề Toán 11, 15 đề Toán 12), thêm mã 101 của Toán 11 Trần Phú 2026–2027 làm "Luyện thêm", sửa giống đề cuối kì 1 (Kiểm tra → Toán 10, 11 hoặc 12 → Giữa kì 1 → Các đề thi chính thức) |
| `de/gk2-10-…json`, `de/gk2-11-…json`, `de/gk2-12-…json` | 25 đề giữa kì 2 chính thức của các trường, sửa giống đề cuối kì 1 (Kiểm tra → Toán 10, 11, 12 → Giữa kì 2 → Các đề thi chính thức) |
| `de/ck2-10-…json`, `de/ck2-11-…json`, `de/ck2-12-…json` | 28 đề cuối kì 2 chính thức của các trường, sửa giống đề cuối kì 1 (Kiểm tra → Toán 10, 11, 12 → Cuối kì 2 → Các đề thi chính thức) |
| `de/gk1-<trường>-<năm>.json`, `de/ck1-…`, `de/gk2-…`, `de/ck2-…` | 79 đề Toán 9 các trường: 24 giữa kì 1, 27 cuối kì 1, 15 giữa kì 2, 13 cuối kì 2 (Kiểm tra → Toán 9). Cách làm khác lớp 10, 11, 12, xem mục "Đề Toán 6 đến 9" |
| `de/t6-…json`, `de/t7-…json`, `de/t8-…json` | 128 đề Toán 6, 7, 8 các trường (Toán 6: 11 giữa kì 1, 17 cuối kì 1, 9 giữa kì 2, 4 cuối kì 2; Toán 7: 13 giữa kì 1, 14 cuối kì 1, 11 giữa kì 2, 5 cuối kì 2; Toán 8: 14 giữa kì 1, 19 cuối kì 1, 7 giữa kì 2, 4 cuối kì 2). Cùng cách làm với đề Toán 9 |
| `de/tn2025.json`, `de/tn2026.json`, `de/tn2026-l2.json` | 3 đề tốt nghiệp THPT chính thức (Kỳ thi → THPT → Đề chính thức các năm) |
| `de/nghi-le-1.json` … `de/nghi-le-5.json` | 5 ngày nghỉ lễ cùng Toán, lớp 12 (Kỳ thi → THPT → 5 ngày nghỉ lễ cùng Toán). Mật mã ngày trước mở khoá ngày sau (tìm "Mật mã 5 ngày nghỉ lễ" trong `index.html`). Đổi đáp số câu trả lời ngắn thì mật mã phải giữ nguyên chữ |
| `de/thpt-de1.json` | Đề luyện tốt nghiệp THPT tự soạn, 22 câu, 90 phút (Kỳ thi → THPT → Đề tự luyện → Đề luyện theo cấu trúc BGD) |
| `de/thpt-moi-1.json`, `de/thpt-moi-2.json`, `de/tsa-dm-1.json`, `de/hsa-dm-1.json`, `de/vact-dm-1.json` | 5 đề dạng mới tự soạn, đủ số câu theo cấu trúc từng kì thi (THPT nằm ở mục Đề luyện theo cấu trúc BGD, ba đề kia nằm cuối mục HSA, V-ACT, TSA) |
| `de/tsa-t1-1.json` … `de/vact-t1-5.json` | Đề mới mỗi thứ 6 trong tháng 1/2027, mỗi tuần 5 đề TSA, 5 đề HSA, 5 đề V-ACT tự soạn (`t1` là tuần 1, tên đề đánh số nối tiếp đề luyện đã có). Thêm tuần: sửa `TUAN_DGNL` trong `index.html` và ghi 15 tệp vào `ASSETS` trong `sw.js` |
| `de/ts10-….json`, `de/hinh/` | Đề vào 10 Đà Nẵng và các tỉnh (chỉ phần đề) và hình vẽ |
| `scripts/nhap-ts10.mjs` | Kiểm và đưa đề vào 10 mới vào web |
| `api/_cham/ts10-….json` | Lời giải và thang điểm của đề vào 10, dùng để AI chấm. Học sinh chỉ thấy sau khi nộp bài |
| `api/cham.js` | Máy chủ nhận ảnh bài làm, nhờ AI chấm từng bước |
| `api/_ai.js` | Phần gọi AI dùng chung cho Crush và chấm bài |
| `api/chat.js` | Máy chủ nhỏ gọi AI trên Cloudflare. Khoá AI nằm ở đây, trình duyệt không thấy được |
| `api/_kien-thuc.js` | Tự nhận kì 1, kì 2 theo ngày và chọn thẻ phương pháp cho Crush |
| `the-phuong-phap/` | Thẻ phương pháp: cách giải từng dạng theo khối, kì |
| `api/bao-loi.js` | Nhận lời báo lỗi đề của học sinh, lưu vào Supabase và gửi thư cho thầy |
| `api/config.js` | Báo cho trang web biết đã bật đăng nhập và AI chưa |
| `api/_supabase.js` | Địa chỉ và khoá công khai của kho Supabase |
| `api/_cors.js` | Cho phép trang ở crushtoan.web.app và crushtoan.github.io gọi máy chủ Vercel |
| `scripts/dua-len-web-app.mjs`, `.github/workflows/web-app.yml` | Tự chép trang web sang crushtoan.web.app mỗi lần sửa |
| `supabase-setup.sql` | Đoạn lệnh tạo bảng hồ sơ, bảng điểm và quyền xem, dán vào Supabase một lần |
| `manifest.webmanifest`, `sw.js`, `icons/`, `vendor/` | Giúp cài web như app và mở được khi mất mạng (biểu tượng, phông chữ, bộ hiện công thức). Để nguyên |
| `api/remind.js`, `api/remind-send.js`, `api/_push.js`, `vercel.json` | Thông báo nhắc ôn bài mỗi ngày |
| `package.json`, `package-lock.json` | Tệp kĩ thuật, để nguyên |

> Bạn không cần sửa chữ nào trong mã. Mọi khoá bí mật chỉ dán vào trang cài đặt của Vercel (bước 4).

---

## Bước 1. Đưa mã lên kho crushtoan.github.io

Nếu Claude đã có quyền vào kho thì Claude đẩy mã giúp, bạn bỏ qua mục 1–2 dưới đây.

1. Vào kho `github.com/crushtoan/crushtoan.github.io` → **Add file → Upload files**.
2. Giải nén tệp zip, **kéo tất cả tệp và thư mục `api`** (không kéo thư mục cha) vào ô tải lên → **Commit changes**.
3. Vào **Settings → Pages**: mục *Source* chọn **Deploy from a branch**, *Branch* chọn **main** và **/ (root)** → **Save**. Khoảng 1–2 phút sau mở `https://crushtoan.github.io` là thấy web (lúc này chưa có đăng nhập và AI, làm tiếp các bước dưới).

> Kho `*.github.io` miễn phí phải để **Public**, ai cũng xem được mã. Không sao, vì trong mã không có khoá bí mật nào; khoá chỉ nằm trên Vercel.

## Bước 2. Supabase (đăng nhập + lưu điểm)

1. Vào **supabase.com** → **Start your project** → đăng nhập bằng GitHub cho nhanh.
2. **New project**: đặt tên `crushtoan`, tự đặt một mật khẩu cơ sở dữ liệu (lưu lại), **Region: Southeast Asia (Singapore)** cho nhanh ở Việt Nam, gói **Free**. Bấm **Create** và đợi 1–2 phút.
3. Menu trái → **SQL Editor** → mở tệp `supabase-setup.sql`, chép toàn bộ, dán vào, bấm **Run**. Thấy "Success" là xong.
4. Menu trái → **Authentication** → **Sign In / Providers → Email**: **tắt "Confirm email"** rồi **Save**.
   *Lí do: gói miễn phí không gửi thư cho học sinh được, tắt đi thì các em đăng kí xong dùng được ngay.*
5. **Authentication → Rate Limits**: tăng số lượt **đăng kí** (sign-ups) từ 30 lên **150** mỗi 5 phút. *Lí do: giới hạn này tính theo mạng, cả lớp chung một wifi đăng kí cùng lúc sẽ bị chặn.*
6. Bấm nút **Connect** ở trên cùng (hoặc **Project Settings → API Keys**), chép lại 2 thứ:
   - **Project URL**, dạng `https://abcxyz.supabase.co`
   - **Publishable key** (bắt đầu bằng `sb_publishable_…`; nếu chỉ thấy **anon key** thì lấy cái đó)
   - ⚠️ **KHÔNG** dùng `secret` hay `service_role` key.
7. Gửi 2 thứ đó cho Claude để điền vào `api/_supabase.js` (hai giá trị này công khai được), hoặc tự đặt biến `SUPABASE_URL`, `SUPABASE_ANON_KEY` trên Vercel rồi Redeploy.

## Bước 3. Khoá AI Cloudflare (miễn phí)

1. Vào **dash.cloudflare.com/sign-up**, tạo tài khoản. Giữ gói **Free**, không cần mua thêm gì.
2. Ở thanh bên trái, mở trang **Workers AI** → bấm **Use REST API**.
3. Bấm **Create a Workers AI API Token** → **Create API Token** → **Copy API Token**. Đây là khoá, giữ kín, đừng gửi cho ai và đừng dán vào mã.
4. Cũng ở trang đó, chép **Account ID** (mục "Get Account ID").

> Gói miễn phí cho 10.000 "neuron" mỗi ngày, ước tính khoảng 200 câu hỏi. Hết lượt thì AI dừng chứ không trừ tiền, Crush tự chuyển sang lời giảng soạn sẵn, 7 giờ sáng hôm sau lại hỏi được tiếp. Cloudflare cam kết không dùng nội dung hỏi để huấn luyện AI, nhưng vẫn nên nhắc học sinh không gõ thông tin cá nhân vào chat.
>
> Không dùng Gemini API: [điều khoản của Gemini](https://ai.google.dev/gemini-api/terms) cấm ứng dụng mà người dưới 18 tuổi có thể dùng.

### Bước 3b. Thêm khoá Groq (miễn phí, nên có)

Có khoá này thì gặp bài phải tính toán, Crush hỏi các mẫu AI lớn hơn của Groq trước, nhanh hơn và có thêm lượt mỗi ngày. Không có khoá thì Crush vẫn chạy bằng Cloudflare như thường.

1. Vào **console.groq.com**, đăng nhập (chủ tài khoản phải từ 18 tuổi), giữ gói **Free**.
2. Mở **API Keys** → **Create API Key** → chép khoá. Đừng gửi cho ai, đừng dán vào mã.
3. Nên bật **Zero Data Retention** trong **Settings → Data Controls**.
4. Trên Vercel: **Settings → Environment Variables**, thêm `GROQ_API_KEY`, rồi **Deployments → … → Redeploy**.

> Groq cho phép ứng dụng có người dùng dưới 18 tuổi, nhưng [điều khoản của họ](https://console.groq.com/docs/legal/services-agreement) giao cho chủ web tự chịu trách nhiệm tuân thủ luật về trẻ vị thành niên. Groq chỉ dùng cho chat, không dùng để chấm ảnh bài làm.

## Bước 4. Vercel (máy chủ cho chatbot)

1. Vào **vercel.com** → **Sign Up** → chọn gói **Hobby** (miễn phí) → **Continue with GitHub**, đăng nhập bằng tài khoản GitHub có kho `crushtoan.github.io`.
2. Bấm **Add New… → Project**, tìm kho `crushtoan.github.io` → **Import** (nếu không thấy, bấm "Adjust GitHub App Permissions" để cho Vercel xem kho).
3. Ở ô **Project Name**, gõ đúng **`crushtoan`** (để có địa chỉ `crushtoangithubio.vercel.app`).
4. Mở mục **Environment Variables**, thêm các dòng sau (Key bên trái, Value bên phải):

   | Key | Value |
   |---|---|
   | `CLOUDFLARE_ACCOUNT_ID` | Account ID ở bước 3 |
   | `CLOUDFLARE_API_TOKEN` | API Token ở bước 3 |
   | `GROQ_API_KEY` | Khoá Groq ở bước 3b (không bắt buộc) |

5. Bấm **Deploy**. Xong, mở **Settings → Domains** của dự án xem địa chỉ có đúng là `crushtoangithubio.vercel.app` không.
   ⚠️ Nếu Vercel đặt tên khác (ví dụ `crushtoan-abc.vercel.app` vì tên bị trùng), báo Claude để sửa một dòng trong `index.html`.

> Web cũng chạy đầy đủ ở `crushtoangithubio.vercel.app`, nhưng địa chỉ chính để gửi học sinh là `crushtoan.web.app`.

## Bước 5. Thử ngay

1. Mở `https://crushtoan.web.app` trên điện thoại.
2. Vào tab **Hồ sơ** → **Tạo tài khoản** → điền họ tên, lớp, email, mật khẩu.
3. Làm một đề, nộp bài, bấm vào câu sai → Crush phải ghi "dùng AI để trả lời".
4. Vào Supabase → **Table Editor → results**: thấy điểm vừa làm là thành công.

---

## Tài khoản học sinh và danh sách cho thầy cô

Đăng nhập là **tuỳ chọn**: không có tài khoản vẫn làm đề và hỏi Crush được. Điểm của các em này gửi về cho thầy cô kèm một mã máy ngẫu nhiên, không có tên.

**Làm tài khoản giáo viên** (một lần):
1. Trên web, vào **Hồ sơ → Tạo tài khoản**, điền email của thầy cô.
2. Supabase → **SQL Editor**, chạy: `select lam_giao_vien('email-cua-thay@gmail.com');`
3. Mở lại web, vào **Hồ sơ → Danh sách học sinh**.

Ở đó thầy cô xem được em nào vào học, vào lần cuối lúc nào, điểm từng đề, phần còn yếu; lọc theo lớp, theo tỉnh; tải về Excel; đặt lại mật khẩu cho em quên; xoá tài khoản khi em hoặc phụ huynh yêu cầu. Học sinh chỉ xem được của mình.

**Khách không đăng nhập** nằm ở cuối trang, mỗi máy là một khách (ví dụ "Khách 7F3A"). Một em dùng hai máy thì thành hai khách. Khi em tạo tài khoản, bài trên máy đó chuyển sang tên em và mục khách tự mất. Mỗi máy gửi tối đa 60 bài/ngày, cả web tối đa 3.000 bài/ngày.

Kho đã tạo từ trước phải chạy thêm phần cuối của `supabase-setup.sql` (từ dòng "Điểm tự luận tự chấm và điểm của khách không đăng nhập") thì mới có hai loại điểm này. Chưa chạy thì web vẫn dùng bình thường.

- **Lưu những gì**: họ tên, lớp, trường (nếu ghi), tỉnh hoặc thành phố, email, lần vào gần nhất, điểm, các câu trả lời trong bài đã nộp. Không lưu số điện thoại, địa chỉ nhà. Khi đăng kí, em phải xác nhận mình và bố mẹ đồng ý.
- **Em quên mật khẩu**: web chưa gửi thư lấy lại được, thầy cô bấm tên em → **Đặt lại mật khẩu** rồi gửi mật khẩu mới cho em.
- **Bỏ quyền giáo viên**: Supabase → **Table Editor → teachers**, xoá dòng đó.
- **Sao lưu**: gói miễn phí không tự sao lưu, nên thỉnh thoảng bấm "Tải danh sách về Excel".
- Điểm do máy học sinh chấm rồi gửi lên. Em rành kĩ thuật có thể gửi điểm giả, nên đừng dùng để lấy điểm chính thức.

## Học sinh báo lỗi đề

Sau khi nộp bài, dưới mỗi câu có nút **Báo lỗi câu này**, cuối trang có nút **Báo lỗi cho thầy**. Học sinh không cần đăng nhập. Lời báo đi hai đường:

- **Trên web**: **Hồ sơ → Học sinh báo lỗi đề** (hoặc `/?muc=bao-loi`), gom theo từng câu, xem được đề, đáp án, lời giải rồi bấm **Đã xử lí**. Kho đã tạo từ trước phải chạy thêm phần cuối của `supabase-setup.sql`, từ dòng "Học sinh báo lỗi đề".
- **Qua email** (không bắt buộc), nhờ Resend miễn phí:
  1. Vào **resend.com**, tạo tài khoản bằng **chính email muốn nhận thư**. Chưa có tên miền riêng thì Resend chỉ gửi được tới email này.
  2. Mở **API Keys → Create API Key**, quyền **Sending access**, chép khoá.
  3. Vercel → **Settings → Environment Variables**, thêm `RESEND_API_KEY` (khoá vừa chép) và `MAIL_BAO_LOI` (email nhận thư), rồi **Deployments → … → Redeploy**.
  4. Thư đầu tiên có thể rơi vào Spam, bấm "Không phải thư rác".

Địa chỉ email chỉ nằm trong biến trên Vercel, học sinh không thấy. **Đừng ghi email vào mã**, vì kho này ai cũng xem được. Thư không ghi tên học sinh, xem tên trên web. Mỗi người gửi tối đa 30 lời báo mỗi ngày; quá 80 lời báo một ngày thì web thôi gửi thư, chỉ lưu vào kho.

## Điểm của đề có tự luận và xem lại bài làm

- **Nộp bài xong** chỉ có điểm trắc nghiệm theo thang của đề, ví dụ 5,5/7, không quy về thang 10. Em tự chấm tự luận rồi bấm **Chấm xong, xem điểm tổng** thì mới có điểm trên thang 10. Danh sách học sinh và tệp Excel cũng tính như vậy: bài chưa tự chấm xong không tính vào cao nhất, trung bình.
- Trong kho, cột `score` vẫn là điểm máy chấm quy về thang 10 (để bài cũ và bài mới giống nhau); web đổi lại theo thang của đề khi hiện. Đừng đọc thẳng cột này làm điểm của em.
- **Xem lại bài làm**: ở Kỳ thi, mục Đề thi em đã làm, và ở Hồ sơ, mục Lịch sử làm bài. Có câu trả lời của em, đáp án, lời giải và phần tự luận đã tích. Bài nộp trước ngày có tính năng này không lưu câu trả lời nên chỉ còn điểm và phần tự luận.
- Em có tài khoản đổi máy vẫn xem lại được, sau khi kho chạy đoạn cuối của `supabase-setup.sql` (từ dòng "Bài làm để học sinh xem lại"). Chưa chạy thì bài làm chỉ nằm trên máy đã làm; chạy xong thì web tự gửi nốt lên.
- Đề vào 10 nộp ảnh: chỉ giữ lần làm gần nhất, trên máy của em.

## Bản điện thoại và bản máy tính

Cùng một địa chỉ, web tự chọn theo bề rộng cửa sổ: từ 1000px trở lên là bản máy tính, hẹp hơn là bản điện thoại. Toàn bộ kiểu dáng của bản máy tính nằm trong mục "Màn hình lớn" ở cuối phần `<style>` của `index.html`. Sửa ở đó thì bản điện thoại không bị ảnh hưởng. Thêm đề mới không cần làm gì riêng cho máy tính.

## Cài như app trên điện thoại

Học sinh mở `https://crushtoan.web.app`, bấm **Cài** ở thẻ "Cài app vào điện thoại" (Bảng tin hoặc Hồ sơ).

- **Android (Chrome)**: hiện hộp cài đặt, bấm đồng ý là xong.
- **iPhone (Safari)**: Apple không cho cài bằng một nút, nên trang hiện 3 bước: **Chia sẻ → Thêm vào MH chính → Thêm**.
- **Mở từ Zalo, Facebook, Messenger**: phải mở lại bằng Chrome hoặc Safari rồi mới cài được, trang có hướng dẫn.
- **Mất mạng** vẫn mở app, làm đề, chấm điểm và xem lời giải soạn sẵn được. Crush AI cần có mạng.
- **Sửa đề trong `index.html`** thì app tự lấy bản mới ở lần mở sau khi có mạng, không ai phải cài lại.
- **Trên iPhone**, app và Safari lưu dữ liệu riêng: điểm đã làm trong Safari không hiện trong app nếu em chưa đăng nhập.

## Nhắc ôn bài mỗi ngày

Học sinh bấm **chuông** ở trên cùng (hoặc thẻ "Nhắc ôn bài mỗi ngày" trong Hồ sơ), chọn giờ, bấm **Bật nhắc**, đồng ý cho gửi thông báo. Máy hiện ngay một thông báo "Đã bật nhắc ôn bài" là được.

- **Android**: dùng được ngay trong Chrome, không bắt buộc cài app. **iPhone**: cần iOS 16.4 trở lên và phải mở từ app đã thêm vào màn hình chính.
- Thông báo đến trong khoảng 15 phút sau giờ đã chọn. Hôm nào đã làm đề trên máy đó thì không nhắc.
- Bạn không phải cài thêm gì: lịch nhắc nằm trong **Vercel Schedules** (bản thử nghiệm của Vercel, miễn phí).
- **Tối đa 150 máy** bật nhắc cùng lúc, vì gói miễn phí cho 5.000 lần chạy lịch mỗi tháng. Xem số máy đang bật: `https://crushtoangithubio.vercel.app/api/remind`.
- Khoá gửi thông báo được tính từ `VAPID_SECRET`, hoặc từ `GEMINI_API_KEY` cũ nếu chưa đặt `VAPID_SECRET`. Vì vậy **đừng xoá `GEMINI_API_KEY`** trên Vercel dù Crush không còn dùng Gemini. Xoá hoặc đổi biến này thì mỗi máy phải mở app lại một lần mới nhận nhắc tiếp (app tự đăng kí lại).
- Sửa câu nhắc: phần `TEXTS` trong `api/remind-send.js`.

## Đề vào 10, AI chấm ảnh bài làm

Nằm ở **Kỳ thi → Tuyển sinh 10 → Đề chính thức các năm**: Đà Nẵng ở trên cùng, bên dưới là mục **Các tỉnh, thành phố khác**, em chọn năm học rồi chọn tỉnh (web nhớ tỉnh em chọn). Năm học và danh sách tỉnh tự lấy từ `TS10_TINH` trong `index.html`. Học sinh xem cả đề, làm ra giấy trong 120 phút, chụp ảnh từng câu (tối đa 3 ảnh mỗi câu) rồi nộp. AI chấm từng bước theo thang điểm, máy chủ tự cộng điểm.

- **AI có thể đọc nhầm hoặc chấm lệch.** Trang kết quả có mục "AI đọc được gì trong ảnh" để em so lại, và nút chụp lại để chấm lại từng câu. Đừng dùng để lấy điểm chính thức.
- **Dấu ⇔, ⇒**: chỉ nhắc, không trừ điểm. Lời dặn cho AI nằm trong hàm `loiDan` của `api/cham.js`.
- **Sửa thang điểm**: `api/_cham/ts10-….json`, mỗi bước có `y` (ý), `d` (điểm), `nd` (nội dung). Tổng `d` của một câu phải bằng `diem` của câu đó trong `de/ts10-….json`. Sửa tệp trong `de/` thì tăng `VERSION` trong `sw.js`.
- **Lượt AI**: chung 10.000 neuron mỗi ngày với Crush. Ước tính (chưa đo) một đề tốn khoảng 250–300 neuron, tức chừng 30 đề mỗi ngày nếu không ai hỏi Crush. Hết lượt thì ảnh vẫn giữ trên máy em, sau 7 giờ sáng hôm sau bấm Chấm tiếp.
- **Phần trắc nghiệm** (đề tỉnh nào có): em bấm chọn trên trang, máy chủ chấm theo đáp án, không tốn lượt AI, không làm tròn điểm. Trong `de/…json` là phần tử có `loai: "tn"` và mảng `tn`, mỗi câu có `so`, `d` (điểm), `kieu` (`chon`, `dungsai`, `ngan`), `hoi`, `chon`, có thể thêm `dan` (dữ kiện chung). Câu đúng sai ghi thêm `thang`: 5 số điểm khi đúng 0 đến 4 ý. Đáp án là `dap` ở bước cùng thứ tự trong `api/_cham/…json`: `"B"`, `"Đ S Đ S"`, hoặc đáp số như `"2,5"` (đáp số khác cũng được nhận thì ghi vào `dapKhac`). Hết giờ thì phần này khoá, chỉ còn thêm ảnh tự luận.
- **Đề chính thức giữ đúng y bản gốc**, kể cả chỗ gốc in sai chính tả: đừng tự sửa chữ trong `de`, `hoi`, `chon`, `phan`. Mỗi phần tử của `cau` có thể thêm: `phan` (tiêu đề phần in trong đề, hiện phía trên câu), `ghiChu` (mảng lời của người soạn, web hiện tách ra và ghi rõ là không có trong đề), `diemDeXuat: true` (đề không in điểm câu này), `nhanCau: ""` (câu trắc nghiệm đánh số "1.", không có chữ "Câu").
- **Thêm đề tỉnh mới**: để đề vào một thư mục (`de/`, `de/hinh/`, `api/_cham/`, `index.json`), chạy `node scripts/nhap-ts10.mjs <thư mục>` để kiểm tổng điểm, công thức, hình, đáp án, kí hiệu cấp 3; thêm `--chep` để chép vào web. Lệnh in sẵn một dòng cho `TS10_TINH` trong `index.html` và một dòng cho `ASSETS` trong `sw.js`; dán vào rồi tăng `VERSION`. Trong `index.json`, `ghiChuBarem` là câu nói rõ thang điểm nào của Sở, thang điểm nào là đề xuất; câu này hiện cho học sinh lúc làm bài và lúc xem kết quả.
- **Đề vào 10 của các trường phải ghi rõ loại đề** (thầy quy định 1/1/2027): trong `index.json` ghi `truong` và `loaiDe` là `"thi-thu"`, `"de-nghi"`, `"de-xuat"`, `"tham-khao"` (đề in "ĐỀ THAM KHẢO") hoặc `"chinh-thuc"` (đề của trường in "ĐỀ CHÍNH THỨC"), đúng chữ in trên đề gốc; thiếu thì lệnh báo lỗi, không chép. Đề chính thức của Sở không ghi `truong`, còn `loaiDe` ghi `"chinh-thuc"` hoặc bỏ trống. Dòng in ra dán vào `TS10_TRUONG`. Web tự đặt tên "Đề thi thử vào 10 – THCS … 2026–2027", ghi thêm "Không phải đề chính thức của Sở", và bày ở **Tuyển sinh 10 → Đề tự luyện**, tách với đề của Sở.
- Đề vào 10 của trường được in tổng điểm khác 10 (hiện có PT Hermann Gmeiner 9 điểm, THCS Ông Ích Đường 10,5 điểm): giữ nguyên theo đề, lệnh nhập chỉ nhắc xem lại. Trang kết quả hiện điểm trên tổng của đề kèm dòng quy về thang 10; điểm lưu vào lịch sử là điểm đã quy. `luuY` của đề trường được để trống, khi đó web ẩn khối lưu ý.
- Ảnh chỉ gửi tới AI để chấm, web không lưu. Kho mã công khai nên người rành kĩ thuật vẫn tìm được tệp lời giải.

## Đề Toán 6 đến 9 các trường

Nằm ở **Kỳ thi → Kiểm tra → THCS**. Mã đề Toán 6, 7, 8 có `t6-`, `t7-`, `t8-` ở đầu (`t7-ck1-leloi-2526`), đề Toán 9 không có. Cả đề hiện trên một trang như đề vào 10, học sinh bấm chọn phần trắc nghiệm, làm tự luận ra giấy, nộp bài rồi mở lời giải và **tự tích từng bước**. Không nộp ảnh, không tốn lượt AI.

- **Thang điểm**: dòng nhỏ dưới tên đề ghi "Thang điểm của trường" hoặc "Thang điểm web đề xuất", lúc làm bài và lúc xem kết quả có câu nói rõ hơn (khoá `ghi` trong tệp đề).
- **Một tệp cho mỗi đề**: đề, đáp án, lời giải, điểm từng bước nằm chung trong `de/<mã>.json`, khoá `giai` của từng câu. Các khoá còn lại giống đề vào 10 (xem mục trên). Khác ở chỗ câu đúng sai được có từ 1 đến 4 ý (`thang` có số ý + 1 số), và câu trả lời ngắn có `chu: true` thì nhận chữ như "IAD", "10π cm²", không phân biệt hoa thường, dấu cách, đơn vị. Đáp án là công thức thì viết LaTeX như trong đề, máy tự nhận các cách gõ như `3√5/10`, `3căn5/10`, `x>=-2`, `-2≤x`; ô trả lời có sẵn nút √ ∛ ≥ ≤. Cách viết khác hẳn thì thêm vào `dapKhac`.
- **Phần đề giữ nguyên văn**, lời của người soạn chỉ để ở `ghiChu`. Ghi chú nào nhắc tới đáp án thì để ở `ghiChuSau` hoặc cuối lời giải của câu, để học sinh chỉ thấy sau khi nộp; lệnh nhập đề tự tách.
- **Thêm đề mới**: `node scripts/nhap-ts10.mjs <thư mục> --thcs` để kiểm (`--toan9` cũng vậy), thêm `--chep` để chép, `--chi=mã1,mã2` nếu chỉ lấy vài đề. Dán dòng in ra vào danh sách Toán 6 đến 9 trong `index.html` và vào `ASSETS` trong `sw.js`, rồi tăng `VERSION`, rồi chạy `node scripts/dem-cau.mjs --ghi`.
- **Đề in lỗi, hai phương án cùng đúng**: câu chọn cũng nhận `dapKhac`, ví dụ `"dap": "A", "dapKhac": ["C"]`. Ý không có điểm trong thang của trường thì bước ghi `d: 0`, câu phải có `ghiChu`; web hiện lời giải, không có ô tích.

## Đề thi học sinh giỏi

Nằm ở **Kỳ thi → Thi HSG**, chia theo lớp (lấy từ mã đề: `hsg9-danang-2526`). Cách làm bài giống đề Toán 9: cả đề trên một trang, học sinh tự chấm tự luận theo lời giải, không tốn lượt AI.

- **Thêm đề**: cùng định dạng và cùng lệnh với đề Toán 9 (`--toan9`), tổng điểm 10. Trong `index.json`: `truong` là nơi ra đề (ví dụ `Đà Nẵng`), `cap` là `trường`, `phường, xã`, `quận, huyện`, `thành phố`, `tỉnh` hoặc `quốc gia`, `nguonBarem` là `Ban tổ chức` hoặc `Đề xuất`, `loaiDe` như đề vào 10. Dòng in ra dán vào `DE_HSG` trong `index.html` và `ASSETS` trong `sw.js`, tăng `VERSION`, chạy `node scripts/dem-cau.mjs --ghi`.
- **Đề HSG chỉ có trắc nghiệm** (Toán 12, mã `hsg12-…`): web tự ẩn phần tự luận. Ghi chú chỉ nên đọc sau khi nộp thì để ở `ghiChuSau` của câu.

## Thẻ phương pháp cho Crush

Crush tự nhận kì theo ngày học sinh hỏi (giờ Việt Nam), lặp lại mỗi năm học, rồi chỉ giải bằng kiến thức đã học:

- **Từ 1/6 đến hết 20/1 năm sau**: kì 1 (hè nhiều em học trước kì 1 của lớp sắp lên). **Từ 21/1 đến hết 31/5**: kì 2, gồm cả kì 1 đã học. Muốn đổi mốc thì sửa `DAU_KI_1`, `HET_KI_1` trong `api/_kien-thuc.js`.
- **Ôn thi tốt nghiệp trong tháng 6**: em nào đã chọn lớp 12 từ trước, hoặc nhắc tới thi tốt nghiệp, ĐGNL trong câu hỏi, thì Crush dùng kiến thức cả lớp 12.
- Học sinh ghi rõ "kì 1", "kì 2" hoặc "lớp 11" trong câu hỏi thì Crush theo lời học sinh. Xem lại câu trong đề Cuối kì 1 thì Crush luôn dùng kiến thức kì 1.
- **Khối lớp**: học sinh chọn một lần ở đầu khung chat, sang tháng 6 tự lên lớp.

Cách giải từng dạng nằm trong thư mục `the-phuong-phap/`, tệp `.md` nào cũng được đọc. Mỗi thẻ viết như sau:

```
### Tên dạng
- Khối, kì, chương: Toán 10, kì 1, chương 4
- Nhận ra khi đề có: cụm từ 1; cụm từ 2; cụm từ 3
- Kiến thức được dùng: ...
- Cách giải: ...
- Không dùng: ...
- Bài mẫu: ...
- Lỗi hay gặp: ...
```

- Các cụm ở **Nhận ra khi đề có** cách nhau bằng dấu chấm phẩy. Crush dựa vào đây để chọn thẻ, mỗi câu hỏi tối đa 2 thẻ.
- Một dạng có cách giải khác nhau ở hai kì thì viết hai thẻ **cùng tên dạng**, khác dòng **Khối, kì, chương**.
- Thẻ còn chữ "CẦN THẦY KIỂM TRA" hoặc thiếu mục chính thì Crush chưa dùng.
- Mỗi thẻ tối đa khoảng 2.000 kí tự, phần dư bị cắt.

## Hay gặp

- **Chat ghi "đang dùng lời giảng soạn sẵn" ** → kiểm tra lại `CLOUDFLARE_ACCOUNT_ID` và `CLOUDFLARE_API_TOKEN` trên Vercel. Sửa biến xong phải vào **Deployments → … → Redeploy** thì mới có hiệu lực.
- **Không thấy ô đăng nhập ở tab Hồ sơ** → kiểm tra 2 giá trị trong `api/_supabase.js` (hoặc biến `SUPABASE_URL`, `SUPABASE_ANON_KEY` trên Vercel).
- **Đăng kí báo "Tài khoản chưa được kích hoạt"** → chưa tắt "Confirm email" (bước 2.4).
- **Supabase báo dự án bị tạm dừng (paused)** → gói miễn phí tự tạm dừng nếu 7 ngày không ai dùng. Vào Supabase bấm **Restore** là chạy lại, dữ liệu vẫn còn.
- **Muốn đổi đề / thêm câu hỏi** → câu hỏi của mỗi đề nằm trong tệp riêng ở thư mục `de/` (xem bảng tệp ở trên). Sửa trên GitHub (bấm tệp → biểu tượng bút chì → Commit), Vercel tự cập nhật web sau khoảng 1 phút.
- **Số câu của đề luôn ghi tổng, kể cả tự luận** (thầy quy định 1/1/2027), ví dụ `22 câu (18 câu TN + 4 câu TL)`. Thêm hay sửa đề xong thì chạy `node scripts/dem-cau.mjs --ghi`: lệnh đếm câu tự luận trong từng tệp đề, viết bảng `SO_TL` trong `index.html` và báo lỗi nếu số câu khai lệch với tệp đề. Trong mã, chỗ nào hiện số câu thì dùng `chuCau(e)`.
- **Đề tự soạn phải đủ cấu trúc kì thi** (thầy yêu cầu 1/1/2027; số câu dưới đây tra theo cấu trúc các kì thi lúc đó): THPT 12 + 4 + 6 câu, 90 phút; TSA 40 câu, 60 phút; HSA 35 + 15 câu, 75 phút; V-ACT Toán 30 câu; cuối kì 12 + 2 + 4 câu và tự luận, 90 phút. 4 đề mẫu thiếu câu (THPT QG số 1, Cuối kì 1 Toán 10, 11, 12) đã gỡ; tên đề giữ trong `DE_GO` của `index.html` để điểm cũ vẫn hiện.
- **Muốn thêm đề vào thư mục Kiểm tra** → đề tự vào đúng thư mục theo các ô ghi ở đầu đề: `kind:'gk'` (giữa kì) hoặc `kind:'ck'` (cuối kì), `grade:10` (lớp), `ki:1` (học kì). Đề giữa kì không ghi gì thêm thì nằm ở "Đề luyện", đề cuối kì nằm ở "Bộ đề phủ dạng thi"; muốn nằm ở "Các đề thi chính thức" thì ghi thêm `bo:'ct'`.
- **Năm học của đề giữa kì, cuối kì** → chỉ đưa đề các trường từ năm học 2024–2025 trở đi, và chỉ đề khớp sách Kết nối tri thức (xem mục lục SGK 3 khối, mỗi khối 2 tập, trước khi chọn). 15 đề trước năm học 2024–2025 đã gỡ ngày 1/1/2027; tên và điểm tự luận còn ở `DE_GO` trong `index.html` để điểm học sinh đã làm vẫn hiện đúng, đừng xoá.
- **Lọc đề chính thức** → mục có từ 6 đề trở lên tự hiện ô tìm tên trường và các nút năm học. Nút năm học lấy từ cuối tên đề (`… 2026–2027`), tên trường và tỉnh lấy từ phần sau dấu `·` ở dòng phụ, nên thêm đề đúng kiểu cũ là tự lọc được.
- **Gộp mã đề khác của cùng một đề** → ghi mã đề chính ở cuối dòng khai báo của đề phụ (sau số câu máy chấm), ví dụ `…, 1.5, 19, 'ct12-pct-2627']`. Đề phụ không thành dòng riêng mà hiện nút "Luyện thêm mã …" trong dòng đề chính, điểm lưu riêng. Tên đề phụ có `(mã 223)` đứng trước năm học.
- **Muốn sửa danh sách dạng toán đã ra của HSA, V-ACT, TSA** → tìm `DANG_TOAN` trong `index.html`. Chỉ ghi tên dạng kèm nguồn, không chép câu hỏi. Mỗi nguồn là `[tên, loại, link]`, loại `mh` là đề minh họa do đơn vị tổ chức thi công bố, `nl` là bản thí sinh nhớ lại (bản nhớ lại thì bỏ trống link). Mỗi dạng là `[tên dạng, [số thứ tự nguồn], 1]`, số 1 cuối là dạng hay gặp, theo quy tắc ghi ở `hay`. Web không đăng đề chính thức, đề mẫu hay đề thí sinh nhớ lại của ba kỳ thi này.
- **Muốn sửa đề chính thức cuối kì 1** → mỗi đề là một tệp `de/ct….json`; `a` là đáp án đúng (câu trắc nghiệm tính từ 0: 0 là A, 1 là B…). Phần `tuLuan` là câu tự luận, học sinh tự chấm sau khi nộp bài. Mỗi ý có `steps` (các bước giải) và `cham` (điểm của từng bước, viết theo đúng thứ tự). Ví dụ `"cham": [0.25, 0, 0.25]` là hai ô tích 0,25 điểm: ô đầu là bước 1, ô sau gộp bước 2 và 3. Số cuối phải lớn hơn 0. Thang điểm của đề ghi ở `diem`, ví dụ `{"tn":4,"ds":2,"tln":2,"tl":2}`: web lấy điểm cả phần chia đều cho số câu của phần đó. Trường cho điểm từng ý Đúng/Sai khác quy định của Bộ thì ghi thêm `dsTyLe` trong `diem`, gồm 5 số ứng với đúng 0, 1, 2, 3, 4 ý (Bộ là `[0,0.1,0.25,0.5,1]`). Câu nào có điểm khác các câu cùng phần thì ghi `"diem": số điểm` ở từng câu của phần đó. Sửa xong cũng phải tăng `VERSION` trong `sw.js`. Đề không in điểm thì thêm `"deXuat": true` vào `diem`, trang kết quả sẽ ghi là thang đề xuất.
- **Muốn sửa đề tốt nghiệp THPT chính thức** → câu hỏi nằm trong `de/tn2025.json`, `de/tn2026.json`, `de/tn2026-l2.json`. Trong câu Đúng/Sai, `s` là bốn ý, mỗi ý có `a` (đúng hay sai) và `why` (vì sao). Sửa xong cũng phải tăng `VERSION` trong `sw.js`.
- **Muốn sửa đề TSA, V-ACT, HSA** → câu hỏi nằm trong `de/tsa-1.json` … `de/tsa-5.json`, `de/vact-1.json` … `de/vact-6.json` và `de/hsa-1.json` … `de/hsa-5.json`. Sửa xong phải tăng số `VERSION` trong `sw.js` lên 1, để máy đã lưu bản cũ nhận đề mới.

## Địa chỉ crushtoan.web.app (Firebase, miễn phí)

Làm một lần, xong thì mỗi lần sửa web là địa chỉ này tự cập nhật theo:

1. Vào `console.firebase.google.com`, đăng nhập Google, bấm **Create a project**, đặt tên `crushtoan`. Không cần bật Google Analytics, giữ gói **Spark** (miễn phí).
2. Bấm bánh răng → **Project settings** → **Service accounts** → **Generate new private key** → **Generate key**. Máy tải về một tệp `.json`. Tệp này là khoá bí mật, đừng gửi cho ai.
3. Mở `github.com/crushtoan/crushtoan.github.io/settings/secrets/actions/new`. Ô *Name* gõ `FIREBASE_KEY`, ô *Secret* dán toàn bộ nội dung tệp `.json`, bấm **Add secret**.
4. Vào **Actions → Đưa web lên crushtoan.web.app → Run workflow**.

- **Hạn mức:** 10 GB tải mỗi tháng, vượt thì địa chỉ này tắt tới đầu tháng sau. Máy mới tốn khoảng 0,6 MB, mỗi lần mở lại khoảng 0,1 MB. Đề, phông chữ và bộ tách nền của Photobook được tải từ `crushtoan.github.io` cho đỡ tốn, nên **đừng xoá địa chỉ cũ**.
- **Chuyển học sinh sang địa chỉ mới:** đang bật (`CHUYEN:true` ở đầu `index.html`, đổi thành `false` là tắt). Link cũ mở bằng trình duyệt tự sang địa chỉ mới, mang theo điểm trên máy. Em đã đăng nhập thì đăng nhập lại một lần. App đã cài vẫn chạy ở địa chỉ cũ. Địa chỉ mới bị tắt thì học sinh ở lại địa chỉ cũ.

## Bảo mật

- **Xác minh 2 bước** cho các tài khoản quản trị: GitHub, Google (Firebase), Supabase, Vercel, Cloudflare, Groq, Resend. Ai vào được một trong các tài khoản này là vào được web.
- **Xác minh 2 bước cho tài khoản giáo viên trên web**: chạy lại `supabase-setup.sql` trước, rồi vào Hồ sơ → Bật xác minh 2 bước, quét mã bằng Google Authenticator. Từ đó mỗi lần đăng nhập phải nhập thêm mã 6 số thì mới thấy danh sách học sinh. Mất điện thoại thì chạy dòng `delete from auth.mfa_factors …` ở cuối `supabase-setup.sql`.
- **Supabase → Authentication**: độ dài mật khẩu tối thiểu đặt là **8**. Em đã có mật khẩu ngắn hơn vẫn đăng nhập bình thường.
- **Vercel → dự án → Firewall → Configure → New Rule**: Request Path **Equals** `/api/chat`, hành động **Rate Limit**, 600 giây, 150 lượt, tính theo IP, rồi **Review Changes → Publish**. Gói miễn phí được một quy tắc loại này. Một lớp chung wifi bị chặn nhầm thì tăng số lượt.
- **Sao lưu**: gói Supabase miễn phí không có bản sao lưu để tải. Mỗi tuần mở Danh sách học sinh, bấm "Tải danh sách về Excel" và cất ở nơi riêng, **không** đưa lên kho GitHub vì kho công khai.
- **Các dòng bảo vệ trình duyệt** nằm ở `headers` trong `vercel.json`, dùng chung cho cả Vercel và crushtoan.web.app. Web gọi thêm địa chỉ ngoài nào thì thêm địa chỉ đó vào `Content-Security-Policy`, không thì trình duyệt chặn.
- Trang web ở địa chỉ lạ không gọi được `api/`. Thêm địa chỉ mới cho web thì thêm vào `ALLOWED` trong `api/_cors.js`.
- Khoá bí mật chỉ để trong biến môi trường của Vercel hoặc Secrets của GitHub, không ghi vào mã.

## Giới hạn của các gói miễn phí (nên biết)

- **Vercel Hobby**: miễn phí cho dự án cá nhân, phi thương mại. Nếu sau này thu tiền học sinh thì cần gói trả phí.
- **Supabase Free**: đủ cho vài chục nghìn học sinh đăng nhập mỗi tháng; tạm dừng sau 7 ngày không hoạt động.
- **Cloudflare Workers AI Free**: 10.000 neuron mỗi ngày, dùng chung cho cả web (xem đã dùng bao nhiêu ở trang Workers AI). Web giới hạn mỗi người 8 câu/phút.
- **Groq Free** (nếu có khoá): mỗi mẫu AI 100 câu và 200.000 token mỗi ngày, 8.000 token mỗi phút. Crush dùng lần lượt 3 mẫu, hết thì quay về Cloudflare.
- **Câu nào không tốn lượt AI**: lời mở đầu khi bấm vào câu sai, và nút "Xem lời giải từng bước" đều dùng lời giảng soạn sẵn trong đề.
- **Quy tắc riêng của SGK** (quy tròn số gần đúng, tứ phân vị, phương sai, kí hiệu…): nằm ở `QUY_UOC` trong `api/_kien-thuc.js`. Crush làm khác SGK ở dạng nào thì thêm một dòng ở đó.
- **Bài tính toán**: hỏi mẫu Qwen của Groq trước. Qwen hết lượt thì mẫu gpt-oss (ở Groq, Groq hết lượt thì ở Cloudflare) giải nháp, rồi AI của Cloudflare viết lại thành lời giảng.
- **Thử mẫu AI mới**: thêm mẫu vào `MAU_THU` trong `api/_ai.js`, đưa lên web, rồi gửi `POST /api/chat` kèm `"thu": "tên mẫu"`. Câu trả lời có thêm thời gian và số token. Học sinh không gặp các mẫu này. Gửi `"thu": "khong-groq"` để xem Crush trả lời ra sao khi Groq hết lượt.
- **Khi nào Crush suy nghĩ kĩ**: tin nhắn có ảnh, có số hoặc có chữ như "giải", "tính", "tìm" (`RE_TINH` trong `api/chat.js`). Câu khác thì trả lời nhanh để đỡ tốn lượt.
- **Tên miền**: miễn phí là `crushtoan.web.app`. Muốn tên riêng như `crushtoan.vn` thì phải mua (khoảng vài trăm nghìn/năm) rồi gắn vào Vercel.

## Đấu Toán 60 giây và chia sẻ

- Câu hỏi nằm ở `const DUEL` trong `index.html`, mỗi khối 13 mẫu, mỗi mẫu tự đổi số. Thêm hoặc sửa mẫu thì tăng `DUEL_V` lên 1, để link thách cũ không ra bộ câu khác.
- Link thách có dạng `/dau/?v=…&k=lớp&s=bộ câu&d=số câu đúng&t=thời gian&n=tên`. Trang `dau/index.html` chỉ để Zalo, Facebook hiện ảnh lời thách, rồi chuyển sang trang chính.
- Kết quả nằm trong link và trên máy học sinh, không cần đăng nhập. Người biết sửa link có thể sửa điểm, nên đừng dùng để trao giải.
- Ảnh xem trước khi gửi link: `icons/og-trang-chu.png` và `icons/og-dau-toan.png`, cỡ 1200×630.
- **Nhận diện:** mặt Crush cười ra điểm 10 (số 1 chảy thành nụ cười rồi cuộn thành số 0). Hình nằm ở `CRUSH_VE` trong `index.html`; sửa xong chạy `node scripts/ve-bieu-tuong.mjs` để vẽ lại biểu tượng app và ảnh gửi link, rồi tăng số `?v=` sau tên ảnh.
- `/?de=c12` mở thẳng một đề (đổi `c12` thành mã đề khác).

## Địa chỉ từng mục và tải lại trang

Bấm vào mục nào thì địa chỉ trên trình duyệt đổi theo mục đó, chép gửi học sinh được:

- `/?muc=ky-thi`, `/?muc=thpt`, `/?muc=danh-gia-nang-luc`, `/?muc=tuyen-sinh-10`, `/?muc=thi-hsg`, `/?muc=kiem-tra`
- `/?muc=thpt/chinh-thuc`, `/?muc=thpt/tu-luyen`, `/?muc=tuyen-sinh-10/chinh-thuc`, `/?muc=tuyen-sinh-10/tu-luyen`. ĐGNL: `/?muc=danh-gia-nang-luc/hsa`, `/?muc=danh-gia-nang-luc/hsa/dang-toan`, `/?muc=danh-gia-nang-luc/hsa/tu-luyen` (đổi `hsa` thành `vact` hoặc `tsa`). Link cũ `…/hsa/chinh-thuc` tự mở trang dạng toán
- `/?muc=thpt/nghi-le`
- `/?muc=kiem-tra/thcs` (Toán 6 đến 9), `/?muc=kiem-tra/thpt` (Toán 10 đến 12)
- `/?muc=kiem-tra/toan-10`, `/?muc=kiem-tra/toan-10/cuoi-ki-1` (đổi lớp, đổi `giua`/`cuoi`, đổi kì)
- `/?muc=tinh-diem`, `/?muc=may-tinh`
- `/?muc=hinh-khong-gian`, hoặc mở thẳng một bài: `/?muc=hinh-khong-gian&bai=mai-nha`
- `/?muc=thay-hoang-ai` (chưa mở, hiện câu "sắp ra mắt")
- `/?muc=so-tay` (việc cần làm), `/?muc=so-tay/muc-tieu`, `/?muc=so-tay/chi-tieu`
- `/?muc=tuyen-sinh-dai-hoc`, hoặc mở thẳng một trường: `/?muc=tuyen-sinh-dai-hoc&truong=DDK` (đổi `DDK` thành mã trường khác)
- `/?muc=tu-van-tuyen-sinh`: Tư vấn cùng Crush, chọn môn và phương thức để xem trường nào nhận
- `/?muc=hoi-crush`, `/?muc=ho-so`, `/?muc=danh-sach-hoc-sinh`, `/?muc=bao-loi` (hai mục cuối chỉ thầy vào được)

Danh sách này là `const MUC` trong `index.html`. Link đã gửi đi rồi thì đừng đổi chữ.

Tải lại trang thì vẫn ở mục đang xem. Đang thi thì quay lại đúng câu, giữ các câu đã chọn. Đồng hồ tính theo mốc hết giờ nên không dừng khi tải lại, đóng web hay tắt màn hình. Lỡ đóng web thì lần sau mở, web hỏi có làm tiếp bài dở không.

## Rời trang khi đang thi

Trước khi vào thi, web báo luật. Rời trang lần 1 và lần 2 thì web hiện lời nhắc của thầy Hoàng, lần 3 thì bài tự nộp và trang kết quả ghi "Rời trang 3 lần, đã tự nộp".

- **Có tính**: chuyển tab, mở app khác, nghe điện thoại, tắt màn hình, đóng web rồi vào lại, thoát đề vào 10 rồi vào lại.
- **Không tính**: tải lại trang, bấm Thêm ảnh ở đề vào 10 để chụp hoặc chọn ảnh, đề vào 10 đã hết giờ.
- **Không phát hiện được**: em dùng máy khác, hoặc để cửa sổ khác bên cạnh mà trang thi vẫn hiện.
- Web giữ màn hình sáng trong lúc thi (máy nào cho phép) để máy không tự tắt màn hình rồi bị tính.
- Số lần cho phép là `ROI_TOI_DA` trong `index.html`. Đổi số này thì sửa cả lời báo luật trong `moiLam`, và `NHAC_ROI` phải có đủ một câu nhắc cho mỗi lần trước lần cuối. Muốn đổi câu nhắc cũng sửa ở `NHAC_ROI`.

## Máy tính MH-10

Máy tính cầm tay của lớp thầy Minh Hoàng, chạy ngay trong web và chạy được khi mất mạng. Mở ở trang đầu, ở `/?muc=may-tinh`, hoặc bấm nút máy tính cạnh đồng hồ khi đang làm bài. Mở kiểu này không bị tính là rời trang thi.

- Phím, menu, từng màn hình và thứ tự bấm làm theo Flexio Fx799VN để học sinh quen tay cả hai máy. Mã, hình, tên và vỏ máy đều tự làm; không đưa mã, ảnh hay logo của hãng lên web.
- Vị trí phím xếp như Casio fx-580VN X theo ý thầy (OPTN, CALC bên trái, ∫, x bên phải, bốn phím tròn thẳng hàng), vì học sinh quen máy đó hơn. Tính năng và chữ trên phím vẫn theo Fx799VN.
- `may-tinh/tinh.js` là phần tính, `may-tinh/may.js` là phím, menu và màn hình, `may-tinh/may.css` là vỏ máy. Sửa một trong ba tệp thì tăng `MAY_BAN` trong `index.html`.
- 13 chế độ trong MENU: phép tính thường, số phức, hệ đếm, ma trận, vectơ, thống kê, số học (tập hợp, thừa số nguyên tố, ƯCLN, BCNN), bảng giá trị, phương trình và hệ, bất phương trình, đúng/sai, tỉ lệ thức, hình học. Tên và thứ tự ở `TEN_CHE`, việc mỗi chế độ làm ở `MO` trong `may.js`.
- Câu hiện khi tắt máy (SHIFT AC) là câu của thầy, nằm trong `veMan` của `may.js`, hiện 4 giây rồi màn hình tắt.
- SHIFT 5 (có mặt chibi của thầy, tệp `mat-thay-hoang.webp`) mở hướng dẫn trong máy, thay cho tính năng lưu phím nhanh hai bên của máy mẫu (thầy bỏ). Nội dung ở `HDAN`, dòng chữ chạy tên lớp, địa chỉ, số điện thoại ở `LOP` trong `may.js`. Mỗi mục phải vừa 5 dòng màn hình.
- Bảng phím ở `P` trong `may.js`: mỗi dòng là chữ trên phím, chữ SHIFT, chữ ALPHA rồi việc phải làm.
- Ngôn ngữ của máy: mặc định luôn là tiếng Việt, học sinh tự đổi ở SHIFT MENU ▲ 3 sang Anh, Pháp, Nhật, Trung, Hàn; Khởi tạo tất cả thì về tiếng Việt. Lưu riêng trong `mh10b`, không theo ngôn ngữ của web. Bản dịch ở `may-tinh/ngon-ngu.js`; đổi chữ trên màn hình hay mục hướng dẫn trong `may.js` thì sửa cả tệp đó. Tên hàm trong mã giữ như máy mẫu (`PointA`, `Det(`…), tiếng Việt đổi bằng bảng `VIET`. Chữ in trên phím giữ như máy thật.
- Vỏ máy xanh dương pastel, phím cam đào, viền phím vàng champagne là kiểu riêng; đừng chỉnh lại cho giống vỏ máy của hãng. Màu ở đầu `may.css`.
- Khác máy thật: chạm được vào màn hình để chọn, và gõ được bằng bàn phím máy tính.
- Chữ trên màn hình là IBM Plex Mono (giấy phép OFL). Thêm hay bớt tệp trong `may-tinh/` thì sửa `ASSETS` và tăng `VERSION` trong `sw.js`.
- Cài đặt, biến nhớ và các phép tính gần đây nằm trên máy của em (`localStorage`, tên `mh10b` và `mh10bdl`).

## Hình không gian 3D

Học sinh xoay, phóng to hình, kéo thanh số và xem lời giải từng bước. Mở ở trang đầu hoặc `/?muc=hinh-khong-gian`.

- `hinh3d/khung.js` là phần vẽ (WebGL tự viết, không dùng thư viện ngoài), `hinh3d/bai.js` là nội dung từng bài, `hinh3d/hinh3d.js` và `hinh3d/hinh3d.css` là giao diện. Sửa một trong các tệp này (kể cả `tay.js`) thì tăng `H3_BAN` trong `index.html`.
- Để không lag: chỉ vẽ khi hình thay đổi (để yên thì không vẽ), máy không kịp thì tự giảm độ nét. Nét khuất tự thành nét đứt ở mọi góc nhìn.
- Nút **Camera** trong từng bài (và nút lớn ở danh sách) đặt hình lên khung cảnh thật: chọn hình khác, kéo số, xem lời giải ngay trên đó. Điện thoại mở camera sau, máy tính mở camera trước, có nút đổi. Hình camera chỉ hiện trên máy của em, không lưu và không gửi đi đâu.
- Nút **Dùng tay** mặc định tắt. Bật lên mới tải bộ nhận bàn tay (MediaPipe, khoảng 17 MB, nằm trong `vendor/mediapipe/`, lần sau khỏi tải lại). Bộ này chạy ở luồng riêng (`hinh3d/tay.js`) và mỗi lần chỉ xử lý một ảnh nhỏ, nên máy yếu thì bắt tay chậm hơn chứ hình không khựng.
- **Tự vẽ hình** (`/?muc=hinh-khong-gian&bai=tu-ve`): học sinh gõ hoặc nói đề bài, `hinh3d/dung.js` đọc câu ngay trên máy rồi dựng hình đúng số đo. Hiểu được hình chóp, tứ diện, lăng trụ, hộp, lập phương, nón, trụ, cầu, điểm và mặt phẳng trong Oxyz; trung điểm, trọng tâm, hình chiếu, giao điểm, thiết diện, khoảng cách, góc, nhị diện, mặt cầu ngoại tiếp. Chưa có chóp cụt, nón cụt. Đoạn nào chưa hiểu, số nào tự chọn, số nào không khớp thì web báo ra.
- Nút **Nói** dùng bộ nghe có sẵn của trình duyệt (Google hoặc Apple đổi giọng nói thành chữ), web không lưu giọng. Cần `microphone=(self)` trong `vercel.json`. Nút **Nhờ Crush viết lại** chỉ hiện khi web chưa hiểu, bấm thì câu mới gửi cho AI; AI chỉ viết lại câu, hình và số vẫn do `dung.js` tính.
- Thêm mẫu câu: thêm một dòng `an(...)` trong `dung.js`, thêm câu thử vào `scripts/kiem-ve-hinh.mjs` rồi chạy `node scripts/kiem-ve-hinh.mjs`.
- Thêm bài: thêm một mục vào `BAI` trong `bai.js`, cách ghi nằm ở đầu tệp. Ảnh nhỏ ở danh sách do web tự vẽ. Mã bài (`id`) nằm trên địa chỉ, đã gửi link thì đừng đổi.
- Sửa số hoặc công thức thì chạy `node scripts/kiem-hinh3d.mjs`: lệnh này tính lại kết quả bằng toạ độ và bằng cách cộng lát rồi so với web.
- Thêm thư mục mới cho web (như `hinh3d/`) thì phải ghi tên vào `CHEP` trong `scripts/dua-len-web-app.mjs`, không thì crushtoan.web.app thiếu tệp.

## Tính điểm trung bình các môn

Học sinh chọn lớp (6 đến 12), cấp 3 chọn thêm 4 môn, rồi nhập điểm đã có và điểm dự đoán. Web tính điểm trung bình từng môn, điểm trung bình các môn, mức học tập và cho biết các cột còn lại cần bao nhiêu điểm.

- Công thức, số cột và các mức lấy theo Thông tư 22/2021/TT-BGDĐT. Bộ đổi quy định thì sửa `phKy`, `phNam`, `phMucGoc`; đổi danh sách môn thì sửa `PH_MON`, `PH_CHUNG`, `PH_CHON` trong `index.html`.
- Lớp 12 có thêm mục Tốt nghiệp, tính điểm xét tốt nghiệp THPT (`tnTinh`, `tnKetQua`) theo Thông tư 24/2024 và Thông tư 13/2026. Quy chế cho kì thi 2027 mới là dự thảo, khi ban hành cần rà lại.
- Điểm trung bình chung các môn chỉ để tham khảo. Danh hiệu Giỏi, Xuất sắc xét theo số môn từ 8,0 hoặc 9,0.
- Điểm chỉ nằm trên máy học sinh, không gửi lên kho, thầy không xem được. Đăng xuất thì xoá.

## Ngôn ngữ của web

Nút quả địa cầu ở góc trên đổi giao diện sang Anh, Pháp, Nhật, Trung (giản thể), Hàn. Mặc định luôn là tiếng Việt, chỉ đổi khi học sinh tự chọn, không dò theo ngôn ngữ của máy. Lựa chọn nằm trên máy (`localStorage`, tên `ocb_ngonNgu`), không dính tới ngôn ngữ của máy tính MH-10.

- **Giữ tiếng Việt:** đề thi, đáp án, lời giải, tên đề, tên chủ đề, bài và lời giải của Hình không gian 3D, thông tin riêng của từng trường đại học, trang của thầy, nhận xét của AI khi chấm bài, ảnh chia sẻ và thông báo nhắc ôn bài.
- **Crush** trả lời theo tiếng em chọn, thuật ngữ quan trọng ghi kèm từ tiếng Việt (hàm `tiengCrush` trong `index.html`). Lời giảng soạn sẵn vẫn là tiếng Việt.
- `index.html` vẫn viết tiếng Việt như cũ. `ngon-ngu/dich.js` nhìn chữ trên trang rồi thay theo bảng `ngon-ngu/en.json`, `fr.json`, `ja.json`, `zh.json`, `ko.json`. Em dùng tiếng Việt thì không tải các tệp này.
- **Thêm hay sửa chữ trên web:** câu mới chưa có trong bảng thì hiện tiếng Việt, không hỏng gì. Muốn dịch thì thêm câu đó vào cả 5 bảng: bên trái là câu tiếng Việt y như trên trang, `{0}`, `{1}` là phần thay đổi, `<0>…</0>` là chữ đậm hoặc liên kết. Sửa câu tiếng Việt cũ thì sửa luôn bên trái. Xong tăng `NGON_NGU_BAN` trong `index.html`.
- Chạy `node scripts/kiem-ngon-ngu.mjs` để soát bảng dịch: thiếu câu ở một thứ tiếng, lệch `{0}`, lệch thẻ.
- Chỗ nào không muốn dịch thì thêm `translate="no"` vào thẻ.
- Bản dịch do Claude làm, chưa có người bản ngữ đọc lại.

## Nút Thích ở trang đầu

- Mỗi ngày mỗi bài có một số khởi điểm từ 101 đến 299 (hàm `soDau` trong `index.html`), mọi máy thấy giống nhau, rồi cộng lượt học sinh bấm thật.
- Mỗi tài khoản, hoặc mỗi máy nếu không đăng nhập, được một lượt cho mỗi bài mỗi ngày. Bấm lần nữa là bỏ Thích.
- Cần chạy đoạn "Nút Thích ở trang đầu" trong `supabase-setup.sql` một lần. Chưa chạy thì nút vẫn bấm được nhưng chỉ nhớ trên máy của em.
- Số bấm thật không hiện trên web. Xem từng ngày: Supabase → SQL Editor → `select ngay, bai, count(*) from thich group by 1, 2 order by 1 desc, 2;`

## Sổ tay của em

Học sinh ghi việc cần làm, đặt mục tiêu và ghi tiền đã tiêu. Mở ở Bảng tin hoặc `/?muc=so-tay`.

- **Việc cần làm**: xem theo ngày, tuần, tháng (tuần bắt đầu từ thứ Hai). Việc cũ chưa xong hiện riêng, bấm một nút để chuyển sang hôm nay.
- **Mục tiêu**: có hạn, có thể đặt con số (30 đề) và đơn vị để web tính phần trăm. Không đặt số thì em tự đánh dấu khi đạt.
- **Chi tiêu**: tổng theo ngày, tuần, tháng, biểu đồ từng ngày, chia theo loại, mức chi tối đa. Gõ `25k`, `25.000`, `1tr2` đều hiểu; số dưới 1.000 hiểu là nghìn đồng (hàm `tien`).
- **Em đã đăng nhập**: sổ lưu trong tài khoản (bảng `so_tay`), đổi máy vẫn còn, mất mạng vẫn ghi được rồi tự gửi sau. Hai máy cùng sửa một dòng thì giữ lần sửa sau. Đăng xuất thì bản trên máy được xoá khi đã gửi đủ.
- **Em chưa đăng nhập**: sổ chỉ nằm trên máy (`localStorage`, tên `ocb_soTay`), đổi máy hoặc xoá dữ liệu trình duyệt là mất. Đăng nhập sau thì sổ chuyển vào tài khoản.
- Trang của thầy không hiện sổ của các em, tài khoản giáo viên cũng không đọc được qua web. Người quản trị kho Supabase vẫn mở bảng xem được.
- Kho đã tạo từ trước phải chạy thêm đoạn cuối của `supabase-setup.sql` (từ dòng "Sổ tay của em"). Chưa chạy thì sổ vẫn dùng được nhưng chỉ nằm trên máy; chạy xong thì lần sau em mở sổ, web tự gửi lên.
- Mỗi em tối đa 5000 dòng (`dong_bo_so_tay`). Xoá tài khoản thì xoá luôn sổ.
- Mã nằm trong `so-tay/`. Sửa thì tăng `ST_BAN` trong `index.html`. Loại chi tiêu ở `LOAI`.

## Tuyển sinh đại học

Học sinh tìm trường theo tên, mã hoặc ngành, xem chỉ tiêu, phương thức, tổ hợp, điểm chuẩn và mốc thời gian. Mở ở Bảng tin hoặc `/?muc=tuyen-sinh-dai-hoc`.

- Toàn bộ số liệu nằm trong `tuyen-sinh/du-lieu.json`, sửa tệp đó là web đổi theo, không phải sửa `index.html`. Sửa xong chạy `node scripts/kiem-tuyen-sinh.mjs` để kiểm lỗi.
- Mỗi trường có `n27` (tin năm 2027: `tt` là dự kiến hay đã thông báo, `ct` là chỉ tiêu, `pt` là phương thức, `ghi` là ghi chú). Chưa có tin thì để `null`, web tự ghi là chưa có.
- **Chỉ tiêu 2027 từng ngành:** ghi vào `ng` trong `n27`, mỗi dòng `{"ten": "Y khoa", "ct": "190"}`. Tên ngành lấy theo bảng năm 2027, không cần trùng với `nganh` (năm 2026). Cộng các dòng phải đúng bằng số đầu của `ct`, lệnh kiểm sẽ báo nếu lệch. Trường chưa công bố thì bỏ `ng`, web tự ghi là chưa thấy. Trường đã công bố mà chưa đọc được (tệp ảnh, tệp quét) thì ghi `"ngCho": 1`.
- **Trường có nhiều cơ sở:** chỉ tiêu và phương thức có thể khác nhau (như Ngoại thương Hà Nội, TP.HCM, Quảng Ninh), nên phải tra riêng từng cơ sở và ghi vào `cs` trong `n27`: `n` là tên cơ sở, `c` là chỗ khác nhau. Con số tính chung cả trường thì ghi rõ là tính chung. Chưa thấy số riêng thì ghi chưa thấy, không lấy số cả trường gán cho một cơ sở. Phương thức chỉ dùng cho một số chương trình thì ghi rõ trong câu phương thức.
- Mỗi trường phải có ít nhất một nguồn trong `nguon` và ngày xem gần nhất trong `ngay`. Đổi số liệu thì đổi cả nguồn, `ngay` và `capNhat` ở đầu tệp.
- Trong `nganh`: `th` tổ hợp, `d` điểm chuẩn 2026, `hb` điểm học bạ, `tsa` điểm TSA, `d25` điểm chuẩn 2025, `ct` chỉ tiêu 2026. Trường tính theo thang 100 thì thêm `"thang": 100`. Trường có ngành dùng thang khác nhau thì `thang` ghi thang lớn nhất, `thangGhi` ghi câu giải thích (xem mã HBT).
- Khu vực (`kv`) có Đà Nẵng, Huế, Hà Nội, TP.HCM. Thêm khu vực mới thì sửa `TS_KV`, `TS_KVT` trong `index.html` và danh sách trong `scripts/kiem-tuyen-sinh.mjs`.
- Điểm chuẩn các trường thuộc ĐH Đà Nẵng lấy từ trang tuyển sinh chính thức. Điểm chuẩn các trường thuộc ĐH Huế lấy từ báo Huế ngày nay. Điểm chuẩn các trường khác lấy từ trang tổng hợp, có ghi nguồn ở cuối trang từng trường.
- `"maTam": 1` là mã tự đặt để làm link vì chưa rõ mã chính thức, web không hiện mã đó cho học sinh.
- Không lấy tự động từ tuyensinhso.vn vì trang đó không cho phép.

### Tư vấn cùng Crush

Học sinh chọn 2 môn tự chọn, phương thức dự định dùng, khu vực và ngành. Trang đối chiếu với phương thức **năm 2027** (`n27.pt`) của từng trường, không dùng AI để đối chiếu. Mở từ mục Tuyển sinh đại học hoặc `/?muc=tu-van-tuyen-sinh`.

- Trường chưa có phương thức 2027 nằm ở nhóm "Chưa đủ thông tin năm 2027", không bị ghi là không nhận. Phương thức 2026 không dùng để tư vấn. Ngành, tổ hợp, điểm chuẩn là của năm 2026, trang có ghi rõ.
- `tuyen-sinh/tu-van.json` có ba phần: `phuongThuc` (chú thích, thời gian thi), `nhan` (mỗi câu phương thức trong `n27.pt` ứng với những gì) và `toHop` (mã tổ hợp gồm môn nào).
- Trong `nhan`, `m` là danh sách các cách được xét: `"thpt+hb"` là cần cả hai, hai mục riêng là có một trong hai, `"?hb"` là có thể gồm học bạ nhưng trường chưa nói rõ. `c` là câu chú thích hiện dưới phương thức.
- **Thêm hay đổi câu phương thức trong `n27.pt` thì phải thêm nhãn cho câu đó trong `nhan`.** Quên thì `node scripts/kiem-tuyen-sinh.mjs` báo lỗi. Đổi lịch thi thì sửa cả `moc` trong `du-lieu.json` và `lich` trong `tu-van.json`.
- Nút "Hỏi Crush về kết quả này" gửi kèm đúng kết quả đang hiện, Crush chỉ được dùng số liệu đó.

## Photobook

Học sinh mở camera ngay trên web, máy đếm ngược và chụp liên tục, rồi tự ghép thành một tấm để lưu, gửi hoặc in.

- Link mở thẳng: `https://crushtoan.web.app/?photobook`.
- Ảnh chỉ nằm trên máy của em, không gửi lên máy chủ. Đóng web là ảnh chưa lưu sẽ mất.
- Máy không cho web mở camera (thường gặp khi mở trong Zalo, Messenger) thì em chụp từng tấm bằng camera của máy.
- Em chụp ảnh thường trước. Chụp xong mới gắn phụ kiện bám theo khuôn mặt, đổi phông nền sau lưng (có thể lấy ảnh của em), chọn màu ảnh, kéo thanh chỉnh màu, mịn da, môi và má hồng. Cố ý không có bóp mặt, phóng to mắt kiểu làm đẹp.
- **Mặt vui:** dưới khung camera có hàng nút Phồng má, Mắt môi to, Mặt em bé, Miệng to. Chọn là thấy mặt méo ngay trên camera, đổi được giữa các tấm. Chụp xong vào thẻ Mặt vui để đổi kiểu cho cả bộ hoặc trả về mặt thật. Nhận tối đa 4 khuôn mặt lúc xem trên camera. Thêm kiểu mới thì thêm một dòng vào `HAI` trong `photobook/them.js`, thêm hình nhỏ ở `nutHai` và thêm tên vào 5 bảng trong `ngon-ngu/`.
- Mỗi lần chụp, web lấy 5 khung hình sát nhau rồi giữ khung nét nhất để tay đỡ nhoè.
- Sửa `photobook/them.js` thì tăng số sau dấu `?` ở chỗ nạp tệp này trong `index.html`.
- Phụ kiện nằm ở `PHU_KIEN`, phông nền ở `PHONG` trong `photobook/them.js`.
- Khuôn mặt được nhận diện ngay trên máy của em bằng MediaPipe 0.10.21 (thư mục `vendor/mediapipe`). Lần đầu gắn phụ kiện tải khoảng 7 MB, lần đầu đổi phông nền tải khoảng 40 MB (ba bộ tách người). Bộ thứ ba là MODNet (Apache 2.0) chạy bằng onnxruntime-web 1.31.1 (MIT), nằm trong `vendor/tachnen`: hai bộ của MediaPipe quyết định chỗ nào chắc chắn là người hay nền, chỗ còn lưỡng lự như mép tóc, ngón tay, khe giữa tay và đầu thì theo MODNet. MODNet lệch hẳn hai bộ kia (thường do nền rối, gối chăn hoa văn) thì được tin ít đi. Máy không chạy được MODNet thì vẫn tách bằng hai bộ kia. Chỗ nào còn sai, em bấm "Sửa chỗ cắt chưa đẹp" ở thẻ Phông nền để tô xoá nền thừa hoặc lấy lại phần bị mất. Đừng nâng lên bản 1.5.0 vì bản đó gửi nhật ký về Google. Thay tệp trong thư mục này thì đổi tên kho `photobook-may-1` trong `sw.js`.
- Bố cục nằm ở `PB_KIEU`, khung ở `PB_KHUNG`, màu ảnh ở `PB_MAU` trong `index.html`. Khung mới chép theo một khung có sẵn, rồi thêm tên khung vào 5 bảng trong `ngon-ngu/`.
- **Mẫu theo mùa:** khung, phụ kiện, phông, màu có `mua:'noel'` tự hiện từ 1/12 đến hết 28/12, có `mua:'tet'` tự hiện từ 29/12 đến hết 28/2, năm nào cũng vậy, theo giờ Việt Nam. Không cần xoá hay thêm lại. Muốn đổi ngày thì sửa `PB_MUA` trong `index.html`.
- Số năm trên khung và trên kính tự đổi theo năm sắp đón. Món có thêm `nam:2027` (khung Dê con, Dê mây, phụ kiện Sừng dê) chỉ hiện cho Tết 2027, Tết sau thầy thay con giáp khác.
- Khung có `diem:1` (Sổ điểm, Cúp vàng, Bìa tạp chí) có thêm ô để em tự gõ điểm hoặc danh hiệu. Bỏ trống thì khung hiện câu có sẵn. Chữ này cũng chỉ nằm trên máy của em.

## Thầy Hoàng AI (bản xem thử)

Biểu tượng ở trang đầu và `/?muc=thay-hoang-ai` chỉ hiện câu "sắp ra mắt". Bản thử mở được bằng tài khoản thầy hoặc link có `&khoa=…` (khoá không ghi ở đây vì kho này công khai; đổi khoá thì thay `THA_KHOA`). Nút trên cùng đổi giữa "Xem như học sinh" và "Xem như thầy".

- Mọi thứ chỉ lưu trên máy đang mở (`ocb_thayAI`): chưa gửi về kho, chưa có mã lớp. Ảnh đề chỉ gửi tới AI khi bấm "Nhờ AI đọc đề".
- Câu sai lấy từ bài đã làm trên web của máy đó; máy chưa làm đề nào thì hiện vài câu ví dụ.
- Khi em chưa làm xong, mã KHÔNG gửi đáp án và lời giải cho AI (đã thử: gửi kèm thì AI dễ bị dụ in ra). Sửa `hoi()` trong `thay-ai/thay-ai.js` phải giữ điều này.
- Thêm, bớt đề lớp 10, 11, 12 thì chạy `node scripts/gom-dang.mjs` để cập nhật câu cùng dạng và dạng theo trường.
- Sửa tệp trong `thay-ai/` thì tăng `TA_BAN` trong `index.html`.
