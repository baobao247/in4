# bari0xit Portfolio — Changelog & Architecture Report

## v3.1 (02/12/2026) — Astraea Release & Hub Curation
- **Thêm dự án mới `Astraea — Tarot 78 Lá` (`New`):** Bổ sung thẻ **Astraea** vào danh mục Công cụ & Dự án (giữ nguyên `Oxist` làm Flagship tâm điểm và `Fwrt` làm Featured), hỗ trợ tìm kiếm nhanh `Ctrl+K` với icon mặt trăng SVG và liên kết cục bộ tự động (`../astraea/index.html`).
- **Tạm ẩn `4409` khỏi giao diện `in4`:** Đưa thẻ `4409` vào trạng thái tạm ẩn có chú thích rõ ràng trong HTML & `CATALOG` (không xóa thư mục cục bộ hay repo GitHub), đồng thời căn giữa cân đối thẻ `2405` và cập nhật bộ đếm tab `Cá Nhân & Kỷ Niệm` (`1`) & `Dự Án & Tiện Ích` (`10`).
- **Nâng cấp Service Worker (`sw.js`):** Nâng phiên bản cache lên `bari0xit-hub-v3.1.0`.

## v3.0 (30/11/2026) — Studio-Grade 2026 Editorial Bento Rebuild
- **Zero-FOUC Theme Engine & Cross-Tab Sync (`js/theme.js`):** Bổ sung inline blocking script trong `<head>` ngay sau `<meta name="color-scheme" content="light dark">`, đọc `bari_theme` (tương thích ngược `vibe_theme` và `?theme=dark|light`), đồng bộ `color-scheme` + `data-theme`, tự động hoàn nguyên về theo hệ thống khi khớp OS và đồng bộ thời gian thực giữa các tab qua sự kiện `storage`.
- **Command Palette chuẩn Native `<dialog>` (`js/command-palette.js`):** Bổ sung bảng tìm kiếm nhanh mở bằng `Ctrl+K` / `Cmd+K` hoặc nút `Tìm nhanh` trên header, sử dụng `<dialog closedby="any">` kèm fallback outside-click (`pointerdown`/`pointerup`) cho Safari và khóa cuộn nền qua `overscroll-behavior: contain`. Hỗ trợ tìm kiếm đa từ khóa tiếng Việt không dấu cho toàn bộ 11 dự án (tôn trọng Smart Local Link Rewriter), sao chép email, mở mạng xã hội, chuyển tab và đổi giao diện.
- **Khắc phục triệt để bộ lọc & tìm kiếm (`js/app.js`, `js/data.js`):**
  - Sửa lỗi hiển thị Flagship `Oxist` khi lọc danh mục (`Học tập` nay ẩn `Oxist` nhất quán với bộ đếm ngay cả khi ô tìm kiếm rỗng).
  - Hiển thị bộ đếm động trực tiếp trên từng nút danh mục (`Tất cả`, `Công cụ`, `Học tập`, `Game`).
  - Tìm kiếm đa từ khóa tiếng Việt không dấu (`normalize('NFD')` + xử lý `đ/Đ`), kèm gợi ý phím `/` và nút đặt lại bộ lọc.
  - Chuyển đổi tab sử dụng `history.replaceState` thay cho `location.hash = ...` để không làm rác lịch sử nút Back, đồng thời hỗ trợ điều hướng bàn phím WAI-ARIA (`ArrowLeft`/`ArrowRight`/`Home`/`End`).
  - Tính tự động số tuổi đón sinh nhật sắp tới của Dương Gia Bảo (`24/05/2008`) theo múi giờ Việt Nam (`Asia/Ho_Chi_Minh`, UTC+7) trên thẻ `2405`.
  - Xóa hẹn giờ Toast cũ khi bấm liên tiếp nút sao chép Email và bổ sung fallback sao chép hoạt động trên `file:///`.
- **Thiết kế 2026 Editorial Bento, Hiệu năng & A11y (`css/style.css`, `index.html`):**
  - Gỡ bỏ hoàn toàn CDN Font Awesome; thay thế bằng bộ inline SVG sắc nét phong cách Lucide hoạt động 100% offline và sửa dứt điểm icon `fa-sparkles` lỗi trên thẻ `4409`.
  - Hệ thống 3-Tier Design Tokens (`Primitive -> Semantic -> Component`), tối ưu avatar dùng `assets/avatar-256.jpg` (`21.9 KB`, `fetchpriority="high"`) kèm fallback JS sang `1000183171.png` (không dùng inline `onerror`).
  - Lưới Bento đối xứng 4 cột (desktop) / 2 cột (tablet) tự động co giãn theo số lượng thẻ hiển thị (không còn ô trống lẻ loi), hiệu ứng radial spotlight theo con trỏ (`--mx`, `--my`) tắt hoàn toàn khi bật `prefers-reduced-motion`, loại bỏ các quả cầu `blur(80px)` động gây repaint nặng.
  - Giữ hiển thị bàn cờ chiến thuật SVG của `Oxist` trên cả mobile (xếp dọc gọn gàng thay vì ẩn `display: none`).
  - Khắc phục tương phản Light Mode đạt chuẩn WCAG AA (`::selection` rõ nét, nâng độ tương phản màu cyan `#0e7490` và màu nút CTA thẻ), bổ sung `skip-link`, `:focus-visible`, vùng chạm >= 44px và cấu trúc heading `h1 -> h2 -> h3`.
