# Bài 17 — Kiểm tra biểu mẫu đăng ký

Biểu mẫu kiểm tra trực tiếp bốn trường: họ và tên, email, mật khẩu và xác nhận mật khẩu. Đây là bài minh hoạ phía trình duyệt, không gửi dữ liệu đến máy chủ.

## Cách chạy

Mở [index.html](index.html) rồi bấm **Đăng ký** khi để trống để xem thông báo lỗi. Điền tên có ít nhất hai ký tự, email hợp lệ, mật khẩu ít nhất sáu ký tự và nhập lại đúng mật khẩu để thấy thông báo hợp lệ.

## Mã nguồn

- [css/style.css](css/style.css): viền đỏ và nền hồng nhạt khi sai, viền xanh khi hợp lệ.
- [js/script.js](js/script.js): kiểm tra theo sự kiện `input` và `submit`, dùng biểu thức chính quy cho email và so sánh hai ô mật khẩu.
