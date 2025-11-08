# 💒 Website Đám Cưới

Website đám cưới đẹp mắt được xây dựng bằng React + Vite, lấy cảm hứng từ thiết kế hiện đại và responsive.

## ✨ Tính năng

- ⏱️ **Countdown Timer** - Đếm ngược đến ngày cưới
- 💕 **Timeline Tình Yêu** - Kể câu chuyện tình yêu của bạn
- 📸 **Thư viện Ảnh** - Trưng bày ảnh cưới đẹp
- 💌 **Gửi Lời Chúc** - Form để khách mời gửi lời chúc
- 📍 **Thông Tin Địa Điểm** - Hiển thị thông tin tiệc cưới
- 💰 **Thông Tin Tài Khoản** - Thông tin chuyển khoản mừng cưới
- 📱 **Responsive Design** - Hoạt động tốt trên mọi thiết bị

## 🚀 Cài đặt và Chạy

### Yêu cầu
- Node.js (phiên bản 14 trở lên)
- npm hoặc yarn

### Các bước

1. Di chuyển vào thư mục project:
```bash
cd wedding-website
```

2. Cài đặt dependencies:
```bash
npm install
```

3. Chạy development server:
```bash
npm run dev
```

4. Mở trình duyệt và truy cập: `http://localhost:5173`

## ⚙️ Tùy chỉnh

Mở file `src/App.jsx` và chỉnh sửa object `weddingData` với thông tin của bạn:

```javascript
const weddingData = {
  coupleNames: 'Tên Chú Rể & Tên Cô Dâu',
  weddingDate: '2025-12-31T11:00:00',
  story: 'Câu chuyện tình yêu của bạn...',
  timeline: [...],
  photos: [...],
  venue: {...},
  bankInfo: [...]
};
```

### Thay đổi ảnh

Để thay đổi ảnh trong gallery, cập nhật mảng `photos` trong `weddingData` với URL ảnh của bạn:

```javascript
photos: [
  '/path/to/your/photo1.jpg',
  '/path/to/your/photo2.jpg',
  // Đặt ảnh trong folder public/ hoặc sử dụng URL online
]
```

### Thay đổi màu sắc

Màu chủ đạo được định nghĩa trong các file CSS của từng component. Tìm kiếm các giá trị màu:
- `#667eea` - Màu tím chính
- `#ff6b9d` - Màu hồng phụ
- `#764ba2` - Màu tím đậm

## 📦 Build cho Production

Để build website cho production:

```bash
npm run build
```

File build sẽ được tạo trong folder `dist/`.

## 🎨 Cấu trúc Components

```
src/
├── components/
│   ├── Header.jsx       # Header với navigation
│   ├── Hero.jsx         # Hero section với countdown
│   ├── LoveStory.jsx    # Timeline câu chuyện tình yêu
│   ├── Gallery.jsx      # Thư viện ảnh
│   ├── Messages.jsx     # Form và danh sách lời chúc
│   ├── Location.jsx     # Thông tin địa điểm và tài khoản
│   └── Footer.jsx       # Footer
├── App.jsx              # Component chính
└── main.jsx             # Entry point
```

## 📝 License

MIT License - Tự do sử dụng cho mục đích cá nhân

## 💖 Credits

Được tạo với ❤️ sử dụng React + Vite