- **SEO, OpenGraph & PWA (`manifest.webmanifest`, `sw.js`):** Bổ sung canonical URL, OpenGraph đầy đủ (`og:image`, `og:url`, `og:locale="vi_VN"`), Twitter Card, JSON-LD `Person`, Web App Manifest và Service Worker nhẹ chỉ đăng ký trên `https:` / `localhost`.

---

## v2.1 (30/11/2026) — Oxist Flagship Spotlight Update
- **Thăng hạng Oxist (`BaoFish 1.4 · Chess AI Studio`) làm Dự Án Tâm Điểm (Flagship Hero):** Bổ sung logo Oxist, mô phỏng bàn cờ chiến thuật SVG (Eval bar, mũi tên `!! Bg5`, Premove PWSP v3, Vòng Khóa Vua), nút truy cập thẳng GitHub `baobao247/oxist` và tải bản phát hành Portable Windows x64.
- **Chuyển Fwrt (Flowchart Studio) lên vị trí Card #1 (`⭐ Featured`):** Duy trì toàn bộ tính năng và liên kết trực tiếp, nâng tổng số dự án công khai lên **9 dự án** (`11` sản phẩm hoàn thiện cùng 2 trang kỷ niệm cá nhân).
- **Chuẩn hóa Dark Mode (`color-scheme` & live `prefers-color-scheme` sync):** Thêm `<meta name="color-scheme" content="light dark">`, `color-scheme` trên `:root` / `[data-theme="dark"]` và lắng nghe sự kiện đổi giao diện hệ thống trong `js/app.js`.

---

## 1. Deep Audit & Bugs Fixed
- **Điều hướng Offline mượt mà (Smart Local Links)**: Tự động phát hiện môi trường chạy nội bộ (`file:///`, `localhost`, `127.0.0.1`) để chuyển đổi toàn bộ 9 liên kết dự án sang file cục bộ tương ứng (`../<project>/index.html`) thay vì mở ra ngoài GitHub Pages khi người dùng chạy offline.
- **Ảnh đại diện ngoại tuyến dự phòng**: Tích hợp trực tiếp file `1000183171.png` trong thư mục nội bộ kèm fallback onerror sang URL lưu trữ đám mây.
- **Đồng bộ hóa Theme Mode**: Khắc phục hiện tượng nháy sáng (FOUC) khi tải trang bằng cách đọc trạng thái theme từ LocalStorage trước khi render DOM.

---

## 2. Kiến trúc Tái Cấu Trúc (Architecture Refactoring)
Phân tách cấu trúc nguyên khối thành các module độc lập:
```
in4/
├── css/
│   └── style.css            # Toàn bộ biến theme, Glassmorphism, card showcase & ambient glow
├── js/
│   └── app.js               # Theme switch, bộ lọc dự án, hiệu ứng ambient orbs & smart local links
├── 1000183171.png           # Avatar cục bộ ngoại tuyến
├── index.html               # File HTML5 ngữ nghĩa, gọn gàng và tương thích cao
└── CHANGELOG.md             # Tài liệu kiểm toán và hướng dẫn sử dụng
```

---

## 3. Cải tiến UI/UX & Hiệu năng
- **Hiệu ứng Glassmorphism & Ambient Orbs**: Đèn nền mềm mại chuyển động nhẹ theo chuyển động cuộn trang.
- **Bộ lọc danh mục dự án tức thì**: Phân loại theo *Tất cả*, *Công cụ (Tools)*, *Học tập (Study)*, *Trò chơi (Games)*.
- **Nút điều hướng trung tâm Master Hub**: Dễ dàng quay lại trang chủ hệ sinh thái Bari Hub.

---

## 4. Tính năng mới bổ sung
1. **🧭 Tích hợp Master Hub Link**: Nút nổi quay về Master Hub ngay trên thanh công cụ góc trên.
2. **🔗 Smart Local Link Rewriter**: Trải nghiệm xem mượt mà cả online trên GitHub Pages lẫn offline trên máy tính cá nhân.
3. **✨ Thẻ tính năng V2 cho từng dự án**: Giới thiệu rõ nét các nâng cấp mới của 9 dự án vệ tinh.