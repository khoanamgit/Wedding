# Hướng dẫn thêm nhạc nền

## Cách 1: Sử dụng file MP3 local

1. Tải bài "Ngày Hạnh Phúc" về máy (hoặc bất kỳ bài nhạc nào bạn muốn)
2. Đổi tên file thành: `ngay-hanh-phuc.mp3`
3. Copy file vào thư mục này: `wedding-website/public/music/`

## Cách 2: Sử dụng link trực tuyến

Nếu bạn có link trực tuyến của bài nhạc, mở file `src/App.jsx` và thay đổi:

```jsx
<MusicPlayer 
  audioSrc="https://link-to-your-music.mp3"
  songName="Ngày Hạnh Phúc"
/>
```

## Các nền tảng có thể tìm nhạc:

### YouTube to MP3
1. Tìm bài "Ngày Hạnh Phúc" trên YouTube
2. Sử dụng các công cụ chuyển đổi YouTube to MP3 như:
   - https://ytmp3.nu/
   - https://y2mate.com/
   - https://www.y2mate.com/vi870
3. Download và đặt vào thư mục `public/music/`

### NhacCuaTui, Zing MP3
- Download bài hát từ các nền tảng này (nếu có premium)
- Đảm bảo file là MP3 format
- Đổi tên và đặt vào thư mục `public/music/`

## Lưu ý quan trọng:

- ✅ File phải có tên chính xác: `ngay-hanh-phuc.mp3`
- ✅ Đặt trong thư mục: `wedding-website/public/music/`
- ✅ Format phải là MP3 (hoặc các format audio HTML5 hỗ trợ: mp3, ogg, wav)
- ✅ Kích thước file nên dưới 10MB để tải nhanh
- ⚠️ Đảm bảo bạn có quyền sử dụng bài nhạc (bản quyền)

## Thay đổi bài hát khác:

Để thay đổi sang bài hát khác, mở `src/App.jsx` và sửa:

```jsx
<MusicPlayer 
  audioSrc="/music/ten-bai-hat-moi.mp3"
  songName="Tên Bài Hát Mới"
/>
```

Sau đó đặt file nhạc mới vào `public/music/ten-bai-hat-moi.mp3`

