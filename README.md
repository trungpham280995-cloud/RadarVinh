# ĐỘI RADAR VINH — Website

Website tĩnh (HTML + CSS + JavaScript thuần), **không cần build, không cần Node.js, không cần máy chủ riêng**.
Có thể chạy độc lập và triển khai trực tiếp lên **GitHub + Vercel**.

## Cấu trúc thư mục

```
.
├── index.html                  Trang chính (khung HTML + các ô nội dung + liên kết Google Drive/Sheets)
├── vercel.json                 Cấu hình Vercel (tiêu đề bảo mật cơ bản, URL sạch)
├── .gitignore
├── README.md
├── css/
│   ├── main.css                Giao diện chính, bố cục, hiệu ứng, phông chữ Anton
│   ├── weather-widget.css      Khung/viên thuốc thời tiết (widget)
│   ├── weather-board.css       Bảng thời tiết neon, nút mũi tên thu gọn, hiệu ứng mở/thu
│   └── responsive.css          Giao diện dự phòng khi trình duyệt tắt JavaScript
├── js/
│   ├── main.js                 Hiệu ứng mở đầu, bố cục ô, chế độ nổi ảnh (nhấn giữ ~3 giây), điều hướng
│   ├── weather-widget.js       Widget thời tiết: lấy dữ liệu, vị trí, đồng bộ hiệu ứng
│   ├── weather-icons.js        Danh sách đường dẫn icon thời tiết (ngày/đêm)
│   ├── weather-board-src.js    Mã nguồn bảng thời tiết (nạp vào iframe)
│   └── weather-board.js        Điều khiển bảng/viên thuốc thời tiết trên máy tính và điện thoại
└── assets/
    ├── fonts/                  Phông Anton (latin, latin-ext, vietnamese) — dạng woff2
    └── images/
        ├── tiles/              22 ảnh nền của các ô (tile-01 … tile-22); tile-12…22 là WebP (ảnh đang hiển thị), tile-01…11 là JPG (chỉ dùng khi tắt JavaScript)
        ├── mobile-tile.webp    Ảnh dùng riêng cho bản điện thoại
        └── weather/            19 icon thời tiết (day-1…day-10, night-1…night-9)
```

> **Quan trọng:** các thẻ `<script>` trong `index.html` phải giữ **đúng thứ tự** như hiện tại
> (`main.js` → `weather-widget.js` → `weather-icons.js` → `weather-board-src.js` → `weather-board.js`).

## Chạy thử trên máy

Cách đơn giản nhất: mở thư mục bằng **VS Code** + tiện ích **Live Server** → bấm *Go Live*.
Hoặc, nếu máy có Python:

```bash
python -m http.server 8000
# rồi mở http://localhost:8000
```

(Mở trực tiếp bằng cách bấm đúp `index.html` cũng chạy được, nhưng nên dùng máy chủ cục bộ để giống môi trường thật.)

## Đưa lên GitHub

**Cách 1 — Không cần cài gì (trên web):**
1. Vào https://github.com → **New repository** → đặt tên (ví dụ `radar-vinh-web`) → **Create repository**.
2. Bấm **uploading an existing file**, giải nén file ZIP rồi kéo thả **toàn bộ nội dung bên trong** (gồm `index.html`, các thư mục `css`, `js`, `assets` và các file còn lại) vào trang.
   - Lưu ý: `index.html` phải nằm **ở thư mục gốc** của repository, không nằm trong thư mục con.
3. Bấm **Commit changes**.

**Cách 2 — Dùng Git:**
```bash
git init
git add .
git commit -m "Website Doi Radar Vinh"
git branch -M main
git remote add origin https://github.com/<tai-khoan>/<ten-repo>.git
git push -u origin main
```

## Triển khai bằng Vercel

1. Vào https://vercel.com → đăng nhập bằng tài khoản GitHub.
2. **Add New… → Project** → chọn repository vừa tạo → **Import**.
3. Cài đặt (để mặc định):
   - **Framework Preset:** `Other`
   - **Build Command:** để trống
   - **Output Directory:** để trống (hoặc `.`)
   - **Install Command:** để trống
4. Bấm **Deploy**. Vài chục giây sau sẽ có địa chỉ dạng `https://<ten-du-an>.vercel.app`.
5. Từ lần sau, mỗi lần bạn cập nhật file trên GitHub, Vercel sẽ tự triển khai lại.
   Muốn dùng tên miền riêng: **Project → Settings → Domains**.

## API, khóa bí mật và biến môi trường

