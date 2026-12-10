# TÀI LIỆU CÁC THAO TÁC & CÂU LỆNH VỚI CSDL ORACLE 26ai
> Tài liệu tổng hợp các kỹ thuật kết nối, truy vấn SQL, xử lý Transaction và bắt lỗi Oracle thực tế được sử dụng trong dự án **Cafe Manager** (Schema `CAFE` - Service `FREEPDB1`).  
> *Lưu ý: Với các thao tác CRUD lặp lại tương tự nhau trên nhiều bảng (ví dụ lấy danh sách hoặc thêm/sửa/xóa ở Category, Product, Customer, Employee, Table), tài liệu chỉ trích dẫn **1 câu lệnh tiêu biểu nhất** làm minh họa.*

---

## 1. Khởi tạo & Quản lý Connection Pool (`oracledb`)
Thay vì mở/đóng kết nối thủ công cho mỗi HTTP request (gây chậm và tốn tài nguyên Oracle), dự án tạo **1 Connection Pool duy nhất** khi server khởi động trong [backend/config/database.js](file:///c:/Users/admin/Desktop/Du_An_Cua_Toi/Cafe_Manager/backend/config/database.js).

```javascript
import oracledb from 'oracledb';

// Trả kết quả truy vấn dưới dạng JSON Object { col: val } thay vì mảng
oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;

// Khởi tạo Connection Pool khi chạy server
await oracledb.createPool({
  user: process.env.ORACLE_USER || 'CAFE',
  password: process.env.ORACLE_PASSWORD,
  connectString: process.env.ORACLE_CONNECT_STRING || 'localhost:1521/FREEPDB1',
  poolMin: 2,
  poolMax: 10,
  poolIncrement: 2
});
```

- **Lấy kết nối & Tự động giải phóng:** Mỗi truy vấn gọi `oracledb.getConnection()` mượn 1 kết nối từ Pool và luôn bọc `await connection.close()` trong khối `finally` để trả kết nối về Pool.
- **Đóng Pool an toàn khi tắt server:** `await oracledb.getPool().close(10);`

---

## 2. Kiểm tra Metadata bảng & Tự sinh Khóa chính (PK)
Để code tương thích tốt dù bảng Oracle được thiết kế bằng `GENERATED AS IDENTITY` hay `NUMBER PRIMARY KEY` thông thường, hệ thống kiểm tra View hệ thống `USER_TAB_COLS` của Oracle ([backend/config/database.js](file:///c:/Users/admin/Desktop/Du_An_Cua_Toi/Cafe_Manager/backend/config/database.js)):

```sql
-- Kiểm tra xem cột khóa chính có dùng IDENTITY_COLUMN hay không
SELECT IDENTITY_COLUMN
FROM USER_TAB_COLS
WHERE TABLE_NAME = UPPER(:tableName)
  AND COLUMN_NAME = UPPER(:columnName);
```

- **Trường hợp có `IDENTITY`:** Dùng mệnh đề `RETURNING ... INTO :new_id` ngay trong câu `INSERT` để lấy lại ID vừa sinh.
- **Trường hợp `NUMBER PRIMARY KEY` thường:** Tính ID kế tiếp bằng hàm `NVL`:

```sql
SELECT NVL(MAX(product_id), 0) + 1 AS NEXT_ID
FROM PRODUCT;
```

---

## 3. Truy vấn `SELECT` danh sách có `JOIN` và Tìm kiếm/Lọc động
Đại diện cho nhóm lệnh lấy danh sách (`getAllProducts`, `getAllOrders`, `getAllCustomers`, `getAllEmployees`, `getAllTables`, `getAllPayments`).  
Ví dụ tiêu biểu từ [backend/controllers/productController.js](file:///c:/Users/admin/Desktop/Du_An_Cua_Toi/Cafe_Manager/backend/controllers/productController.js) sử dụng **Bind Variables** (`:category_id`, `:search`) để chống SQL Injection:

```sql
SELECT p.product_id,
       p.product_name,
       p.price,
       p.unit,
       p.description,
       p.status,
       p.category_id,
       c.category_name
FROM PRODUCT p
LEFT JOIN CATEGORY c ON p.category_id = c.category_id
WHERE 1=1
  AND p.category_id = :category_id
  AND p.status = :status
  AND (LOWER(p.product_name) LIKE :search OR LOWER(c.category_name) LIKE :search)
ORDER BY p.product_id ASC;
```

*(Các bảng khác cũng dùng mẫu `WHERE 1=1` nối điều kiện động và `LOWER(...) LIKE :search` tương tự.)*

---

## 4. Truy vấn `SELECT` chi tiết 1 bản ghi theo ID & Định dạng ngày giờ
Đại diện cho nhóm lệnh lấy chi tiết (`getOrderById`, `getProductById`, `getCategoryById`, `getCustomerById`, `getEmployeeById`, `getTableById`, `getPaymentById`).  
Ví dụ tiêu biểu từ [backend/controllers/orderController.js](file:///c:/Users/admin/Desktop/Du_An_Cua_Toi/Cafe_Manager/backend/controllers/orderController.js) kết hợp `JOIN` nhiều bảng và dùng hàm `TO_CHAR` định dạng kiểu `DATE` của Oracle:

```sql
SELECT o.order_id,
       o.customer_id,
       c.customer_name,
       c.phone AS customer_phone,
       o.employee_id,
       e.employee_name,
       o.table_id,
       t.table_name,
       TO_CHAR(o.order_date, 'YYYY-MM-DD HH24:MI:SS') AS order_date,
       o.total_amount,
       o.status,
       p.payment_id,
       p.payment_method,
       p.status AS payment_status
FROM ORDERS o
LEFT JOIN CUSTOMER c ON o.customer_id = c.customer_id
JOIN EMPLOYEE e ON o.employee_id = e.employee_id
JOIN CAFE_TABLE t ON o.table_id = t.table_id
LEFT JOIN PAYMENT p ON o.order_id = p.order_id
WHERE o.order_id = :id;
```

---

## 5. Truy vấn Xác thực tài khoản (Không phân biệt hoa thường & Chuẩn hóa SĐT)
Đại diện cho nghiệp vụ đối chiếu tài khoản đăng nhập trên 2 bảng `EMPLOYEE` và `CUSTOMER` ([backend/services/authService.js](file:///c:/Users/admin/Desktop/Du_An_Cua_Toi/Cafe_Manager/backend/services/authService.js)):

```sql
SELECT employee_id, employee_name, phone, email, position, status
FROM EMPLOYEE
WHERE LOWER(email) = LOWER(:email)
   OR REPLACE(REPLACE(phone, ' ', ''), '-', '') = :phone;
```

---

## 6. Câu lệnh `INSERT` (Thêm bản ghi mới)
Đại diện cho nhóm lệnh tạo mới ở các bảng (`createCategory`, `createProduct`, `createCustomer`, `createEmployee`, `createTable`, `createPayment`).  
Ví dụ tiêu biểu thêm mới sản phẩm với `RETURNING INTO` ([backend/controllers/productController.js](file:///c:/Users/admin/Desktop/Du_An_Cua_Toi/Cafe_Manager/backend/controllers/productController.js)):

```sql
INSERT INTO PRODUCT (category_id, product_name, price, unit, description, status)
VALUES (:category_id, :product_name, :price, :unit, :description, :status)
RETURNING product_id INTO :new_id;
```

---

## 7. Câu lệnh `UPDATE` (Cập nhật dữ liệu)
Đại diện cho nhóm lệnh cập nhật (`updateCategory`, `updateProduct`, `updateCustomer`, `updateEmployee`, `updateTable`, `updatePayment`).  
Ví dụ tiêu biểu cập nhật sản phẩm ([backend/controllers/productController.js](file:///c:/Users/admin/Desktop/Du_An_Cua_Toi/Cafe_Manager/backend/controllers/productController.js)):

```sql
UPDATE PRODUCT
SET category_id = :category_id,
    product_name = :product_name,
    price = :price,
    unit = :unit,
    description = :description,
    status = :status
WHERE product_id = :id;
```

---

## 8. Câu lệnh `DELETE` (Xóa bản ghi & Bảo vệ khóa ngoại)
Đại diện cho nhóm lệnh xóa (`deleteCategory`, `deleteProduct`, `deleteCustomer`, `deleteEmployee`, `deleteTable`, `deletePayment`).  
Ví dụ tiêu biểu ([backend/controllers/categoryController.js](file:///c:/Users/admin/Desktop/Du_An_Cua_Toi/Cafe_Manager/backend/controllers/categoryController.js)):

```sql
DELETE FROM CATEGORY
WHERE category_id = :id;
```

*(Nếu bản ghi đang được tham chiếu bởi bảng con như `PRODUCT` hoặc `ORDERS`, Oracle tự động ném lỗi `ORA-02292` và middleware sẽ trả thông báo bảo toàn toàn vẹn dữ liệu.)*

---

## 9. Giao dịch Oracle Transaction (`autoCommit: false`, `COMMIT` / `ROLLBACK`)
Đây là kỹ thuật trọng tâm của môn học, đảm bảo tính **ACID** khi thao tác đồng thời nhiều bảng liên quan nhau.  
Ví dụ tiêu biểu từ nghiệp vụ tạo đơn hàng ([backend/services/orderService.js](file:///c:/Users/admin/Desktop/Du_An_Cua_Toi/Cafe_Manager/backend/services/orderService.js)):

```javascript
// Tắt autoCommit trên từng câu lệnh để gom thành 1 Transaction duy nhất
// 1. Ghi ORDERS (dùng SYSDATE lấy giờ hệ thống Oracle)
await conn.execute(
  `INSERT INTO ORDERS (order_id, customer_id, employee_id, table_id, order_date, total_amount, status)
   VALUES (:order_id, :customer_id, :employee_id, :table_id, SYSDATE, :total_amount, :status)`,
  { order_id, customer_id, employee_id, table_id, total_amount, status },
  { autoCommit: false }
);

// 2. Ghi chi tiết từng món vào ORDER_DETAIL
await conn.execute(
  `INSERT INTO ORDER_DETAIL (order_id, product_id, quantity, unit_price, subtotal)
   VALUES (:order_id, :product_id, :quantity, :unit_price, :subtotal)`,
  { order_id, product_id, quantity, unit_price, subtotal },
  { autoCommit: false }
);

// 3. Ghi phiếu thanh toán vào PAYMENT
await conn.execute(
  `INSERT INTO PAYMENT (payment_id, order_id, payment_date, amount, payment_method, status)
   VALUES (:payment_id, :order_id, SYSDATE, :amount, :payment_method, :status)`,
  { payment_id, order_id, amount: total_amount, payment_method, status: finalPaymentStatus },
  { autoCommit: false }
);

// 4. Đổi trạng thái bàn sang Đang có khách (OCCUPIED)
await conn.execute(
  `UPDATE CAFE_TABLE SET status = 'OCCUPIED' WHERE table_id = :table_id`,
  { table_id },
  { autoCommit: false }
);

// 5. Xác nhận ghi vĩnh viễn vào Oracle (hoặc await conn.rollback() trong catch nếu có lỗi)
await conn.commit();
```

*(Kỹ thuật Transaction tương tự cũng được áp dụng khi **Hủy đơn / Hoàn tất đơn** trong `updateOrderStatus` và **Xóa đơn** trong `deleteOrder` ở [backend/controllers/orderController.js](file:///c:/Users/admin/Desktop/Du_An_Cua_Toi/Cafe_Manager/backend/controllers/orderController.js).)*

---

## 10. Truy vấn Tổng hợp, Thống kê & Giới hạn dòng (`SUM`, `COUNT`, `CASE WHEN`, `GROUP BY`, `FETCH FIRST`)

### 10.1. Thống kê có điều kiện bằng `SUM(CASE WHEN ...)`
Dùng để đếm số lượng theo nhiều trạng thái trong 1 lần quét bảng duy nhất ([backend/controllers/dashboardController.js](file:///c:/Users/admin/Desktop/Du_An_Cua_Toi/Cafe_Manager/backend/controllers/dashboardController.js) & `getRoleNotifications`):

```sql
SELECT COUNT(*) AS total,
       SUM(CASE WHEN status IN ('PENDING', 'PREPARING', 'READY') THEN 1 ELSE 0 END) AS active_orders
FROM ORDERS;
```

### 10.2. Tính Top món bán chạy với `GROUP BY`, `NVL`, `ORDER BY` và `FETCH FIRST 5 ROWS ONLY`
Chuẩn cú pháp phân trang / giới hạn bản ghi từ Oracle 12c+ đến Oracle 26ai ([backend/controllers/dashboardController.js](file:///c:/Users/admin/Desktop/Du_An_Cua_Toi/Cafe_Manager/backend/controllers/dashboardController.js)):

```sql
SELECT p.product_id,
       p.product_name,
       p.price,
       NVL(SUM(od.quantity), 0) AS total_sold,
       NVL(SUM(od.subtotal), 0) AS total_revenue
FROM ORDER_DETAIL od
JOIN ORDERS o ON od.order_id = o.order_id
JOIN PRODUCT p ON od.product_id = p.product_id
WHERE o.status != 'CANCELLED'
GROUP BY p.product_id, p.product_name, p.price
ORDER BY total_sold DESC
FETCH FIRST 5 ROWS ONLY;
```

---

## 11. Xử lý mã lỗi đặc trưng của Oracle (`ORA-xxxxx`)
Được gom tập trung tại [backend/middleware/errorHandler.js](file:///c:/Users/admin/Desktop/Du_An_Cua_Toi/Cafe_Manager/backend/middleware/errorHandler.js) để chuyển mã lỗi kỹ thuật thành thông báo dễ hiểu cho người dùng cuối:

| Mã lỗi Oracle (`err.errorNum`) | Ý nghĩa kỹ thuật | HTTP Status & Thông báo trả về |
|---|---|---|
| `ORA-00001` (`1`) | Vi phạm ràng buộc duy nhất (`UNIQUE`, VD: trùng `PAYMENT.order_id`) | `400` - Dữ liệu đã tồn tại trong hệ thống |
| `ORA-01400` (`1400`) | Chèn giá trị `NULL` vào cột `NOT NULL` | `400` - Thiếu thông tin bắt buộc khi lưu dữ liệu |
| `ORA-02291` (`2291`) | Khóa ngoại trỏ tới khóa cha không tồn tại | `400` - Dữ liệu liên kết không tồn tại (Foreign Key) |
| `ORA-02292` (`2292`) | Xóa bản ghi cha khi đang có bản ghi con tham chiếu | `400` - Không thể xóa vì đang có dữ liệu liên quan |
| `ORA-12541` / `ORA-12170` | Không kết nối được Oracle Listener / Timeout | `500` - Lỗi kết nối cơ sở dữ liệu Oracle |
