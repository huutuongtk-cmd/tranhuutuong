# Dự án: Website Thương Hiệu Cá Nhân — Trần Hữu Tường

> **Mục đích tài liệu:** Đây là tài liệu kim chỉ nam (Single Source of Truth) tổng hợp toàn bộ Định vị thương hiệu, Nội dung chữ (Copywriting), Bố cục (Wireframe), Quy chuẩn thiết kế (Design Tokens) và Quy trình triển khai 3 vòng dành cho Google Antigravity Agent.
>
> **Chỉ dẫn cho Agent:** Đọc kỹ toàn bộ tài liệu này trước khi viết code. Tuân thủ nghiêm ngặt bảng màu, quy tắc chữ, bố cục và tinh thần thẩm mỹ **Thủ công Kỹ thuật**. Tuyệt đối không tự ý áp dụng giao diện "AI neon / dark-mode phát sáng / thẻ bo tròn đổ bóng dày".

---

## 0. Các quyết định đã chốt qua `/grill-me` (2026-12-22)

1. **Stack & nơi đặt mã nguồn:** Astro + Tailwind CSS (v4), mã nguồn đặt tại `C:\Projects\tranhuutuong-web` (ngoài Google Drive để tránh đồng bộ `node_modules`). Ảnh gốc giữ nguyên tại `G:\My Drive\ca nhan`.
2. **Ảnh chân dung Hero:** Dùng ảnh `Gemini_Generated_Image_c676b45dbdae194b.png`, cắt khung `4:5` bỏ góc có watermark (thực hiện ở Vòng 2).
3. **Các ảnh còn lại:** Cho phép dùng ảnh AI đã cắt/làm sạch watermark (thực hiện ở Vòng 2).
4. **Thông tin liên hệ:** Gom tập trung tại `src/siteConfig.ts`, tạm giữ placeholder `[LINK_ZALO]`, `[EMAIL]`, `[LINK_LINKEDIN]`, `[LINK_FACEBOOK]`, `[LINK_GITHUB]` để chủ sở hữu thay sau.
5. **Phạm vi bản đầu:** Trang chủ 1 trang; dựng sẵn Content Collection `blog` rỗng (ẩn khỏi menu) để mở rộng bằng Markdown sau.
6. **Header & điều hướng:** Theo đúng thứ tự trang: `Cách làm · Hệ thống · Về tôi` + nút `[Zalo]`. Mobile (`< md`, 390px) chỉ giữ Tên + nút Zalo (không hamburger, không JS).
7. **Bộ font tự host (`@fontsource`):** `Newsreader` (tiêu đề) + `Be Vietnam Pro` (văn bản chính) + `JetBrains Mono` (nhãn kỹ thuật), chỉ nạp subset `latin` + `vietnamese`.
8. **Độ trung thực Case Study:** Đổi H2 thành `"Một vài hệ thống tôi đang xây dựng và vận hành"`. Gắn nhãn trạng thái từng case (`01: Đang chạy thử`, `02: Đang vận hành`, `03: Đang vận hành`). Ẩn các dòng `[Điền số liệu...]` khỏi giao diện, lưu dạng `metricTodo` trong `src/siteConfig.ts`.
9. **Triển khai & tên miền:** Tạo repo Git cục bộ + chạy thử `npm run build`. Chủ sở hữu tự tạo repo GitHub và nối Cloudflare Pages theo hướng dẫn (dùng tạm `*.pages.dev`).
10. **Nhịp làm việc 3 vòng:** Dừng lại sau mỗi vòng (Vòng 1 / Vòng 2 / Vòng 3), gửi ảnh chụp màn hình Desktop + Mobile `390px` để duyệt trước khi chuyển sang vòng kế tiếp.
11. **Lưu trữ tài liệu:** Lưu blueprint này trong thư mục code và ghi 1 ghi chú vào `G:\My Drive\00_BO_NAO_THU_2\00_Inbox\2026-12-22-website-thuong-hieu-ca-nhan.md`.

---

## 1. Bối cảnh & Định vị Thương hiệu