- **Không có khóa API, không có biến môi trường, không có thông tin bí mật** trong mã nguồn. Không cần cấu hình thêm gì trên Vercel.
- Dịch vụ bên ngoài được dùng (đều miễn phí, không cần đăng ký):
  | Dịch vụ | Mục đích |
  |---|---|
  | Open-Meteo (`api.open-meteo.com`) | Dữ liệu thời tiết Vinh, Nghệ An (không cần API key) |
  | Google Fonts (`fonts.googleapis.com`) | Phông Inter / Be Vietnam Pro trong bảng thời tiết |
  | Google Drive / Google Sheets | Các liên kết tài liệu trên các ô (mở bằng đường dẫn đã có sẵn trong `index.html`) |
- Cần có Internet để hiển thị dữ liệu thời tiết trực tuyến; nếu mất mạng, bảng tự thử lại sau 20 giây.

## Tùy chỉnh thường gặp

- **Đổi địa điểm thời tiết:** sửa `place`, `lat`, `lon` trong `js/weather-widget.js` (dòng `var CFG={...}`)
  và `location:{name,country,tz,lat,lon}` trong `js/weather-board-src.js`.
- **Đổi liên kết Google Drive/Sheets của các ô:** sửa trong `index.html` (tìm `drive.google.com` / `docs.google.com`).
- **Thay ảnh nền các ô:** thay file trong `assets/images/tiles/` bằng ảnh mới **cùng tên** (tile-12…22 và mobile-tile giữ định dạng WebP, cạnh dài ≤ 1400px, mục tiêu ≤ 150 KB/ảnh; tile-01…11 giữ JPG).
  Nếu trình duyệt vẫn hiện ảnh cũ, bấm Ctrl+F5 để tải lại.

## Kiểm tra sau khi triển khai

Mở địa chỉ Vercel trên máy tính và điện thoại, kiểm tra: hiệu ứng mở đầu chạy hết, các ô hiện đủ ảnh,
bảng thời tiết hiện đúng số liệu, nút mũi tên thu gọn/mở bảng hoạt động, nhấn giữ ~3 giây trên máy tính
kích hoạt chế độ nổi ảnh (bảng thời tiết lùi ra sau cùng lớp chữ).


## Chuyển cảnh sáng/tối (js/theme-toggle.js + css/theme-toggle.css, Phần 3)

**Mobile (mọi trình duyệt): chuyển cảnh theo thao tác gạt (gesture-driven).** Một tiến trình duy nhất q (0 = sáng, 1 = tối) nối trực tiếp với vị trí ngón tay trên nút gạt.
Mặt sóng tròn tâm ở góc trên phải, bán kính = q x tổng; bên trong là giao diện TỐI, bên ngoài vẫn là giao diện SÁNG, cả hai hiện đồng thời và mọi lớp (ảnh, nền, tiêu đề, thẻ, chữ, bảng thời tiết)
đổi cùng một nhịp theo mặt sóng. Kéo ngược thì mặt sóng thu lại. `data-theme` chỉ đổi ở cuối nên không còn chuyện "giao diện đổi trước rồi nền mới chuyển màu".
- Kéo: con lăn và mặt sóng đi theo ngón tay 1:1. Thả giữa chừng: chạy tiếp tới trạng thái gần nhất (gạt nhanh thì theo hướng gạt, ngưỡng `FLING_PX_MS`); q về 0 = huỷ, không đổi gì.
- Chạm: q chạy từ trạng thái hiện tại sang trạng thái kia với đúng tốc độ bản laptop (`DUR_DARK` / `DUR_LIGHT`). Chạm/gạt lại giữa chừng thì đổi hướng ngay từ vị trí hiện tại (không nhảy, không chồng lớp).
- Lớp tối phủ lên ảnh là một PHẦN TỬ THẬT (`.nf-tint`, JS thêm vào lớp ảnh trong lúc chạy) mang `--nf-r` riêng, không phải `::after`: Safari/iOS không cập nhật thuộc tính tùy biến đã đăng ký cho phần tử giả,
  nên trước đây ảnh chỉ tối đột ngột lúc chốt thay vì tối dần theo mặt sóng (đo được từ video quay màn hình: độ sáng ảnh núi 163 -> 90 trong một khung cuối).
- Nền `<html>` luôn đặc (`--nf-canvas`): thanh trạng thái/thanh công cụ Safari không còn trắng suốt lúc chuyển sang tối.
- Code: `nfSetup` (dựng lớp) / `nfPaint(S, r)` (vẽ theo bán kính r, tăng hay giảm đều đúng) / `nfFinish` (chốt) và bộ điều khiển `G` (phần GESTURE) trong js/theme-toggle.js.

