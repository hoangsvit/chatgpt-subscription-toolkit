# ChatGPT Subscription Toolkit

## Việt hóa giao diện TeamGo

Repo này chứa các bản dịch giao diện độc lập cho source TeamGo ngày 26/11/2026. Kiến trúc gốc gồm Python 3.11, FastAPI, SQLite, React, TypeScript và Mantine. Không chuyển sang Node.js.

### Phạm vi

- `scripts/localize_vi.py`: 145 mục dịch dự kiến trong 13 file, gồm menu, tổng quan, lịch sử, danh sách gói, tóm tắt đơn hàng, trạng thái và trang đăng nhập cục bộ.
- `scripts/localize_en.py`: bản dịch tiếng Anh một phần.

Các script chỉ sửa chuỗi hiển thị được liệt kê, không thay đổi cấu trúc ứng dụng. Chưa chạy kiểm thử hoặc build. Các thông báo backend và nhiều màn hình chuyên biệt chưa được dịch.

### Giới hạn

Repo chưa chứa toàn bộ source TeamGo và không thể chạy độc lập. Bản gốc không có giấy phép phân phối rõ ràng; không công khai module xử lý thanh toán trực tiếp, vượt xác minh hoặc dữ liệu nhạy cảm. Đối với việc đăng ký gói, nên dùng giao diện thanh toán chính thức của ChatGPT.
