# Bài 13 — Đồng hồ số điện tử thời gian thực

Đồng hồ hiển thị giờ, phút và giây theo dạng `HH:mm:ss`, dùng ảnh chữ số thay cho văn bản trên mặt đồng hồ.

## Cách chạy

Mở [index.html](index.html). Giờ được lấy từ máy đang chạy; quan sát chữ số ở hàng giây thay đổi mỗi giây và lời chào hiển thị theo buổi.

## Mã nguồn

- [css/style.css](css/style.css): khung nền đen, bố cục dãy số và hiệu ứng nhấp nháy ở dấu hai chấm.
- [js/script.js](js/script.js): dùng `setInterval` mỗi 1.000 ms; tách hàng chục bằng `Math.floor` và hàng đơn vị bằng `%` để chọn ảnh.
- [images/](images/): ảnh chữ số từ `00.gif` đến `09.gif` và ảnh dấu hai chấm của đề.