**Laptop / máy tính (không đổi so với bản trước):** Chromium dùng View Transitions (mặt sóng mềm là mặt nạ của ảnh "mới"; máy yếu dùng mép cứng clip-path); trình duyệt khác dùng Nightfall theo thời gian.
Thời lượng/độ mềm: `DUR_DARK`, `DUR_LIGHT`, `SOFT_K`.

Gỡ lỗi: `?themefx=nf` (laptop: ép Nightfall), `?themefx=vt` (laptop: ép View Transitions), `?themefx=none` (đổi tức thì); `RVThemeToggle.stats` và `RVThemeToggle.q()` trong Console.


## Hiệu năng (đợt kiểm tra riêng)

Đo bằng Chromium + Chrome DevTools Protocol (CPU profiler, tracing, Performance metrics, PerformanceObserver). Chưa chạy Lighthouse (môi trường kiểm thử không có mạng để cài).

Đã sửa (chỉ những điểm có bằng chứng đo được):
- **Đứng yên không còn vẽ lại mỗi giây** (js/weather-board.js, `fixSrc`): đồng hồ của bảng thời tiết và viên thuốc gọi `tick()` mỗi giây và gán lại `textContent` dù giá trị không đổi
  => tính lại style + layout + vẽ + ghép lớp (kèm 14 thẻ kính mờ) mỗi giây. Nay chỉ gán khi giá trị đổi (đồng hồ HH:MM: mỗi phút). Trang chờ 10 giây: 10 layout / 10 commit / 10 raster => 0 / 0 / 0.
- **Mobile không còn tải `tile-18.webp` (144KB)** (index.html): ảnh này chỉ thuộc bố cục desktop (mobile dùng `mobile-tile.webp`). Bọc trong `<picture>` với `media="(max-aspect-ratio: 13/10)"`
  (nằm gọn trong vùng `wantMobile`: tỉ lệ < 1.4) => màn hình dọc nhận GIF 1x1 thay vì tải ảnh. Desktop không đổi.

Đã kiểm tra và KHÔNG cần sửa: mousemove/hover (đã gộp bằng rAF, listener passive), cache (vercel.json đã đặt đúng), preload font + preconnect, kích thước ảnh (đã đúng cỡ màn hình, nén lại sẽ giảm chất lượng),
rò rỉ khi gạt sáng/tối liên tục (listener giữ nguyên, DOM ổn định), cuộn trên màn hình thấp (60 FPS), chế độ ngang, chuyển ngày/đêm của bảng thời tiết.


## Khe trắng giữa các ảnh (mobile, js/main.js, mảng `FR`)

- 17 khe trắng giữa các ô ảnh mobile trước đây rộng 9,22-11,80 đơn vị thiết kế (khe ô cờ / ô ruộng bậc thang hẹp nhất, khe phía trên ô cờ rộng nhất); nay 10,4-10,9 và đo thật trên ảnh dựng: 10,35-10,81.
- Mọi ô là hình chữ nhật cùng một góc xoay (-140,3 độ) nên chỉ cần chỉnh các cạnh theo hệ toạ độ xoay. `top/left/w/h` dùng SỐ NGUYÊN vì trình duyệt làm tròn cạnh của khung xoay về số nguyên đơn vị
  thiết kế khi vẽ (số lẻ cho khe lệch thêm tới +-1 đơn vị). `imageBox` được bù lại để mọi ảnh giữ nguyên vị trí (tâm ảnh lệch <= 0,02px). Cạnh không có khe chỉ nở ra ngoài (không lộ nền).
- Khi đổi hình học các ô: giữ mọi khung cùng góc xoay, dùng số nguyên cho top/left/w/h, và bù `imageBox` theo tâm ảnh cũ.


---

## Đợt tối ưu hiệu năng lần 2 (đã đo, không đổi thiết kế)

Mọi thay đổi dưới đây **không làm đổi hiển thị**: đã so sánh với bản trước ở 8 trạng thái (desktop/mobile × sáng/tối × mở/thu gọn)
và phương án dự phòng khi bảng neon không tải được — **0 pixel khác biệt**, DOM của iframe, hình học và class trùng khớp.

