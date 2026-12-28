# Bài thực hành 6 — Kết nối quy trình và kiểm thử các dịch vụ

## Thành phần hệ thống

| Dịch vụ / Giao diện | URL | Ghi chú |
| --- | --- | --- |
| Auth Service (Bài 2) | `http://localhost:3000` | Bật CORS, cấp JWT Token (`admin` / `123456`) |
| Product Service (Bài 3) | `http://localhost:3001/products` | Bật CORS, SQL Server `product_db` |
| Order Service (Bài 4) | `http://localhost:3002/orders` | Bật CORS, SQL Server `order_db` |
| Reporting Service (Bài 5) | `http://localhost:3003/reports` | Bật CORS, SQL Server `reporting_db` |
| Sales Client UI (Bài 6) | `http://localhost:3004` | Giao diện web kết nối 4 dịch vụ trên trình duyệt |

## Cách khởi chạy

Mở 5 terminal tại `D:\SOA-BTH-work`:

1. Auth Service:
```powershell
npm.cmd start
```

2. Product Service:
```powershell
$env:DB_PASSWORD = 'Library@2026Secure'
npm.cmd run start:prod --prefix product-management-service
```

3. Order Service:
```powershell
$env:DB_PASSWORD = 'Library@2026Secure'
npm.cmd run start:prod --prefix order-management-service
```

4. Reporting Service:
```powershell
npm.cmd run start:prod --prefix reporting-service
```

5. Sales Client UI (Bài 6):
```powershell
npm.cmd run client
```

Sau đó mở trình duyệt tại `http://localhost:3004` hoặc import `postman/BTH6.postman_collection.json` vào Postman.

## Quy trình nghiệp vụ đã kết nối

1. **Đăng nhập**: Client tự băm MD5 mật khẩu rồi gọi `POST http://localhost:3000/` lấy JWT Token.
2. **Chọn sản phẩm & Tạo đơn**:
   - Lấy danh sách sản phẩm từ `GET http://localhost:3001/products`.
   - Tạo đơn hàng qua `POST http://localhost:3002/orders` (hỗ trợ thêm sản phẩm vào đơn `pending` qua `POST http://localhost:3002/order_items`).
   - Tự động cập nhật tồn kho sản phẩm qua `PUT http://localhost:3001/products/:id`.
3. **Thanh toán & Vận chuyển**:
   - Cập nhật trạng thái đơn sang `completed` qua `PUT http://localhost:3002/orders/:id`.
4. **Tạo báo cáo & Thống kê**:
   - Tạo báo cáo đơn hàng (`POST http://localhost:3003/reports/orders`) và báo cáo sản phẩm (`POST http://localhost:3003/reports/products`) từ đơn `completed` và giá gốc (`unit_cost`) do người dùng nhập.
   - Xem thống kê tổng hợp và tra cứu theo ID qua `GET /reports/orders`, `GET /reports/orders/:id`, `GET /reports/products`, `GET /reports/products/:id`.
