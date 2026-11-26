# Website techon.com.vn

Website giới thiệu Techon, chạy trên GitHub Pages (tên miền trong `CNAME`).

## Các trang

| Đường dẫn | Dùng để |
|---|---|
| `/` | Trang chủ, mô tả sản phẩm Techon CRM |
| `/chinh-sach-bao-mat/` | **Privacy Policy URL** (Meta, TikTok, Google OAuth) |
| `/dieu-khoan-su-dung/` | **Terms of Service URL** (TikTok, Google OAuth, Meta) |
| `/xoa-du-lieu/` | **User Data Deletion URL** (Meta App, TikTok) |
| `/lien-he/` | Thông tin pháp lý doanh nghiệp (xác minh doanh nghiệp Meta) |
| `/policy/` | Chính sách của ứng dụng APT (An Phước Thái), giữ lại cho ứng dụng đó, không gắn vào menu |

## Việc cần làm trước khi đăng ký đối tác

1. Website chỉ công khai thương hiệu Techon và email liên hệ; tên pháp lý, mã số thuế, địa chỉ,
   người đại diện và hotline đã được ẩn theo yêu cầu. Nếu Meta/Google/TikTok yêu cầu website hiển thị
   thông tin pháp lý khi xác minh doanh nghiệp, cần đưa lại vào trang `/lien-he/` và chân trang.
   Email liên hệ: sửa ở tất cả file `.html` và `.well-known/security.txt`.
2. GitHub > Settings > Pages: bật **Enforce HTTPS**.
3. Xác minh tên miền: bỏ comment và dán mã vào các thẻ `facebook-domain-verification`,
   `google-site-verification`, `tiktok-developers-site-verification` trong `<head>` của `index.html`
   (hoặc đặt file xác minh vào thư mục gốc).
4. Google Sheets nhận form: thêm 2 cột `DongY` và `ThoiGianDongY` nếu script ghi theo tên cột.
5. Khai báo trong Techon CRM đúng đường dẫn **Cài đặt → Kênh kết nối** như trang `/xoa-du-lieu/` mô tả
   (sửa trang nếu tên menu khác).