| Thay đổi | File | Tác dụng đã đo |
|---|---|---|
| Cache 1 năm (immutable) cho `css/` và `js/` + gắn `?v=<hash>` vào URL | `vercel.json`, `index.html`, `scripts/stamp-assets.mjs` | Truy cập lặp lại: 12 request hỏi lại → 1 (chỉ HTML); FCP 1124 → 744 ms |
| Preload `mobile-tile.webp` và font `anton-latin-ext` **chỉ khi bố cục dọc** (`max-aspect-ratio: 7/5`, khớp `MIN_RATIO=1.4` của `main.js`) | `index.html` | Mobile: intro bắt đầu sớm ~0,47 s; ảnh `mobile-tile` bắt đầu tải ở 0,2 s thay vì 2,1 s |
| Không vẽ iframe bằng số liệu **mẫu** lúc khởi động (luôn bị ẩn, bị thay ngay bằng số liệu thật) | `js/weather-board.js` (`fixSrc`, mục 0f) | Giảm tác vụ dài nhất khi tải (mobile 457 → 248 ms) |
| Cảnh SVG nền của thẻ cũ (luôn `display:none` khi bảng neon chạy) dựng lúc máy rảnh thay vì trong tác vụ nhận dữ liệu | `js/weather-widget.js` | Giảm TBT; vẫn đủ nội dung cho phương án dự phòng |
| Làm nóng `Intl` lịch âm lúc rảnh | `js/weather-board.js` | Bớt ~14 ms giữa tác vụ khởi động iframe |

### QUY TRÌNH BẮT BUỘC sau khi sửa file trong `css/` hoặc `js/`

`css/` và `js/` được cache 1 năm theo URL. Nếu sửa file mà **không** đóng dấu lại, người dùng cũ sẽ tiếp tục thấy bản cũ. Luôn chạy trước khi commit/deploy:

```
node scripts/stamp-assets.mjs          # cập nhật ?v=<hash> trong index.html (không cần cài gói nào)
node scripts/stamp-assets.mjs --check  # chỉ kiểm tra; thoát mã 1 nếu còn file chưa đóng dấu đúng
```

Thư mục `scripts/` được loại khỏi bản deploy bằng `.vercelignore`.

### Những thứ đã thử và KHÔNG áp dụng (có số đo)

- **Đổi ảnh sang AVIF**: giữ chất lượng như WebP gốc (SSIM ≥ 0,986) chỉ tiết kiệm ~5%; mức tiết kiệm 29–50% làm giảm chất lượng nhìn thấy (PSNR 32–35 dB).
- **Viết lại `fit()` trong iframe**: chỉ chạy 2–3 lần/iframe (~60 ms ở CPU 2x), rủi ro lệch hiển thị lớn hơn lợi ích.
- **Bỏ `warmOther()`** (dựng sẵn iframe hướng màn hình còn lại trên điện thoại): là đánh đổi có chủ ý để xoay máy không giật — giữ nguyên.
- **Con trỏ radar, hiệu ứng `.txt` khi hover, hiệu ứng đổi sáng/tối**: không đụng tới (chi phí nhỏ hoặc khó chứng minh tương đương hiển thị).

### Giao diện tối: quầng sáng khi di chuột vào chữ hàng dưới

`main.css` thêm `filter:brightness(1.15)` (hover) / `(1.05)` (nhấn) cho `.item .txt`. Với chữ trắng của giao diện sáng filter này không đổi gì,
nhưng chữ ở giao diện tối là kem `#fff8e1` (255,248,225) nên nhân 1,15 thành 255,255,255: cả chữ lẫn quầng sáng bị đẩy sang **trắng**.
`css/site-dark.css` nay đặt `filter:none` cho `.item` ở trạng thái hover / focus-visible / nhấn trong giao diện tối, nên chữ giữ `#fff8e1`
và quầng sáng dùng đúng `--glow:255,248,225` (cùng độ đậm/độ lan như giao diện sáng). Giao diện sáng và tiêu đề "ĐỘI RADAR VINH" không đổi.

### Liên kết của nút "MUA BÁN / SỬA CHỮA / HUẤN LUYỆN"

Nút này trỏ tới thư mục Google Drive `https://drive.google.com/drive/folders/1I_6bKVEBUuFyOiBIGwt-43IUtvyzQAJv?usp=drive_link`
(trước đây là Google Sheet `https://docs.google.com/spreadsheets/d/1YLMDv56bknkMwAeNYZrqVpU9Q--Tb97Qb0UcSEFpMt8/edit?gid=889586634#gid=889586634`).
Link được khai báo ở 2 nơi, cần sửa cả hai khi đổi: mảng `ITEMS` trong `js/main.js` (dùng cho cả desktop và mobile) và bản dự phòng `<noscript>` trong `index.html`.
Sau khi sửa `js/main.js` nhớ chạy `node scripts/stamp-assets.mjs`.
