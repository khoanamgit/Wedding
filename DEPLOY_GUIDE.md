# 🚀 HƯỚNG DẪN DEPLOY WEDDING WEBSITE

## 🎯 Phương án đề xuất: VERCEL + Custom Domain

---

## BƯỚC 1: CHUẨN BỊ CODE

### 1.1. Push code lên GitHub

```bash
# Nếu chưa có Git repository
cd D:\Wedding\wedding-website
git init
git add .
git commit -m "Initial commit - Wedding website"

# Tạo repo mới trên GitHub (https://github.com/new)
# Đặt tên: wedding-website (hoặc tên bạn thích)

# Link với GitHub và push
git remote add origin https://github.com/YOUR_USERNAME/wedding-website.git
git branch -M main
git push -u origin main
```

### 1.2. Test build local

```bash
# Build project để test
npm run build

# Preview build
npm run preview
```

Nếu chạy OK → Sẵn sàng deploy! ✅

---

## BƯỚC 2: DEPLOY LÊN VERCEL

### Option A: Qua Vercel Dashboard (Dễ nhất - Recommended)

1. **Truy cập:** https://vercel.com
2. **Sign up/Login** với GitHub account
3. Click **"Add New Project"**
4. **Import** GitHub repository `wedding-website`
5. Vercel tự động detect: **Vite** ✅
6. Settings mặc định OK:
   - Build Command: `npm run build`
   - Output Directory: `dist`
7. Click **"Deploy"** 🚀

⏱️ **Chờ 1-2 phút** → ✅ Website live!

📍 **URL mặc định:** `https://wedding-website-abc123.vercel.app`

---

### Option B: Qua Vercel CLI (Advanced)

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
cd wedding-website
vercel

# Làm theo hướng dẫn:
# - Link to existing project? No
# - Project name? wedding-website
# - Directory? ./
# - Override settings? No

# Deploy production
vercel --prod
```

---

## BƯỚC 3: MUA & CONFIG CUSTOM DOMAIN

### 3.1. Mua Domain

**Recommended registrars:**

1. **Namecheap** (https://www.namecheap.com)
   - Giá rẻ: ~$8-12/năm cho `.com`
   - Free WHOIS privacy
   - Giao diện dễ dùng

2. **GoDaddy** (https://www.godaddy.com)
   - Phổ biến, nhiều deal
   - Support tốt

3. **Google Domains** (https://domains.google)
   - Đơn giản, reliable
   - Giá cố định

**💡 Gợi ý tên domain:**
- `kienvalinh.com`
- `kienlinhwedding.com`
- `happywedding2025.com`
- `vnkien-tlinh.com`
- `ourweddingday.com`

**💰 Chi phí:** ~$10-15/năm cho `.com` domain

---

### 3.2. Config Domain trong Vercel

1. **Vào Vercel Dashboard** → Chọn project `wedding-website`
2. **Settings** → **Domains**
3. **Add Domain:**
   - Nhập domain bạn vừa mua: `yourdomain.com`
   - Click **Add**

4. **Config DNS tại Namecheap/GoDaddy:**

Vercel sẽ hiển thị 2 records cần thêm:

**Option A: A Record (Recommended)**
```
Type: A
Name: @
Value: 76.76.21.21
TTL: Automatic
```

**Option B: CNAME**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: Automatic
```

5. **Add DNS Records:**
   - Login vào Namecheap/GoDaddy
   - Vào DNS Management
   - Add 2 records trên
   - Save

6. **Chờ DNS propagate:** 5-30 phút

7. ✅ **Done!** Domain tự động có HTTPS (SSL)

📍 **Website của bạn:** `https://yourdomain.com`

---

## BƯỚC 4: AUTO DEPLOY KHI UPDATE CODE

Sau khi setup xong, mỗi lần update code:

```bash
# Edit code của bạn
# ...

# Commit và push lên GitHub
git add .
git commit -m "Updated gallery photos"
git push origin main
```

🎉 **Vercel tự động deploy** trong 1-2 phút!

Không cần chạy lệnh deploy nữa! Quá tiện! ✨

