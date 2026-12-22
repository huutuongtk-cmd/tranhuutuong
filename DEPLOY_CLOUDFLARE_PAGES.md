# Hướng dẫn Xuất bản — GitHub → Cloudflare Pages

Dự án đã hoàn thiện cả 3 vòng và sẵn sàng xuất bản tĩnh tại `C:\Projects\tranhuutuong-web`.

---

## Bước 1 — Thay thông tin liên hệ thật & tên miền

1. Mở [src/siteConfig.ts](src/siteConfig.ts), tìm và thay toàn bộ các giá trị dạng `[...]`:
   - `zaloUrl`: ví dụ `'https://zalo.me/09xxxxxxxx'` hoặc link Zalo OA
   - `email`: ví dụ `'ten@domain.com'`
   - `socials`: thay `[LINK_LINKEDIN]`, `[LINK_FACEBOOK]`, `[LINK_GITHUB]` (nếu chưa dùng kênh nào thì xóa dòng tương ứng)
2. Mở [astro.config.mjs](astro.config.mjs), cập nhật dòng `site`:
   - Dùng tạm Cloudflare Pages: `'https://<ten-du-an>.pages.dev'`
   - Hoặc tên miền riêng: `'https://<domain-cua-sep>'`
3. Chạy kiểm tra build lần cuối:
   ```powershell
   Set-Location 'C:\Projects\tranhuutuong-web'
   npm run build
   git add -A
   git commit -m "chore: update real contact links and production site URL"
   ```

---

## Bước 2 — Đẩy mã nguồn lên GitHub

1. Vào GitHub tạo một repository mới (ví dụ `tranhuutuong-web`, có thể chọn Public hoặc Private; **không** tick tạo README/.gitignore).
2. Chạy trong PowerShell:
   ```powershell
   Set-Location 'C:\Projects\tranhuutuong-web'
   git remote add origin https://github.com/<USERNAME>/tranhuutuong-web.git
   git push -u origin main
   ```

---

## Bước 3 — Kết nối Cloudflare Pages

1. Đăng nhập **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Chọn repository `tranhuutuong-web`.
3. Điền cấu hình build:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variables (nếu cần):** `NODE_VERSION` = `22`
4. Nhấn **Save and Deploy**. Sau khoảng 1 phút, website sẽ hoạt động tại `https://<ten-du-an>.pages.dev`.
5. Mỗi lần sửa `src/siteConfig.ts` hoặc thêm bài `.md` vào `src/content/blog/` rồi `git push`, Cloudflare Pages sẽ tự build và cập nhật trang.

---

## Bước 4 — Kiểm tra sau xuất bản

- Mở trang trên điện thoại thật (`390px`–`430px`): kiểm tra biểu tượng favicon **`T.`** trên tab, nút Zalo hoạt động đúng, không cuộn ngang.
- Dán link website vào **Zalo** và **Facebook Sharing Debugger** (`developers.facebook.com/tools/debug/`) để xác nhận ảnh xem trước `og-image.png` (`1200×630`), tiêu đề và mô tả hiển thị đúng tiếng Việt.
- Nếu muốn gắn tên miền riêng: vào project trên Cloudflare Pages → **Custom domains** → nhập tên miền.
