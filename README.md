# ChatGPT Subscription Toolkit

Bản Việt hóa rút gọn dựa trên các thành phần giao diện của TeamGo (26/11/2026). Giữ Python, FastAPI, SQLite, React, TypeScript và Mantine.

## Chức năng hiện tại

- Dashboard và biểu đồ 14 ngày.
- Danh sách gói và khu vực, tóm tắt đăng ký, ghi nhận trạng thái thủ công.
- Lọc lịch sử theo trạng thái và xuất CSV đã Việt hóa.
- Lịch sử SQLite, xuất CSV, sửa/xóa trạng thái thủ công, cập nhật SSE, giao diện sáng/tối.
- Docker và kiểm thử hợp đồng trạng thái/API.
- Mở ChatGPT chính thức để người dùng tự quản lý đăng ký.

## Chạy cục bộ

Cần Python 3.11+ và Node.js tương thích với Vite.

Terminal 1, tại thư mục gốc:

```powershell
python -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
.venv\Scripts\python.exe -m uvicorn gss_api.main:app --app-dir services/api/src --host 127.0.0.1 --port 8080
```

Terminal 2:

```powershell
cd apps/web
npm install
npm run dev
```

Mở http://127.0.0.1:5173.

## Docker

```sh
docker compose -f deploy/docker/docker-compose.yml up --build
```

Mở http://127.0.0.1:8080.

## Kiểm thử

```sh
python -m pip install -r requirements-dev.txt
python -m pytest -q
```

Xem [phạm vi khôi phục](docs/SCOPE.md).

## Giới hạn

Đây không phải bản import toàn bộ ZIP. Theme, kế hoạch gói, dashboard, bảng lịch sử và cấu hình frontend được chuyển thể từ source đã cung cấp. API ghi nhận thủ công được viết lại. Không chứa tự động đăng nhập bằng mật khẩu/2FA, lưu token, proxy đổi vùng, mô phỏng fingerprint, CAPTCHA solver hay thanh toán tự động. Trạng thái do người dùng khai báo, không xác nhận bởi OpenAI. Không triển khai ra Internet.

Chưa xác minh giấy phép của source gốc. CI của commit 0c5cd3f đã xác nhận backend test và frontend build thành công. CI mới bổ sung Docker smoke test; xem tab Actions để kiểm tra kết quả commit hiện tại. Các script dịch cũ không phải thành phần cần thiết để chạy bản rút gọn.
