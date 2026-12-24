# Bài 22 — Chuyển giao diện sáng / tối

Minh hoạ cách đổi bảng màu của toàn trang bằng biến CSS và một nút gạt.

## Cách chạy

Mở [index.html](index.html), bấm nút gạt ở góc phải thanh tiêu đề để bật chế độ tối. Bấm lần nữa để trở về chế độ sáng. Quan sát màu nền, chữ, thẻ thông tin và dòng trạng thái thay đổi cùng nhau.

## Mã nguồn

- [css/style.css](css/style.css): đặt biến màu sáng trong `:root`, ghi đè màu tối trong `body.toi` và thêm hiệu ứng chuyển màu.
- [js/script.js](js/script.js): bật hoặc tắt lớp `.toi`, đồng thời cập nhật trạng thái của nút gạt.
