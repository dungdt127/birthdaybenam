# 🍄 Website Chúc Mừng Sinh Nhật Bé Nấm

Website tĩnh (HTML / CSS / JavaScript thuần — không cần framework hay bundler) theo phong cách **storybook pastel màu nước**, tối ưu cho điện thoại (mobile-first) và sẵn sàng đẩy lên **GitHub Pages**.

## ✨ Các tính năng có sẵn

- **Màn hình mở quà (Intro Splash)**: Ảnh Bé Nấm đội mũ sinh nhật, nút *“Mở quà sinh nhật”* bắn pháo giấy và tự động phát nhạc nền.
- **Nhạc nền hộp gỗ (Music Box)**: Tự tạo giai điệu *Happy Birthday* nhẹ nhàng bằng Web Audio API (không cần tải file MP3 ngoài), có nút bật/tắt nổi ở góc màn hình. Hỗ trợ đổi sang file `assets/music.mp3` riêng bất kỳ lúc nào.
- **Hero & Bộ đếm ngày yêu**: Tự động tính tuổi, đếm ngược tới `00:00` ngày `19/12` (đúng ngày sẽ hiện lời chúc mừng sinh nhật hôm nay), kèm bộ đếm thời gian yêu nhau real-time từ `01/05/2024` và thanh tiến độ đến mốc kỷ niệm tiếp theo (vd: `1000 ngày`).
- **Bánh sinh nhật tương tác (SVG)**: 3 cây nến đang cháy lung linh — chạm từng cây để tắt, bấm *“Thổi tắt nến”*, *“Thổi bằng mic”* (Web Audio API đo âm lượng, có hướng dẫn dự phòng nếu không cấp quyền micro), hoặc *“Thắp lại nến”*.
- **Phong thư & bức thư bí mật**: Chạm vào con dấu sáp hình cây nấm `🍄` để mở nắp phong thư, đọc lá thư gõ chữ từng dòng, kèm nút *“Hiện hết thư”* và *“Gấp lại vào phong thư”*.
- **Hành trình kỷ niệm (Timeline Polaroid + Lightbox)**: Hiển thị động từ mảng `MEMORIES`, thẻ Polaroid xoay nghiêng có băng dính washi-tape pastel, chạm vào để mở xem lớn và duyệt Trước/Sau.
- **Hiệu ứng nhẹ nhàng**: Cánh hoa và đốm sáng lấp lánh ở nền, pháo giấy canvas confetti và nút bắn pháo hoa cuối trang.

## 📁 Cấu trúc thư mục

```text
birthday-be-nam/
├── index.html          # Giao diện chính + SVG bánh kem dâu
├── styles.css          # Phong cách màu nước pastel & responsive mobile-first
├── script.js           # CONFIG, MEMORIES, nhạc hộp gỗ, mic, gõ chữ, lightbox
├── README.md           # Hướng dẫn sử dụng & deploy
└── assets/
    └── images/
        ├── hero-mushroom.jpg
        ├── memory-start.jpg
        └── memory-birthday.jpg
```

## 🛠️ Hướng dẫn tùy chỉnh

### 1. Sửa thông tin, lời chúc và bức thư
Mở file `script.js` và chỉnh sửa trực tiếp trong object `CONFIG` ở ngay đầu file:
- `recipientNickname`: Biệt danh (mặc định `"Bé Nấm"`).
- `birthDate`: Ngày/tháng/năm sinh (`19/12/2004`).
- `loveStartDate`: Ngày bắt đầu yêu nhau (`"2024-05-01T00:00:00"`).
- `senderName`: Tên người ký ở cuối bức thư.
- `heroGreeting`, `birthdayTodayMessage`, `wishMessage`, `letter`, `closing`: Các lời chúc và nội dung lá thư.

### 2. Thay ảnh & thêm mốc kỷ niệm
1. Copy ảnh chụp thật của hai bạn vào thư mục `assets/images/` (nên đặt tên không dấu, ví dụ: `hen-ho-dau.jpg`, `ky-niem-1-nam.jpg`).
2. Mở `script.js`, tìm mảng `MEMORIES` ở đầu file và sửa hoặc thêm phần tử mới:

```js
{
  date: "14/02/2025",
  tag: "Valentine",
  title: "Buổi tối thật ấm áp",
  note: "Lời ghi chú bạn muốn gửi gắm...",
  image: "assets/images/valentine.jpg",
  isWatercolor: false, // Đặt false cho ảnh chụp thật, true cho tranh màu nước nền kem
  icon: "♡",
  tapeColor: "pink",   // Chọn: "pink" | "sage" | "gold" | "terracotta"
  tilt: "-1.5deg"
}
```

> **Mẹo:** Để thay thế ảnh có sẵn, chỉ cần ghi đè file cùng tên trong `assets/images/`. Đối với ảnh chụp thật, nhớ đặt `isWatercolor: false` để màu ảnh giữ nguyên độ tươi sáng (không bị hiệu ứng `mix-blend-mode: multiply`).

### 3. Thay nhạc nền bằng file MP3 riêng
1. Chép file nhạc bạn thích vào `assets/music.mp3`.
2. Trong `script.js`, sửa mục `CONFIG.music`:

```js
music: {
  useCustomMp3: true,
  customUrl: "assets/music.mp3",
  volume: 0.42
}
```

*(Nếu trình duyệt không tìm thấy file `assets/music.mp3`, trang sẽ tự động quay về phát giai điệu hộp nhạc mặc định.)*

## 🚀 Hướng dẫn đẩy lên GitHub Pages

1. Tạo một repository mới trên GitHub (ví dụ: `birthday-be-nam`, để chế độ **Public** nếu dùng tài khoản GitHub miễn phí).
2. Mở Terminal tại thư mục `D:\Projects\birthday-be-nam` và chạy lần lượt:

```bash
git init
git add .
git commit -m "Tạo website chúc mừng sinh nhật Bé Nấm"
git branch -M main
git remote add origin https://github.com/<TEN-GITHUB-CUA-BAN>/birthday-be-nam.git
git push -u origin main
```

3. Trên GitHub, vào repository -> **Settings** -> **Pages** (cột trái).
4. Ở mục **Build and deployment**:
   - **Source**: chọn `Deploy from a branch`.
   - **Branch**: chọn `main`, thư mục `/ (root)`, rồi bấm **Save**.
5. Chờ khoảng 1–2 phút, tải lại trang **Pages** sẽ thấy đường link dạng:
   `https://<TEN-GITHUB-CUA-BAN>.github.io/birthday-be-nam/`

> **Lưu ý về nút “Thổi bằng mic”:** Tính năng micro yêu cầu chạy trên `https://` (GitHub Pages mặc định có sẵn HTTPS) hoặc `localhost`. Nếu mở trực tiếp bằng `file://`, trình duyệt có thể chặn micro và trang sẽ hiển thị hướng dẫn chạm từng cây nến / bấm nút “Thổi tắt nến”.

## 💻 Xem thử trên máy cá nhân

Có thể mở thẳng file `index.html` bằng trình duyệt, hoặc chạy server tĩnh để thử đầy đủ tính năng (kể cả micro):

```bash
python -m http.server 8000
```

Sau đó mở trình duyệt vào `http://localhost:8000`.
