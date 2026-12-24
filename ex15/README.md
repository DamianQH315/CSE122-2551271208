# Bài 15 — Máy tính bỏ túi

Máy tính hiển thị biểu thức và kết quả trên hai dòng. Có thể nhập bằng các nút trên trang hoặc bàn phím.

## Cách chạy

Mở [index.html](index.html), nhập `12 + 8 × 3` rồi bấm **=** để nhận `36`. Thử `(12 + 8) × 3` để nhận `60`. Nút **C** xoá toàn bộ; phím **Backspace** xoá ký tự cuối. Nút **%** tính số dư.

## Mã nguồn

- [css/style.css](css/style.css): bàn phím CSS Grid bốn cột, nút `0` chiếm hai cột và màn hình chữ monospace.
- [js/script.js](js/script.js): phân tích biểu thức không dùng `eval`, xử lý độ ưu tiên phép tính, dấu ngoặc và báo lỗi khi chia cho 0.
