# Portfolio Kỹ Thuật Số Cá Nhân — Lưu Bích Hương (`_lbhuong_`)

> **Bài thi kết thúc học phần:** Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo  
> **Sinh viên thực hiện:** Lưu Bích Hương — **Số báo danh:** `75`  
> **Ngành học:** Khoa học quản lý  
> **Đơn vị đào tạo:** Trường Đại học Khoa học Xã hội và Nhân văn – Đại học Quốc gia Hà Nội  
> **Năm học:** 2025 – 2026  

---

## Mục lục

1. [Giới thiệu chung & Mục tiêu học phần](#1-giới-thiệu-chung--mục-tiêu-học-phần)
2. [Tư duy của sinh viên Khoa học quản lý khi xây dựng Portfolio số](#2-tư-duy-của-sinh-viên-khoa-học-quản-lý-khi-xây-dựng-portfolio-số)
3. [Cấu trúc các trang & Hiện trạng hoàn thiện](#3-cấu-trúc-các-trang--hiện-trạng-hoàn-thiện)
4. [Công nghệ, thư viện & Cấu trúc mã nguồn](#4-công-nghệ-thư-viện--cấu-trúc-mã-nguồn)
5. [Hướng dẫn chi tiết cách tạo website bằng công cụ AI (Google Antigravity)](#5-hướng-dẫn-chi-tiết-cách-tạo-website-bằng-công-cụ-ai-google-antigravity)
6. [Quy trình thiết kế & Hệ thống Prompt thực tế đã sử dụng](#6-quy-trình-thiết-kế--hệ-thống-prompt-thực-tế-đã-sử-dụng)
7. [Hướng dẫn đưa website lên Internet để giảng viên và mọi người cùng xem](#7-hướng-dẫn-đưa-website-lên-internet-để-giảng-viên-và-mọi-người-cùng-xem)
8. [Hướng dẫn chạy dự án trên máy cá nhân](#8-hướng-dẫn-chạy-dự-án-trên-máy-cá-nhân)
9. [Tiêu chuẩn hiệu năng, khả năng truy cập & Quyền riêng tư](#9-tiêu-chuẩn-hiệu-năng-khả-năng-truy-cập--quyền-riêng-tư)
10. [Lời cảm ơn](#10-lời-cảm-ơn)

---

## 1. Giới thiệu chung & Mục tiêu học phần

Đây là website **Portfolio Kỹ thuật số cá nhân** được xây dựng phục vụ **bài thi kết thúc học phần môn Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo**.

Thay vì lưu trữ bài tập rời rạc trên nhiều thư mục cá nhân hoặc chỉ trình bày dưới dạng văn bản tĩnh thông thường, dự án này hướng tới việc xây dựng một không gian trực tuyến đồng bộ, trực quan và có tính tương tác cao để:

- **Hệ thống hóa hồ sơ học tập:** Tập trung giới thiệu bản thân, định hướng học tập, năng lực số và quá trình rèn luyện của sinh viên ngành Khoa học quản lý tại **Trường Đại học Khoa học Xã hội và Nhân văn – Đại học Quốc gia Hà Nội**.
- **Thực hành ứng dụng AI trong phát triển sản phẩm số:** Chứng minh khả năng làm việc cộng tác giữa con người (đặt bài toán, định hướng thẩm mỹ, biên tập nội dung, kiểm thử và nghiệm thu) với công cụ Trí tuệ nhân tạo tạo sinh (**Google Antigravity**) để hiện thực hóa một ứng dụng web hiện đại.
- **Dễ dàng truy cập và chia sẻ:** Xuất bản công khai trên Internet qua **GitHub** và **Vercel**, giúp giảng viên, bạn học và những người quan tâm có thể mở xem trực tiếp trên máy tính lẫn điện thoại chỉ bằng một đường dẫn duy nhất.

| Thông tin | Chi tiết |
| --- | --- |
| **Họ và tên sinh viên** | Lưu Bích Hương |
| **Số báo danh** | 75 |
| **Định danh hiển thị** | `_lbhuong_` |
| **Chuyên ngành** | Khoa học quản lý |
| **Trường đại học** | Trường Đại học Khoa học Xã hội và Nhân văn – Đại học Quốc gia Hà Nội |
| **Học phần** | Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo |
| **Kho lưu trữ mã nguồn** | `SBD-75-luu-bich-huong-portfolio` |

---

## 2. Tư duy của sinh viên Khoa học quản lý khi xây dựng Portfolio số

Là sinh viên khối ngành Khoa học xã hội và Quản lý, việc tiếp cận lập trình web không bắt đầu từ việc cố gắng ghi nhớ hàng nghìn dòng mã mà bắt đầu từ **tư duy tổ chức, phân rã vấn đề và quản trị quy trình**:

1. **Xác định mục tiêu đầu ra rõ ràng:** Người xem chính là giảng viên chấm thi và bạn bè cùng trường; do đó thông tin định danh (Họ tên, Số báo danh 75, Ngành học, Tên trường đầy đủ không viết tắt, Tên học phần) phải xuất hiện mạch lạc ngay trong khung hình đầu tiên (*above the fold*).
2. **Thiết kế trải nghiệm có nhịp điệu, không rườm rà:** Lấy cảm hứng từ phong cách **Warm Editorial Studio** (nền giấy ấm `#f4f2ee`, chữ mực đen `#0e0e0e`, màu nhấn cam ấm `#f4730f`, hỗ trợ chuyển đổi **Giao diện Sáng / Tối**), kết hợp chuyển động 3D có kiểm soát để tạo ấn tượng trẻ trung, năng động của sinh viên nhưng vẫn giữ sự chỉn chu, trưởng thành.
3. **Gắn kết bản sắc cá nhân & hoạt động cộng đồng:** Không chỉ kể về kiến thức trên giảng đường, trang Giới thiệu còn lồng ghép dấu ấn thực tế từ hoạt động thiện nguyện cùng **Đội Thanh niên Vận động Hiến máu Trường Đại học Khoa học Xã hội và Nhân văn** qua chương trình **Nắng Hồng Nhân Văn**.
4. **Kiểm soát chất lượng theo từng vòng lặp:** Mỗi lần thêm hiệu ứng hoặc nội dung mới đều kiểm tra lại giao diện thực tế trên trình duyệt, phát hiện lỗi hiển thị (như cỡ chữ quá lớn, ảnh chưa vừa khung, tên trường bị viết tắt, hiệu ứng xoay 3D bị tắt do cấu hình hệ thống) và yêu cầu AI điều chỉnh ngay cho đến khi đạt yêu cầu.

---

## 3. Cấu trúc các trang & Hiện trạng hoàn thiện

Website được tổ chức theo kiến trúc đa trang của **Next.js App Router**, có thanh điều hướng cố định mang avatar cá nhân `_lbhuong_`, nút chuyển chế độ Sáng/Tối và chuyển cảnh mượt mà giữa các trang:

| Đường dẫn | Tên trang | Trạng thái | Mô tả nội dung |
| --- | --- | --- | --- |
| `/` | **Trang chủ** | **Đã hoàn thiện** | Khung Hero cam ấm gói gọn trong 1 màn hình máy tính, nền 3D Three.js tương tác theo chuột, tiêu đề tách ký tự GSAP, hiệu ứng gõ chữ (typewriter), bảng thông tin sinh viên (Lưu Bích Hương, SBD 75, Khoa học quản lý, Trường ĐH KHXH&NV – ĐHQGHN), phần giới thiệu ngắn, mục tiêu học tập, mục tiêu Portfolio và khu vực xem trước dự án. |
| `/gioi-thieu` | **Giới thiệu** | **Đã hoàn thiện** | Hồ sơ chi tiết về Lưu Bích Hương, thẻ chân dung 3D xoay theo chuột, 3 giá trị cốt lõi (Tư duy hệ thống với ảnh minh họa *Work Management Task* & *Concept Map*; Năng lực số với ảnh mạng lưới kết nối số; Con người & Cộng đồng với ảnh tập thể chương trình **Nắng Hồng Nhân Văn**), bảng kỹ năng tương tác, lộ trình học tập tại giảng đường Nhân văn và phần hỏi đáp nhanh (FAQ). |
| `/du-an` | **Dự án** | **Đang cập nhật** | Đã xây dựng xong khung hiển thị, bộ lọc danh mục, trang chi tiết động `/du-an/[slug]` và API backend (`/api/projects`). Các bài tập thực hành chuyên sâu và sản phẩm môn học đang tiếp tục được tổng hợp và cập nhật bổ sung. |
| `/tong-ket` | **Tổng kết** | **Đang cập nhật** | Đã xây dựng xong bố cục tổng kết và khu vực gửi lời nhắn/góp ý trực tiếp qua API (`/api/guestbook`). Nội dung đúc kết chi tiết cuối kỳ và minh chứng học phần đang tiếp tục được hoàn thiện và cập nhật. |

> **Lưu ý:** Hai mục **Dự án (`/du-an`)** và **Tổng kết (`/tong-ket`)** hiện ở trạng thái **đang cập nhật** nội dung chi tiết theo tiến độ học phần; phần khung giao diện, chuyển trang và API tương tác đã được khởi tạo sẵn sàng để bổ sung dữ liệu thuận tiện về sau.

---

## 4. Công nghệ, thư viện & Cấu trúc mã nguồn

### 4.1. Danh sách thư viện sử dụng (phiên bản cố định, không dùng `latest`)

| Thư viện | Phiên bản | Giấy phép | Vai trò trong dự án |
| --- | --- | --- | --- |
| **Next.js** | `15.5.31` | MIT | Framework React xây dựng ứng dụng web động với App Router và API Routes |
| **React** | `19.1.10` | MIT | Thư viện xây dựng giao diện theo từng thành phần (component) |
| **React DOM** | `19.1.10` | MIT | Kết xuất giao diện React trên trình duyệt |
| **Three.js** | `0.168.0` | MIT | Khởi tạo không gian đồ họa 3D / lưới hạt nhẹ phản ứng theo chuột ở Hero |
| **GSAP** | `3.12.7` | Standard GSAP License | Điều khiển chuỗi chuyển động vào trang, ScrollTrigger gắn với cuộn và chuyển cảnh giữa các trang |
| **Lenis** | `1.2.3` | MIT | Cuộn trang mượt mà, đồng bộ trực tiếp với `ScrollTrigger.update` |

### 4.2. Cấu trúc thư mục dự án

```text
portfolio-next/
├── app/
│   ├── api/
│   │   ├── guestbook/route.js        # API đọc & ghi lời nhắn góp ý
│   │   └── projects/
│   │       ├── route.js              # API danh sách & thêm bài tập/dự án
│   │       └── [slug]/route.js       # API chi tiết, lượt xem & thả tim dự án
│   ├── du-an/
│   │   ├── page.js                   # Trang Dự án (đang cập nhật nội dung)
│   │   └── [slug]/page.js            # Trang chi tiết từng dự án
│   ├── gioi-thieu/
│   │   └── page.js                   # Trang Giới thiệu chi tiết
│   ├── tong-ket/
│   │   └── page.js                   # Trang Tổng kết & Sổ lưu bút (đang cập nhật)
│   ├── globals.css                   # Hệ thống thiết kế CSS toàn cục, biến màu Sáng/Tối & 3D Tilt
│   ├── layout.js                     # Khung layout chung, nạp font Google (Be Vietnam Pro, Big Shoulders, JetBrains Mono)
│   ├── page.js                       # Trang chủ Portfolio
│   └── template.js                   # Hiệu ứng chuyển cảnh giữa các trang
├── components/
│   ├── about/                        # Các module riêng của trang Giới thiệu
│   │   ├── AboutFaq.js
│   │   ├── AboutHero.js
│   │   ├── CorePillars.js
│   │   ├── JourneyTimeline.js
│   │   └── SkillsInteractive.js
│   ├── CustomCursor.js               # Con trỏ tùy chỉnh (tự ẩn trên thiết bị cảm ứng)
│   ├── Footer.js                     # Chân trang mang định danh _lbhuong_
│   ├── GuestbookSection.js           # Khu vực gửi lời nhắn & góp ý
│   ├── Hero.js & HeroScene.js        # Phần đầu trang & cảnh 3D Three.js
│   ├── MagneticLink.js               # Hiệu ứng nút "nam châm" hút nhẹ theo chuột
│   ├── Navbar.js & ThemeToggle.js    # Thanh điều hướng avatar _lbhuong_ & nút Sáng/Tối
│   ├── ProjectLikeButton.js          # Nút thả tim tương tác qua API
│   ├── ScrollEffects.js              # Đồng bộ Lenis + GSAP ScrollTrigger + thanh tiến trình đọc
│   ├── TiltCard.js                   # Thẻ nghiêng 3D tương tác theo chuột
│   ├── TransitionLink.js             # Liên kết nội bộ hỗ trợ chuyển cảnh mượt
│   └── WorksShowcase.js              # Khối trưng bày & lọc bài tập
├── data/
│   └── portfolio-db.json             # Dữ liệu mẫu ban đầu của dự án & lời nhắn
├── lib/
│   ├── motionConfig.js               # Tập trung các hằng số cấu hình chuyển động & hiệu năng
│   └── portfolioDb.js                # Tầng đọc/ghi dữ liệu JSON có cơ chế fallback an toàn cho Vercel
├── public/
│   └── images/                       # Ảnh avatar _lbhuong_ & ảnh minh họa trang Giới thiệu
├── next.config.mjs                   # Cấu hình Next.js
├── package.json                      # Khai báo phiên bản thư viện & lệnh chạy
└── README.md                         # Tài liệu hướng dẫn & báo cáo dự án
```

---

## 5. Hướng dẫn chi tiết cách tạo website bằng công cụ AI (Google Antigravity)

Phần này ghi lại đầy đủ quy trình thực hành để bất kỳ sinh viên nào (kể cả không xuất thân từ ngành Công nghệ thông tin) cũng có thể tự xây dựng một trang Portfolio tương tự bằng công cụ AI.

### 5.1. Bộ công cụ cần chuẩn bị

1. **Google Antigravity (Công cụ phát triển web có AI Agent tích hợp):**
   - Là môi trường làm việc trung tâm nơi sinh viên mô tả ý tưởng bằng tiếng Việt tự nhiên (prompt), đính kèm ảnh tham khảo hoặc ảnh chụp màn hình lỗi, còn AI Agent sẽ trực tiếp tạo cấu trúc thư mục, viết mã nguồn HTML/CSS/JavaScript/Next.js, xử lý ảnh, chạy server kiểm thử tại `http://localhost:3000` và sửa lỗi theo từng phản hồi.
2. **Node.js (phiên bản `>= 20.9.0`) & npm:**
   - Dùng để chạy môi trường Next.js ở máy cá nhân (`npm install`, `npm run dev`, `npm run build`). Tải tại [nodejs.org](https://nodejs.org/).
3. **Git:**
   - Dùng để quản lý phiên bản mã nguồn và đẩy code lên GitHub. Tải tại [git-scm.com](https://git-scm.com/).
4. **Tài khoản GitHub (miễn phí):**
   - Dùng để lưu trữ mã nguồn dự án trực tuyến tại [github.com](https://github.com/).
5. **Tài khoản Vercel (miễn phí):**
   - Nền tảng triển khai web chuyên biệt cho Next.js tại [vercel.com](https://vercel.com/), tự động tạo đường dẫn công khai `.vercel.app` và tự cập nhật mỗi khi đẩy code mới lên GitHub.

### 5.2. Nguyên tắc viết Prompt hiệu quả cho AI khi xây dựng website

Trong quá trình làm bài thi, thay vì chỉ nhập một câu chung chung như *"Hãy làm cho tôi một trang Portfolio đẹp"*, mình áp dụng **nguyên tắc quản trị yêu cầu 5 lớp**:

1. **Nêu rõ bối cảnh & đối tượng sử dụng:** Sinh viên ngành Khoa học quản lý, phong cách trưởng thành, năng động, trẻ trung nhưng chỉn chu, không bị cảm giác "AI làm sẵn đại trà".
2. **Quy định rõ công nghệ & ràng buộc kỹ thuật:** Dùng Next.js App Router (JavaScript), chỉ định phiên bản thư viện cụ thể (`three`, `gsap`, `lenis`), không dùng `localStorage` hay cookie, chỉ animate `transform` và `opacity` để mượt mà.
3. **Chỉ định rõ yêu cầu thẩm mỹ & trải nghiệm:** Bố cục khung đầu trang gọn trong 1 màn hình máy tính, có chế độ Sáng/Tối, tôn trọng cài đặt giảm chuyển động (`prefers-reduced-motion`), có ảnh minh họa thực tế.
4. **Cung cấp tư liệu thật & ảnh chụp phản hồi:** Gửi trực tiếp ảnh avatar, ảnh hoạt động **Nắng Hồng Nhân Văn**, ảnh sơ đồ minh họa và ảnh chụp màn hình những chỗ chưa ưng ý (chữ rớt dòng, ảnh nhỏ hơn khung, lỗi 3D) để AI chỉnh đúng vị trí.
5. **Làm theo vòng lặp tăng dần (Iterative Prompting):** Xây khung nền trước → nâng cấp chuyển động 3D & chuyển cảnh → phát triển chiều sâu nội dung từng trang → tinh chỉnh chi tiết hiển thị → đóng gói & đưa lên mạng.

---

## 6. Quy trình thiết kế & Hệ thống Prompt thực tế đã sử dụng

Dưới đây là chuỗi các Prompt thực tế đã được sử dụng trong quá trình làm việc cùng **Google Antigravity** để hình thành hoàn chỉnh trang Portfolio này (có thể dùng làm mẫu tham khảo cho sinh viên thực hành học phần):

### Giai đoạn 1 — Khởi tạo kiến trúc dự án Next.js & Hệ thống chuyển động nền tảng
> **Prompt mẫu đã sử dụng:**
> *"Hãy tạo dự án Portfolio cá nhân bằng Next.js (App Router, JavaScript, không TypeScript). Ghi rõ phiên bản Next.js, React, Three.js, GSAP, Lenis trong `package.json`, không dùng `latest`. Tạo `app/layout.js` (font tiếng Việt, navbar, footer dùng chung), `app/page.js` (hero, giới thiệu ngắn, mục tiêu học tập, mục tiêu Portfolio) và các trang `gioi-thieu`, `du-an`, `tong-ket`. Mọi component dùng Three.js, GSAP, Lenis phải có `"use client"` và dọn dẹp (dispose renderer, kill ScrollTrigger, destroy Lenis) trong hàm return của `useEffect`. Tôn trọng `prefers-reduced-motion`, fallback khi không có WebGL, không dùng `localStorage` hay cookie."*

### Giai đoạn 2 — Nâng cấp chuyển cảnh giữa các trang & Hiệu ứng tương tác sống động
> **Prompt mẫu đã sử dụng:**
> *"Tiếp tục nâng cấp dự án Portfolio Next.js để thêm chuyển cảnh giữa các trang (`app/template.js` với GSAP / View Transitions) và hiệu ứng động sống động: tiêu đề hero tách ký tự phản ứng theo chuột, lưới hạt/khối 3D phản ứng nhẹ với chuột, đồng bộ Lenis với ScrollTrigger (`lenis.on('scroll', ScrollTrigger.update)`), thanh tiến trình đọc mảnh ở đầu trang, con trỏ tùy chỉnh (ẩn trên thiết bị cảm ứng), nút nam châm (magnetic), thẻ 3D tilt bằng CSS kèm lớp sáng radial-gradient. Chỉ animate `transform` và `opacity`, dừng vòng lặp khi tab ẩn hoặc hero không hiển thị, đặt toàn bộ hằng số cấu hình vào một file riêng."*

### Giai đoạn 3 — Định hình thẩm mỹ trưởng thành, năng động & Tham khảo nhịp bố cục
> **Prompt mẫu đã sử dụng:**
> *"Thêm hiệu ứng chuyển động 3D, trang trí web theo phong cách trưởng thành, năng động, trẻ trung phù hợp với đối tượng sinh viên, khơi gợi sự tò mò khám phá để người xem ở lại trang lâu hơn, đồng thời tránh cảm giác giao diện AI rập khuôn. Tham khảo nhịp chuyển động và bố cục Editorial hiện đại (không sao chép mã hay nội dung) để cải thiện trang chủ và trang giới thiệu."*

### Giai đoạn 4 — Xây dựng chiều sâu nội dung cá nhân & Chuyển sang Web động
> **Prompt mẫu đã sử dụng:**
> - *"Thêm nội dung cho phần giới thiệu: bạn này tên là Lưu Bích Hương, sinh viên ngành Khoa học quản lý, Trường Đại học Khoa học Xã hội và Nhân văn – Đại học Quốc gia Hà Nội. Thiết kế phần giới thiệu dài, nhiều component, bố cục đa dạng, thẻ nổi khối 3D bắt mắt khi di chuột."*
> - *"Xây dựng web động với Next.js API Routes (thay vì xuất tĩnh thuần) để có thể lọc dự án, thả tim, xem chi tiết từng bài tập và gửi lời nhắn góp ý trực tiếp."*
> - *"Thêm nút chuyển giao diện Sáng / Tối ở thanh điều hướng."*

### Giai đoạn 5 — Cá nhân hóa hình ảnh, thông tin học phần & Tinh chỉnh từng chi tiết UI
> **Prompt mẫu đã sử dụng (kèm ảnh chụp màn hình & ảnh tư liệu):**
> - *"Bỏ chữ Luận điểm 1, 2, 3 ở trang Giới thiệu cho tự nhiên hơn."*
> - *"Thay các ảnh minh họa (Work Management Task, Concept Map, mạng lưới công nghệ số) và ảnh tập thể chương trình Nắng Hồng Nhân Văn vào 3 khung giá trị cốt lõi, kéo kích thước ảnh khớp với khung 3D, viết lại nội dung phần 03 gắn với tinh thần Nắng Hồng Nhân Văn và xử lý tăng nét cho ảnh tập thể."*
> - *"Thay thương hiệu ở thanh điều hướng và cuối trang thành `_lbhuong_`, gắn avatar thật đã cắt tròn gọn gàng."*
> - *"Thêm Số báo danh `75` vào bảng thông tin trên trang chủ; không viết tắt tên trường đại học ở bất kỳ đâu; cập nhật tên học phần đầy đủ thành `Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo`."*
> - *"Thu gọn cỡ chữ tiêu đề đầu/cuối trang, chỉnh khung cam Hero gói gọn vừa trong 1 màn hình máy tính, và giữ chữ `Bích Hương` trên cùng 1 dòng ở tiêu đề mục gửi lời nhắn."*

---

## 7. Hướng dẫn đưa website lên Internet để giảng viên và mọi người cùng xem

Sau khi hoàn thiện website chạy trên máy cá nhân (`http://localhost:3000`), chỉ có máy tính của bạn xem được. Để **giảng viên chấm bài và mọi người trên Internet đều truy cập được**, ta cần triển khai (deploy) dự án lên **Vercel** thông qua **GitHub** (vì đây là web Next.js động có API Routes nên Vercel là lựa chọn phù hợp nhất).

### Bước 1: Tạo kho lưu trữ (Repository) trên GitHub
1. Truy cập [github.com/new](https://github.com/new) và đăng nhập tài khoản GitHub của bạn.
2. Đặt **Repository name** rõ ràng theo quy chuẩn nộp bài (ví dụ: `SBD-75-luu-bich-huong-portfolio`).
3. Chọn chế độ **Public** (để giảng viên có thể xem cả mã nguồn và file `README.md` này).
4. Bấm **Create repository**.

### Bước 2: Đẩy mã nguồn từ thư mục `portfolio-next` lên GitHub
Mở PowerShell ngay tại thư mục `portfolio-next` và chạy lần lượt các lệnh sau:

```powershell
# 1. Khởi tạo Git và cấu hình đúng tên/email tài khoản GitHub của bạn
git init
git config user.name "luubichh30-ops"
git config user.email "<email-dang-ky-github-cua-ban>"

# 2. Đưa toàn bộ mã nguồn vào commit đầu tiên (file .gitignore sẽ tự bỏ qua node_modules và .next)
git add .
git commit -m "Portfolio Luu Bich Huong - SBD 75"

# 3. Kết nối tới kho GitHub và đẩy mã nguồn lên nhánh main
git branch -M main
git remote add origin https://github.com/luubichh30-ops/SBD-75-luu-bich-huong-portfolio.git
git push -u origin main
```

> **Mẹo xử lý lỗi thường gặp trên Windows:** Nếu máy từng đăng nhập tài khoản GitHub khác và báo lỗi `403 Permission denied`, chỉ cần chạy:
> ```powershell
> git config credential.useHttpPath true
> git remote set-url origin https://luubichh30-ops@github.com/luubichh30-ops/SBD-75-luu-bich-huong-portfolio.git
> git push -u origin main
> ```
> rồi đăng nhập lại bằng đúng tài khoản của bạn.

### Bước 3: Triển khai công khai trên Vercel (tự động cấp tên miền `.vercel.app`)
1. Truy cập [vercel.com](https://vercel.com) → chọn **Continue with GitHub**.
2. Bấm **Add New... → Project**.
3. Chọn repository `SBD-75-luu-bich-huong-portfolio` vừa tạo → bấm **Import**.
4. Kiểm tra các thông số cấu hình:
   - **Project Name:** `sbd-75-luu-bich-huong-portfolio` *(tên này sẽ tạo thành đường dẫn công khai dạng `https://sbd-75-luu-bich-huong-portfolio.vercel.app`)*.
   - **Framework Preset:** `Next.js` (Vercel tự động nhận diện).
   - **Root Directory:** `./` (vì đã đẩy trực tiếp từ bên trong thư mục `portfolio-next`).
5. Bấm **Deploy** và chờ khoảng 30–60 giây. Khi màn hình báo **Congratulations**, bạn sao chép đường dẫn `.vercel.app` để gửi nộp bài và chia sẻ cho mọi người.

### Bước 4: Cách tiếp tục chỉnh sửa trực tiếp trên Google Antigravity sau khi đã đăng
Một ưu điểm lớn của quy trình **Antigravity → GitHub → Vercel** là bạn có thể liên tục cập nhật bài tập (nhất là 2 mục **Dự án** và **Tổng kết** đang cập nhật) mà không cần thao tác phức tạp:
1. Mở lại thư mục dự án trong **Google Antigravity**, yêu cầu AI chỉnh sửa hoặc thêm bài tập mới và kiểm tra trên `http://localhost:3000`.
2. Đẩy bản cập nhật lên GitHub bằng 3 lệnh:
   ```powershell
   git add .
   git commit -m "Cap nhat noi dung Portfolio"
   git push
   ```
3. **Vercel tự động phát hiện thay đổi**, build lại và cập nhật trang web công khai sau khoảng 30–60 giây.

> **Lưu ý về dữ liệu API trên Vercel:** File `lib/portfolioDb.js` đã được thiết kế sẵn cơ chế fallback sang thư mục tạm (`os.tmpdir()`) khi chạy trên môi trường serverless của Vercel để các API (`/api/projects`, `/api/guestbook`) luôn vận hành ổn định, không gặp lỗi ghi đĩa (`EROFS`).

---

## 8. Hướng dẫn chạy dự án trên máy cá nhân

Yêu cầu máy đã cài đặt **Node.js `>= 20.9.0`**. Mở terminal tại thư mục `portfolio-next` và chạy:

```powershell
# Cài đặt các thư viện phụ thuộc
npm install

# Khởi chạy máy chủ phát triển (mở trình duyệt tại http://localhost:3000)
npm run dev
```

Để kiểm tra bản đóng gói sản phẩm (production build):

```powershell
npm run build
npm run start
```

---

## 9. Tiêu chuẩn hiệu năng, khả năng truy cập & Quyền riêng tư

- **Hiệu năng mượt mà:** Toàn bộ hiệu ứng ưu tiên chỉ animate `transform` và `opacity`; sử dụng một vòng lặp điều phối duy nhất qua GSAP ticker; tự động tạm dừng render Three.js khi tab trình duyệt ẩn (`document.visibilityState`) hoặc khi vùng Hero cuộn ra khỏi khung nhìn (`IntersectionObserver`); giới hạn `pixelRatio` tối đa `2` và giảm số lượng hạt trên thiết bị di động.
- **Khả năng truy cập (Accessibility):** Sử dụng thẻ HTML ngữ nghĩa (`header`, `nav`, `main`, `section`, `footer`), độ tương phản màu sắc rõ ràng ở cả chế độ Sáng và Tối, tự động tắt hiệu ứng phức tạp khi người dùng bật `prefers-reduced-motion`, và có nền gradient dự phòng khi thiết bị không hỗ trợ WebGL.
- **Quyền riêng tư:** Không sử dụng `localStorage`, không cài đặt cookie theo dõi người dùng.

---

## 10. Lời cảm ơn

Em xin chân thành cảm ơn quý Thầy/Cô giảng dạy học phần **Nhập môn Công nghệ số và ứng dụng Trí tuệ nhân tạo** tại **Trường Đại học Khoa học Xã hội và Nhân văn – Đại học Quốc gia Hà Nội** đã truyền đạt những kiến thức nền tảng và khơi gợi tư duy ứng dụng công nghệ số, trí tuệ nhân tạo vào thực tiễn học tập của sinh viên ngành Khoa học quản lý.

Dự án chắc chắn vẫn còn những điểm có thể hoàn thiện thêm, đặc biệt ở hai chuyên mục **Dự án** và **Tổng kết** đang tiếp tục được cập nhật. Em rất mong nhận được những nhận xét, góp ý quý báu từ Thầy/Cô để hoàn thiện sản phẩm ngày một tốt hơn.

---

*Thực hiện bởi **Lưu Bích Hương (`_lbhuong_`)** — Số báo danh **75** — Ngành Khoa học quản lý, Trường Đại học Khoa học Xã hội và Nhân văn – Đại học Quốc gia Hà Nội.*