- **Chủ sở hữu:** Trần Hữu Tường (Can Tho, Vietnam).
- **Mục tiêu website:** Xây dựng thương hiệu cá nhân uy tín, giới thiệu năng lực giải quyết bài toán thực tế bằng AI & tự động hóa, tạo chuyển đổi liên hệ trực tiếp (Zalo / Email).
- **Tỷ trọng nội dung:**
  - **80% mặt tiền — AI thực chiến & Hệ thống làm việc (Trục tạo thu nhập):** Giải pháp AI cho cá nhân và hộ kinh doanh nhỏ, quy trình tự động hóa, quản trị tri thức cá nhân (Bộ não thứ 2).
  - **20% chiều sâu — Con người & Lối sống tự chủ (Trục tạo niềm tin):** Hành trình chuyển dịch từ tập đoàn (Nielsen) về miền Tây, Giáo dục tự chủ, truyện thiếu nhi *Nhật ký thuyền trưởng nhí*, làm mộc và chăm vườn.
- **Câu định vị cốt lõi:**
  > "Tôi giúp cá nhân và hộ kinh doanh nhỏ ứng dụng AI và tự động hóa một cách thực tế — biến quy trình rườm rà thành hệ thống gọn nhẹ để làm việc hiệu quả hơn và sống tự chủ hơn."
- **Giọng điệu (Tone of Voice):** Điềm tĩnh, thẳng thắn, thực tế, cụ thể (nói việc thật, quy trình thật), không hô khẩu hiệu, không màu mè.

## 2. Stack Kỹ thuật Khuyến nghị

- **Lựa chọn ưu tiên:** Astro + Tailwind CSS (gửi HTML tĩnh siêu nhẹ, dễ mở rộng viết Blog bằng file Markdown `.md` khớp với Bộ não thứ 2, tối ưu SEO).
- **Triển khai (Deploy):** GitHub → Cloudflare Pages (hoặc Vercel).
- **Thư mục tài nguyên:** `assets/` (chứa ảnh chân dung, ảnh đời thường định dạng `.webp`, dung lượng tối ưu `< 300KB`).

## 3. Quy chuẩn Thiết kế — DESIGN TOKENS (Thủ công Kỹ thuật)

Phong cách: **Warm Craftsmanship + Systems** (ấm áp, vững chãi, rõ ràng như một bản thiết kế kỹ thuật in trên giấy ngà).

### 3.1. Bảng màu (Color Palette)

| Vai trò | Mã màu | Cách dùng |
| :--- | :--- | :--- |
| Nền chính (Canvas) | `#FAF8F5` | Trắng ngà ấm — nền chủ đạo toàn trang |
| Bề mặt phụ (Surface) | `#F2EEE6` | Kem đậm hơn 1 tông — dùng ngắt nhịp giữa các section |
| Đường kẻ (Border/Rule) | `#DDD6CA` | Đường kẻ mảnh 1px thay cho box-shadow |
| Chữ chính (Text Primary) | `#1E242B` | Xám than đậm — độ tương phản cao, dịu mắt |
| Chữ phụ (Text Muted) | `#565F66` | Mô tả phụ, chú thích, metadata |
| Nhấn chính (Accent Primary) | `#2E5339` | Xanh rêu trầm — nút CTA chính, nền khối liên hệ cuối trang, sơ đồ SVG |
| Nhấn phụ (Accent Secondary) | `#8C5A3C` | Nâu gỗ mộc — dùng tiết chế cho số thứ tự, nhãn eyebrow, điểm nhấn SVG |

### 3.2. Typography (Bắt buộc hỗ trợ tốt tiếng Việt có dấu)

- **Tiêu đề (Headings):** `Newsreader` (Serif ấm, giàu chiều sâu tri thức).
- **Văn bản chính (Body):** `Be Vietnam Pro` (tối thiểu `16px` trên mobile, `line-height: 1.65`).
- **Nhãn kỹ thuật / Số thứ tự / Tag:** `JetBrains Mono`.
- **Kiểm soát độ dài dòng:** Đoạn văn bản chính giới hạn `max-w-[65ch]` (~60–65 ký tự/dòng) để đọc thoải mái.

### 3.3. Quy tắc bố cục & Tương tác (Chống "Vibe AI đại trà")

- **Không dùng:** Nền đen neon, gradient xanh-tím, thẻ bo tròn quá lớn (`rounded-2xl`/`3xl`), `box-shadow` dày.
- **Nên dùng:** Bo góc rất nhẹ (`2px–4px`), đường kẻ ngang/dọc `1px` sắc nét, khoảng đệm dọc thoáng (`80px–112px` trên desktop, `56px–64px` trên mobile).
- **Mobile-First:** Kiểm tra kỹ trên viewport `390px`. Vùng bấm nút CTA cao tối thiểu `44px–48px`, tuyệt đối không bị cuộn ngang (`overflow-x`).
- **Ảnh:** Dùng `object-cover object-top` cho ảnh chân dung để không bị cắt đầu trên mọi tỷ lệ màn hình.

