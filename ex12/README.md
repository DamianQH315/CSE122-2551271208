# Bài 12 — In lịch theo ngày, tháng, năm

Ứng dụng hiển thị tờ lịch gồm năm, tháng, ngày và thứ trong tuần, kèm lời chào theo giờ hệ thống.

## Cách chạy

Mở [index.html](index.html), nhập ngày, tháng, năm rồi bấm **In lịch**. Ví dụ: `24/12/2026` hiển thị **Thứ Năm**. Nếu nhập `29/02/2025`, trang báo ngày không tồn tại và giữ kết quả trước đó.

## Mã nguồn

- [css/style.css](css/style.css): định dạng tờ lịch, biểu mẫu và nền lặp từ [ảnh GIF của đề](images/nen.gif).
- [js/script.js](js/script.js): dùng `Date` và `Intl.DateTimeFormat('vi-VN')` để tính thứ; kiểm tra ngày và cập nhật kết quả mà không tải lại trang.
