# 📖 HƯỚNG DẪN SỬ DỤNG WEBSITE ĐÁM CƯỚI

## 🎯 Bắt đầu nhanh

### 1. Chạy website

```bash
# Di chuyển vào thư mục project
cd wedding-website

# Chạy development server
npm run dev
```

Sau đó mở trình duyệt tại địa chỉ: **http://localhost:5173**

### 2. Tùy chỉnh thông tin của bạn

Mở file `src/App.jsx` và tìm đến phần `weddingData`. Đây là nơi bạn sẽ chỉnh sửa tất cả thông tin:

## 📝 Chi tiết tùy chỉnh

### A. Thông tin cơ bản

```javascript
coupleNames: 'Tên Chú Rể & Tên Cô Dâu',  // Thay đổi tên của bạn
weddingDate: '2025-12-31T11:00:00',       // Ngày giờ cưới (định dạng: YYYY-MM-DDTHH:mm:ss)
```

### B. Câu chuyện tình yêu

```javascript
story: 'Viết câu chuyện tình yêu của bạn ở đây. Có thể là câu chuyện về cách hai bạn gặp nhau, yêu nhau và quyết định kết hôn...',
```

### C. Timeline (Các mốc thời gian quan trọng)

```javascript
timeline: [
  {
    date: '14.02.2020',
    description: 'Ngày chúng mình gặp nhau lần đầu tiên'
  },
  {
    date: '14.02.2021',
    description: 'Ngày anh cầu hôn em'
  },
  // Thêm nhiều mốc thời gian khác...
]
```

### D. Ảnh cưới

**Cách 1: Sử dụng ảnh online**
```javascript
photos: [
  'https://example.com/photo1.jpg',
  'https://example.com/photo2.jpg',
]
```

**Cách 2: Sử dụng ảnh local**
1. Đặt ảnh vào folder `public/images/`
2. Cập nhật đường dẫn:
```javascript
photos: [
  '/images/photo1.jpg',
  '/images/photo2.jpg',
]
```

### E. Thông tin địa điểm

```javascript
venue: {
  name: 'Trung tâm Hội nghị tiệc cưới',      // Tên địa điểm
  hall: 'Sảnh HẠNH PHÚC',                     // Tên sảnh
  address: 'Số 123, Đường ABC, Quận XYZ'     // Địa chỉ
},
time: '11:00 - Thứ Bảy, 31.12.2025',         // Thời gian
```

### F. Thông tin tài khoản ngân hàng

```javascript
bankInfo: [
  {
    role: 'Chú Rể',
    name: 'NGUYỄN VĂN A',
    accountNumber: '0123456789',
    bank: 'Ngân hàng Vietcombank'
  },
  {
    role: 'Cô Dâu',
    name: 'TRẦN THỊ B',
    accountNumber: '9876543210',
    bank: 'Ngân hàng Vietcombank'
  }
]
```

**Lưu ý:** Nếu không muốn hiển thị thông tin tài khoản, đặt `bankInfo: null`

### G. Lời chúc mẫu

```javascript
messages: [
  {
    name: 'Tên người gửi',
    message: 'Nội dung lời chúc'
  },
  // Thêm nhiều lời chúc mẫu...
]
```

## 🎨 Tùy chỉnh màu sắc

### Màu chủ đạo hiện tại:
- **Màu tím chính:** `#667eea`
- **Màu hồng:** `#ff6b9d`
- **Màu tím đậm:** `#764ba2`

### Để thay đổi màu:

1. Mở file CSS của component bạn muốn thay đổi (ví dụ: `src/components/Header.css`)
2. Tìm các giá trị màu và thay thế:

```css
/* Ví dụ: Thay đổi màu gradient của header */
.header {
  background: linear-gradient(135deg, #your-color-1 0%, #your-color-2 100%);
}
```

## 📸 Thêm ảnh của bạn

### Phương pháp được khuyến nghị:

1. Tạo folder `public/images/` nếu chưa có
2. Copy ảnh của bạn vào folder này
3. Đặt tên ảnh rõ ràng: `anh-cuoi-1.jpg`, `anh-cuoi-2.jpg`, etc.
4. Cập nhật mảng `photos` trong `App.jsx`:

```javascript
photos: [
  '/images/anh-cuoi-1.jpg',
  '/images/anh-cuoi-2.jpg',
  '/images/anh-cuoi-3.jpg',
  '/images/anh-cuoi-4.jpg',
  '/images/anh-cuoi-5.jpg',
  '/images/anh-cuoi-6.jpg',
]
```

## 🚀 Build và Deploy

### Build cho production:

```bash
npm run build
```

Folder `dist/` sẽ chứa website đã build, sẵn sàng để deploy.

### Deploy lên hosting:

**Netlify (Miễn phí):**
1. Đăng ký tài khoản tại [netlify.com](https://netlify.com)
2. Kéo thả folder `dist/` vào Netlify
3. Hoàn tất!

**Vercel (Miễn phí):**
1. Đăng ký tại [vercel.com](https://vercel.com)
2. Kết nối với GitHub repository
3. Deploy tự động

## 🔧 Xử lý sự cố

### Website không chạy?
```bash
# Xóa node_modules và cài đặt lại
rm -rf node_modules
npm install
npm run dev
```

### Ảnh không hiển thị?
- Kiểm tra đường dẫn ảnh
- Đảm bảo ảnh nằm trong folder `public/`
- Kiểm tra tên file có đúng không (phân biệt chữ hoa/thường)

### Countdown không chạy?
- Kiểm tra định dạng `weddingDate` phải là: `YYYY-MM-DDTHH:mm:ss`
- Ví dụ: `2025-12-31T11:00:00`

## 💡 Tips

1. **Tối ưu ảnh:** Nén ảnh trước khi upload để website load nhanh hơn
2. **Backup:** Luôn giữ bản backup của code
3. **Test trên mobile:** Kiểm tra website trên điện thoại trước khi deploy
4. **Chia sẻ link:** Sau khi deploy, chia sẻ link với khách mời

## 📞 Hỗ trợ

Nếu gặp vấn đề, hãy:
1. Đọc kỹ hướng dẫn này
2. Kiểm tra console của trình duyệt (F12)
3. Google error message

## 🎉 Chúc mừng!

Website của bạn đã sẵn sàng! Chúc bạn có một ngày cưới thật hạnh phúc! 💑💕

