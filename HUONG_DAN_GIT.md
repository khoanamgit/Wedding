# Hướng Dẫn Đăng Nhập GitHub và Push Source Code

## Bước 1: Cài Đặt Git (Nếu chưa có)

Kiểm tra xem Git đã được cài đặt chưa:
```bash
git --version
```

Nếu chưa có, tải Git từ: https://git-scm.com/download/win

## Bước 2: Cấu Hình Git (Lần đầu tiên)

Cấu hình tên và email của bạn:
```bash
git config --global user.name "Tên của bạn"
git config --global user.email "email-cua-ban@example.com"
```

## Bước 3: Tạo Repository trên GitHub

1. Đăng nhập vào GitHub: https://github.com
2. Nhấn nút **"+"** ở góc trên bên phải → chọn **"New repository"**
3. Đặt tên repository (ví dụ: `wedding-website`)
4. Chọn **Public** hoặc **Private**
5. **KHÔNG** tích vào "Initialize this repository with a README" (vì bạn đã có code rồi)
6. Nhấn **"Create repository"**

## Bước 4: Xác Thực với GitHub

### Cách 1: Sử dụng Personal Access Token (Khuyến nghị)

1. Vào GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Nhấn **"Generate new token (classic)"**
3. Đặt tên token (ví dụ: "Wedding Website")
4. Chọn scope: tích vào **"repo"** (full control of private repositories)
5. Nhấn **"Generate token"**
6. **Copy token ngay** (sẽ không hiển thị lại)

### Cách 2: Sử dụng GitHub CLI (Dễ hơn)

Cài đặt GitHub CLI:
```bash
winget install --id GitHub.cli
```

Đăng nhập:
```bash
gh auth login
```

Chọn:
- GitHub.com
- HTTPS
- Authenticate Git with your GitHub credentials? → Yes
- Login with a web browser

## Bước 5: Thêm Remote và Push Code

Sau khi đã tạo repository trên GitHub, thực hiện các lệnh sau:

```bash
# Di chuyển vào thư mục dự án
cd wedding-website

# Thêm tất cả các file vào staging area
git add .

# Commit code
git commit -m "Initial commit: Wedding website"

# Thêm remote repository (thay YOUR_USERNAME và YOUR_REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push code lên GitHub
git branch -M main
git push -u origin main
```

**Lưu ý:** Khi push lần đầu, nếu dùng Personal Access Token:
- Username: nhập tên GitHub của bạn
- Password: nhập **Personal Access Token** (không phải mật khẩu GitHub)

## Bước 6: Push Code Lần Sau

Sau khi đã push lần đầu, các lần sau chỉ cần:

```bash
git add .
git commit -m "Mô tả thay đổi"
git push
```

## Khắc Phục Sự Cố

### Nếu gặp lỗi "Authentication failed"

1. Kiểm tra lại Personal Access Token
2. Hoặc sử dụng GitHub CLI:
   ```bash
   gh auth login
   ```

### Nếu gặp lỗi "remote origin already exists"

```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

### Nếu muốn xem remote hiện tại

```bash
git remote -v
```

## Tóm Tắt Nhanh

1. ✅ Git đã được khởi tạo (`git init`)
2. 🔑 Tạo Personal Access Token hoặc dùng `gh auth login`
3. 📦 Tạo repository trên GitHub
4. 🔗 Thêm remote: `git remote add origin https://github.com/USERNAME/REPO.git`
5. 📤 Push code: `git add .` → `git commit -m "message"` → `git push -u origin main`

---

**Lưu ý:** Thay `YOUR_USERNAME` và `YOUR_REPO_NAME` bằng thông tin thực tế của bạn!