---

## BƯỚC 5: ENVIRONMENT VARIABLES (Nếu cần)

Nếu sau này cần API keys hoặc secrets:

1. **Vercel Dashboard** → Project → **Settings** → **Environment Variables**
2. Add key-value pairs
3. Redeploy để apply

---

## 🎯 ALTERNATIVE OPTIONS

### Option 2: Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod --dir=dist
```

**Custom domain:** Tương tự Vercel, config DNS trong Netlify dashboard

---

### Option 3: GitHub Pages (FREE)

**Setup:**

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Update `package.json`:
```json
{
  "homepage": "https://YOUR_USERNAME.github.io/wedding-website",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Update `vite.config.js`:
```javascript
export default defineConfig({
  base: '/wedding-website/',
  plugins: [react()],
})
```

4. Deploy:
```bash
npm run deploy
```

**URL:** `https://YOUR_USERNAME.github.io/wedding-website`

**Custom domain GitHub Pages:**
1. Add file `CNAME` trong `public/` folder:
```
yourdomain.com
```
2. Config DNS tại domain registrar:
```
Type: A
Name: @
Value: 185.199.108.153
```

---

## 🔧 TROUBLESHOOTING

### Issue: Build fails

**Solution:**
```bash
# Clear cache và reinstall
rm -rf node_modules dist
npm install
npm run build
```

### Issue: Domain không work sau 1 giờ

**Solution:**
- Check DNS propagation: https://dnschecker.org
- Clear browser cache
- Thử incognito mode
- Chờ thêm (DNS có thể mất đến 24h)

### Issue: 404 trên các routes

**Solution:** 
Vercel tự động handle SPA routing, nhưng nếu cần, tạo `vercel.json`:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

---

## 📊 POST-DEPLOYMENT CHECKLIST

- [ ] Website accessible qua domain
- [ ] HTTPS (SSL) đã active (có ổ khóa xanh)
- [ ] Tất cả ảnh load OK
- [ ] Nhạc phát được
- [ ] Responsive trên mobile
- [ ] Popup invitation hoạt động
- [ ] Gallery lightbox work
- [ ] Music player controls work
- [ ] Scroll to top button work

---

## 🎉 NEXT STEPS

### Performance Optimization

1. **Compress images:**
```bash
# Use tinypng.com hoặc imagecompressor.com
# Giảm kích thước ảnh xuống 70-80% mà vẫn đẹp
```

2. **Add analytics (optional):**
   - Google Analytics
   - Vercel Analytics (built-in, free)

3. **SEO optimization:**
   - Add proper meta tags
   - OpenGraph tags cho share Facebook
   - Sitemap

### Features có thể thêm sau:

- [ ] RSVP form (với database)
- [ ] Guestbook/Lời chúc online
- [ ] Countdown timer
- [ ] QR code mừng cưới
- [ ] Photo upload cho khách
- [ ] Live streaming integration

---

## 💰 COST SUMMARY

| Item | Cost | Frequency |
|------|------|-----------|
| Vercel Hosting | **FREE** | Forever |
| Domain (.com) | $10-15 | Per year |
| SSL Certificate | **FREE** | Forever |
| CDN & Bandwidth | **FREE** | Forever |
| **TOTAL** | **~$12/year** | |

**🎊 Rất rẻ cho một website đám cưới chuyên nghiệp!**

---

## 📞 SUPPORT

Nếu gặp vấn đề:

1. **Vercel Docs:** https://vercel.com/docs
2. **Vite Docs:** https://vitejs.dev/guide/
3. **Community:** https://github.com/vercel/vercel/discussions

---

## ✨ FINAL NOTES

- Backup code thường xuyên (GitHub làm điều này tự động)
- Test kỹ trước ngày cưới
- Share link với gia đình/bạn bè để test
- Có thể password protect nếu muốn private (Vercel Pro feature)

**🎉 Chúc bạn deploy thành công và có một đám cưới hạnh phúc!** 💕

---

**Created:** $(date)
**Author:** Wedding Website Assistant
**Version:** 1.0