## 4. Sơ đồ Bố cục Trang chủ (Wireframe)

```text
+-------------------------------------------------------------------+
| [Trần Hữu Tường]            Cách làm  ·  Hệ thống  ·  Về tôi [Zalo]| <- Header mảnh, dính nhẹ
+-------------------------------------------------------------------+
|  (Nền #FAF8F5 - Trắng ngà ấm)                                     |
|                                                                   |
|  EYEBROW: TRẦN HỮU TƯỜNG · AI THỰC CHIẾN & TỰ ĐỘNG HÓA HỆ THỐNG   |
|  H1 lớn, thoáng (60% rộng)              +---------------------+   |
|  Mô tả ngắn (2–3 dòng)                  |  Ảnh chân dung      |   |
|                                         |  (aspect 4:5, 4px)  |   |
|  [ Trao đổi bài toán của bạn ]  Xem ->  +---------------------+   |
|-------------------------------------------------------------------|
|  2012–2021 Nielsen   |   Multi-Agent & Hybrid   |   Thực chiến    | <- Dải tin cậy kẻ vạch 1px
+-------------------------------------------------------------------+
|  (Nền #F2EEE6 - Kem nhạt ngắt nhịp)                               |
|  01. Quy trình trước   |   02. Gọn & tối ưu phí   |  03. Tự chủ   | <- Không đóng khung bóng đổ
+-------------------------------------------------------------------+
|  (Nền #FAF8F5)                                                    |
|  CASE STUDIES — Trình bày dạng hàng ngang biên tập (Editorial):    |
|  [01] Tiêu đề + Bài toán/Giải pháp/Kết quả  |  [ Sơ đồ luồng SVG ]|
|  ---------------------------------------------------------------- |
|  [ Sơ đồ luồng SVG ]  |  [02] Tiêu đề + Bài toán/Giải pháp/Kết quả| <- Đảo bên để mắt nghỉ
|  ---------------------------------------------------------------- |
|  [03] Tiêu đề + Bài toán/Giải pháp/Kết quả  |  [ Sơ đồ luồng SVG ]|
+-------------------------------------------------------------------+
|  (Nền #2E5339 - Xanh rêu trầm, chữ sáng #FAF8F5 — điểm nhấn duy   |
|  nhất của trang để khóa chuyển đổi)                               |
|  Đồng hành: Hướng dẫn AI 1-1  ·  Tư vấn quy trình gọn nhẹ          |
|  [ Nhắn trao đổi trực tiếp qua Zalo ]   Gửi email                 |
+-------------------------------------------------------------------+
|  VỀ TÔI & KHU VƯỜN SAU NHÀ (Ảnh + Câu chuyện + Mốc 2010–nay)       |
|  (Tách bằng đường kẻ mảnh, giữ nhịp đọc tối đa 65 ký tự/dòng)     |
+-------------------------------------------------------------------+
|  Footer gọn: Tên · Cần Thơ · Zalo · Email · 2–3 kênh hoạt động    |
+-------------------------------------------------------------------+
```

## 5. Nội dung chi tiết (Copywriting)

### 5.1. Hero Section
- **Eyebrow:** `TRẦN HỮU TƯỜNG · AI THỰC CHIẾN & TỰ ĐỘNG HÓA HỆ THỐNG`
- **H1:** Biến quy trình rườm rà thành hệ thống gọn nhẹ — để làm việc hiệu quả hơn và sống tự chủ hơn.
- **Subheadline:** Tôi là Trần Hữu Tường. Sau gần 10 năm làm dữ liệu và vận hành thị trường tại khu vực Đông Nam Á, tôi xây dựng các công cụ AI và quy trình tự động hóa thực dụng — giúp bạn tiết kiệm thời gian cho việc lặp lại và giữ lại quyền chủ động cho những việc thật sự quan trọng.
- **CTA chính:** Trao đổi bài toán của bạn
- **CTA phụ:** Xem các hệ thống đã dựng
- **Dải tín hiệu tin cậy (3 cột):**
  - `2012 – 2021` — Gần 10 năm vận hành dữ liệu & kiểm toán bán lẻ tại Nielsen
  - `Multi-Agent & Hybrid` — Thiết kế quy trình AI tự động, tối ưu chi phí vận hành
  - `Thực chiến, không màu mè` — Giải quyết việc thật của cá nhân & cửa hàng nhỏ

### 5.2. Ba trụ cột giá trị (Cách tôi tiếp cận)
- **H2:** Cách tôi tiếp cận AI và xây dựng hệ thống
- **Câu dẫn:** Công nghệ thay đổi từng tuần, nhưng bài toán cốt lõi của công việc thường không đổi: làm sao để bớt rối, bớt sai sót và bớt phụ thuộc vào trí nhớ thủ công. Tôi làm việc dựa trên 3 nguyên tắc.
- `01.` Bắt đầu từ quy trình thật, không bắt đầu từ công cụ
- `02.` Gọn nhẹ, thực dụng và kiểm soát được chi phí
- `03.` Tự động hóa để giành lại sự tự chủ

### 5.3. Ba Case Study AI Thực chiến
- **H2 (đã điều chỉnh theo quyết định #8):** Một vài hệ thống tôi đang xây dựng và vận hành
- **Câu dẫn:** Thay vì liệt kê tính năng của công cụ, đây là cách tôi dùng tư duy hệ thống và AI để tháo gỡ những bài toán cụ thể.
- **Case 01** (`Đang chạy thử`): Số hóa sổ bán hàng & đọc hóa đơn bằng AI cho cửa hàng bán lẻ (`Hộ kinh doanh · OCR & Web App`). Sơ đồ: `Hóa đơn giấy → OCR AI → Chuẩn hóa dữ liệu → Sổ bán hàng & Đối soát`.
- **Case 02** (`Đang vận hành`): Dây chuyền AI Agent sản xuất nội dung đa kênh tối ưu chi phí (`Tự động hóa · Multi-Agent & Local Pipeline`). Sơ đồ: `Ý tưởng → AI Agent (n8n / Antigravity) → Tài nguyên Cloud → Render Local (Python/FFmpeg)`.
- **Case 03** (`Đang vận hành`): Hệ thống Bộ não thứ 2 — Quản trị tri thức và học sâu cá nhân (`Năng suất cá nhân · Knowledge System`). Sơ đồ: `Nguồn tri thức → Drive / Obsidian / NotebookLM → Đúc kết Feynman → Tái sử dụng`.

### 5.4. Dải chuyển tiếp Đồng hành & Liên hệ (Nền xanh rêu `#2E5339`)
- **H2:** Bạn đang muốn gỡ rối một khâu nào trong công việc?
- 2 hướng đồng hành: Hướng dẫn kỹ năng AI thực chiến (1-1 hoặc nhóm nhỏ) & Tư vấn & dựng công cụ tự động hóa gọn nhẹ.
- CTA chính: Nhắn trao đổi trực tiếp qua Zalo (`[LINK_ZALO]`)
- CTA phụ: Gửi email cho tôi (`[EMAIL]`)

### 5.5. Giới thiệu (Về tôi) & Khu vườn sau nhà
- **H2:** Tôi là Trần Hữu Tường — người làm hệ thống thích sự rõ ràng, sống chậm vừa đủ để nghĩ sâu và làm việc thật.
- Timeline: `2010–2012` · `2012–2017` · `2017–2019` · `2019–2021` · `2021–nay`.
- Khu vườn sau nhà: Giáo dục tự chủ · Kể chuyện thiếu nhi (*Nhật ký thuyền trưởng nhí*) · Làm mộc & chăm vườn.

## 6. Quy trình 3 Vòng

- **Vòng 1 — Khung xương & Hệ thống chữ (Layout & Typography):** Khởi tạo dự án, dựng toàn bộ cấu trúc trang chủ, tạm giữ khung giữ chỗ `aspect-[4/5]` cho ảnh chân dung và khung nét đứt cho 3 sơ đồ SVG. Kiểm tra Desktop + Mobile `390px`.
- **Vòng 2 — Ảnh thật/đã xử lý, Sơ đồ SVG & Tương tác tinh tế:** Thay ảnh từ `assets/` (`object-cover object-top`), vẽ 3 sơ đồ luồng SVG mảnh dùng 2 màu `#2E5339` và `#8C5A3C`, hover đổi viền nhẹ.
- **Vòng 3 — Design QA & Chuẩn bị Xuất bản:** Rà soát tương phản, SEO cơ bản, Open Graph `1200x630`, `favicon.svg` chữ `T.` nền `#2E5339`, hướng dẫn nối GitHub → Cloudflare Pages.
