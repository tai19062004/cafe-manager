# TÀI LIỆU TỔNG HỢP DỰ ÁN & QUY TRÌNH NGHIỆP VỤ
> **Đề tài đồ án:** Xây dựng cơ sở dữ liệu hệ thống quản lý quán Café  
> **Môn học:** Xây dựng và Quản lý Cơ sở dữ liệu Oracle  
> **Cơ sở dữ liệu:** Oracle AI Database Free 26ai (`Service: FREEPDB1`, `Schema: CAFE`, `Tablespace: CAFE_TBS`)  
> **Kiến trúc:** Fullstack Web App (`ReactJS + Vite + Redux Toolkit + Redux-Saga` ↔ `Node.js + Express` ↔ `Oracle 26ai`)

---

## 1. Tổng quan & Công nghệ sử dụng

### 1.1. Mục tiêu hệ thống
Xây dựng ứng dụng web quản lý quán Café hoàn chỉnh trên nền tảng Oracle Database, đáp ứng đầy đủ quy trình vận hành thực tế tại quán từ lúc **Khách hàng / Nhân viên đặt món → Quầy pha chế chế biến → Phục vụ bàn → Thu ngân thu tiền & in hóa đơn → Quản lý thống kê doanh thu**, đảm bảo toàn vẹn dữ liệu bằng **Oracle Transaction**, **Khóa ngoại (Foreign Key)** và **Phân quyền 5 vai trò (RBAC)**.

### 1.2. Tech Stack
| Tầng | Công nghệ sử dụng | Vai trò |
|---|---|---|
| **Frontend** | ReactJS 18, Vite 5, JavaScript | Giao diện người dùng SPA |
| **State & API** | Redux Toolkit (Slice), Redux-Saga, Axios | Quản lý trạng thái tập trung, gọi API bất đồng bộ & polling thông báo |
| **Routing & UI** | React Router DOM v6, Lucide React, CSS thuần | Điều hướng theo quyền, responsive mobile/desktop, hỗ trợ in hóa đơn |
| **Backend** | Node.js (ES Modules), Express.js, CORS, Dotenv | RESTful API, xác thực JWT HS256 (`crypto`), phân quyền RBAC |
| **Database Driver** | `oracledb` (Connection Pool) | Kết nối trực tiếp Oracle 26ai, thực thi SQL & Transaction |
| **Database** | Oracle AI Database Free 26ai | Lưu trữ dữ liệu quan hệ với 8 bảng chuẩn |

---

## 2. Cấu trúc thư mục dự án

```text
Cafe_Manager/
├── README.md                          # Hướng dẫn cài đặt & chạy nhanh
├── TAI_LIEU_DU_AN.md                  # Tài liệu tổng hợp dự án & quy trình nghiệp vụ
├── TAI_LIEU_THAO_TAC_ORACLE.md        # Tài liệu kỹ thuật & câu lệnh thao tác Oracle DB
│
├── backend/                           # Máy chủ REST API (Port 3000)
│   ├── server.js                      # Khởi tạo Express, CORS, Oracle Pool & graceful shutdown
│   ├── test-db.js                     # Script kiểm tra kết nối Oracle & 8 bảng độc lập
│   ├── seed.sql                       # Dữ liệu mẫu khởi tạo
│   ├── .env / .env.example            # Biến môi trường (ORACLE_USER, PASSWORD, CONNECT_STRING, JWT_SECRET)
│   ├── config/
│   │   └── database.js                # Quản lý Oracle Connection Pool & chuẩn hóa dữ liệu
│   ├── data/
│   │   └── credentials.json           # Lưu mật khẩu hash (scrypt) khi đổi MK / đăng ký mới
│   ├── middleware/
│   │   ├── authMiddleware.js          # authenticate (JWT) & authorizeRoles (RBAC)
│   │   └── errorHandler.js            # Bắt & dịch mã lỗi Oracle (ORA-00001, ORA-02292, ...)
│   ├── services/
│   │   ├── authService.js             # Đăng nhập, đăng ký khách hàng, đổi mật khẩu, lấy tài khoản mẫu
│   │   └── orderService.js            # Oracle Transaction tạo đơn hàng toàn vẹn
│   ├── controllers/                   # Xử lý request/response cho 9 module + Auth + Dashboard
│   ├── routes/                        # Định nghĩa REST API & gắn phân quyền theo từng endpoint
│   └── utils/
│       ├── authToken.js               # Ký/xác thực JWT HS256 & hash scrypt bằng Node crypto
│       ├── response.js                # Chuẩn hóa JSON trả về ({ success, data/message })
│       ├── roles.js                   # Ánh xạ EMPLOYEE.position -> Role hệ thống
│       └── validators.js              # Kiểm tra định dạng Email & Số điện thoại
│
└── frontend/                          # Ứng dụng Web ReactJS (Port 5173)
    ├── index.html & vite.config.js
    └── src/
        ├── App.jsx                    # Định tuyến ProtectedRoute theo từng Role
        ├── index.css                  # CSS hệ thống, responsive mobile drawer & @media print
        ├── api/                       # Axios Client (tự gắn Bearer Token, xử lý 401) & API modules
        ├── context/ToastContext.jsx   # Thông báo Toast nổi
        ├── utils/
        │   ├── permissions.js         # Cấu hình quyền truy cập route & thao tác UI theo Role
        │   └── labels.js              # Chuẩn hóa 100% nhãn trạng thái & chức vụ sang Tiếng Việt
        ├── redux/
        │   ├── store.js               # Redux Store tích hợp sagaMiddleware
        │   ├── rootReducer.js & rootSaga.js
        │   ├── slices/                # 10 Slices: auth, notification, dashboard, category, product, customer, employee, table, order, payment
        │   └── sagas/                 # 10 Sagas xử lý bất đồng bộ & đồng bộ liên module
        ├── components/
        │   ├── Layout.jsx             # Bố cục chính + Polling thông báo 5 giây/lần
        │   ├── Sidebar.jsx            # Menu động theo quyền + Badge số lượng chờ xử lý
        │   ├── Header.jsx             # Thông tin tài khoản, đồng hồ, Chuông thông báo, Đổi MK
        │   ├── ProtectedRoute.jsx     # Chặn chưa đăng nhập (401) & sai quyền (403)
        │   ├── Modal.jsx, ConfirmDialog.jsx, ChangePasswordModal.jsx
        └── pages/                     # 11 trang & modal chức năng
```

---

## 3. Thiết kế Cơ sở dữ liệu (8 bảng chuẩn Oracle)

Hệ thống giữ nguyên tuyệt đối cấu trúc 8 bảng trong schema `CAFE`:

```mermaid
erDiagram
    CATEGORY ||--o{ PRODUCT : "1-N (category_id)"
    CUSTOMER ||--o{ ORDERS : "1-N (customer_id)"
    EMPLOYEE ||--o{ ORDERS : "1-N (employee_id)"
    CAFE_TABLE ||--o{ ORDERS : "1-N (table_id)"
    ORDERS ||--|{ ORDER_DETAIL : "1-N (order_id)"
    PRODUCT ||--o{ ORDER_DETAIL : "1-N (product_id)"
    ORDERS ||--|| PAYMENT : "1-1 (order_id UNIQUE)"

    CATEGORY {
        NUMBER category_id PK
        VARCHAR2 category_name
        VARCHAR2 description
        VARCHAR2 status
    }
    PRODUCT {
        NUMBER product_id PK
        NUMBER category_id FK
        VARCHAR2 product_name
        NUMBER price
        VARCHAR2 unit
        VARCHAR2 description
        VARCHAR2 status
    }
    CUSTOMER {
        NUMBER customer_id PK
        VARCHAR2 customer_name
        VARCHAR2 phone
        VARCHAR2 email
        VARCHAR2 address
        VARCHAR2 status
    }
    EMPLOYEE {
        NUMBER employee_id PK
        VARCHAR2 employee_name
        VARCHAR2 phone
        VARCHAR2 email
        VARCHAR2 position
        NUMBER salary
        VARCHAR2 status
    }
    CAFE_TABLE {
        NUMBER table_id PK
        VARCHAR2 table_name
        NUMBER capacity
        VARCHAR2 location
        VARCHAR2 status
    }
    ORDERS {
        NUMBER order_id PK
        NUMBER customer_id FK
        NUMBER employee_id FK
        NUMBER table_id FK
        DATE order_date
        NUMBER total_amount
        VARCHAR2 status
    }
    ORDER_DETAIL {
        NUMBER order_id PK,FK
        NUMBER product_id PK,FK
        NUMBER quantity
        NUMBER unit_price
        NUMBER subtotal
    }
    PAYMENT {
        NUMBER payment_id PK
        NUMBER order_id FK,UK
        DATE payment_date
        NUMBER amount
        VARCHAR2 payment_method
        VARCHAR2 status
    }
```

### Quy ước trạng thái lưu trong CSDL & Hiển thị Tiếng Việt
Để đảm bảo tính chuẩn hóa dữ liệu trong Oracle nhưng thân thiện với người dùng Việt Nam, hệ thống lưu mã chuẩn tiếng Anh trong Oracle và dịch 100% sang Tiếng Việt ở tầng giao diện (`frontend/src/utils/labels.js`):

| Đối tượng | Giá trị lưu trong Oracle | Hiển thị Tiếng Việt trên Web |
|---|---|---|
| **Đơn hàng (`ORDERS.status`)** | `PENDING` / `PREPARING` / `READY` / `COMPLETED` / `CANCELLED` | `Chờ pha chế` / `Đang pha chế` / `Đã xong món` / `Hoàn tất` / `Đã hủy` |
| **Thanh toán (`PAYMENT.status`)** | `PENDING` / `PAID` / `CANCELLED` | `Chưa thanh toán` / `Đã thanh toán` / `Đã hủy` |
| **Phương thức (`PAYMENT.payment_method`)** | `CASH` / `TRANSFER` / `CARD` | `Tiền mặt` / `Chuyển khoản` / `Thẻ ngân hàng` |
| **Bàn (`CAFE_TABLE.status`)** | `AVAILABLE` / `OCCUPIED` / `MAINTENANCE` | `Bàn trống` / `Đang có khách` / `Đang bảo trì` |
| **Sản phẩm (`PRODUCT.status`)** | `ACTIVE` / `INACTIVE` | `Đang bán` / `Tạm ngưng` |
| **Danh mục & Khách hàng** | `ACTIVE` / `INACTIVE` | `Hoạt động` / `Tạm ngưng` |
| **Nhân viên (`EMPLOYEE.status`)** | `ACTIVE` / `INACTIVE` | `Đang làm việc` / `Đã nghỉ việc` |

---

## 4. Hệ thống Xác thực & Ma trận Phân quyền (5 Vai trò)

### 4.1. Cơ chế Đăng nhập không làm thay đổi cấu trúc 8 bảng
- Tài khoản được đối chiếu trực tiếp với các bản ghi có trạng thái `ACTIVE` trong bảng `EMPLOYEE` và `CUSTOMER` (tìm theo `email` hoặc `phone`).
- Chức vụ `EMPLOYEE.position` được tự động ánh xạ sang 4 quyền nhân sự (`Quản lý`, `Thu ngân`, `Pha chế`, `Phục vụ`). Khi tạo nhân viên mới hoặc đăng ký khách hàng mới, tài khoản có thể đăng nhập được ngay; khi đổi trạng thái sang `INACTIVE` trong Oracle, tài khoản lập tức bị chặn đăng nhập.
- Nếu phát hiện người dùng đổi mật khẩu hoặc đăng ký mới, mật khẩu được băm bằng `scrypt` + salt ngẫu nhiên và lưu vào `backend/data/credentials.json` (tài khoản mẫu chưa đổi mật khẩu sử dụng mật khẩu mặc định `123456`).

### 4.2. Ma trận phân quyền chi tiết (Mỗi quyền được thấy gì & làm gì?)

| Chức năng / Màn hình | Quản lý (`MANAGER`) | Thu ngân (`CASHIER`) | Phục vụ (`WAITER`) | Pha chế (`BARISTA`) | Khách hàng (`CUSTOMER`) |
|---|---|---|---|---|---|
| **Trang mặc định sau Login** | `/dashboard` | `/dashboard` | `/tables` | `/barista` | `/menu` |
| **Dashboard (`/dashboard`)** | Xem toàn bộ (kể cả số NV & doanh thu) | Xem doanh thu & đơn (ẩn số lượng NV) | ❌ Bị chặn | ❌ Bị chặn | ❌ Bị chặn |
| **Quầy Pha Chế (`/barista`)** | Xem & xử lý đơn pha chế | ❌ Ẩn | ❌ Ẩn | Xem hàng chờ, đổi `Chờ pha` → `Đang pha` → `Đã xong món` | ❌ Ẩn |
| **Thực Đơn & Đặt Món (`/menu`)** | Đặt món trực quan | Đặt món trực quan | Đặt món cho khách | ❌ Ẩn | Tự chọn món, chọn bàn & đặt đơn |
| **Đơn Hàng Của Tôi (`/my-orders`)** | ❌ Ẩn | ❌ Ẩn | ❌ Ẩn | ❌ Ẩn | Xem & theo dõi **đơn của chính mình** |
| **Bàn Café (`/tables`)** | Thêm/Sửa/Xóa, xem đơn bàn, trả bàn | Xem, xem đơn bàn, trả bàn | Xem, xem đơn bàn, trả bàn | ❌ Bị chặn | (Chỉ chọn bàn khi đặt món tại `/menu`) |
| **Quản Lý Đơn Hàng (`/orders`)** | Xem, tạo, thu tiền, hoàn tất, hủy, **xóa vĩnh viễn** | Xem, tạo, thu tiền, hoàn tất (`READY`→`COMPLETED`), hủy | Xem, tạo đơn mới | ❌ Bị chặn | ❌ Bị chặn (dùng `/my-orders`) |
| **Sản phẩm (`/products`)** | Thêm / Sửa / Xóa / Bật tắt bán | Chỉ Xem thực đơn | Chỉ Xem thực đơn | Xem & **Bật/Tắt còn món** (`Đang bán`/`Tạm ngưng`) | ❌ (dùng `/menu`) |
| **Danh mục (`/categories`)** | Thêm / Sửa / Xóa | Chỉ Xem | ❌ Bị chặn | ❌ Bị chặn | ❌ Bị chặn |
| **Khách hàng (`/customers`)** | Thêm / Sửa / Xóa / Xem lịch sử đơn | Thêm / Sửa / Xem lịch sử đơn | Thêm / Sửa / Xem lịch sử đơn | ❌ Bị chặn | Chỉ sửa hồ sơ cá nhân qua API |
| **Nhân viên (`/employees`)** | Toàn quyền (xem lương & nhân sự) | ❌ Bị chặn (403) | ❌ Bị chặn (403) | ❌ Bị chặn (403) | ❌ Bị chặn (403) |
| **Thanh toán (`/payments`)** | Xem & đối soát sổ cái | Xem & đối soát sổ cái | ❌ Bị chặn | ❌ Bị chặn | ❌ Bị chặn |

---

## 5. Quy trình nghiệp vụ chi tiết của hệ thống

### 5.1. Sơ đồ vòng đời một Đơn hàng (End-to-End Flow)

```mermaid
flowchart LR
    A["1. Đặt món<br/>(Khách / Phục vụ / Thu ngân)"] -->|POST /api/orders<br/>Oracle Transaction| B["ORDERS: Chờ pha chế (PENDING)<br/>CAFE_TABLE: Đang có khách (OCCUPIED)<br/>PAYMENT: Chưa thu hoặc Đã thu"]
    B -->|Thông báo tự động<br/>tới Quầy Pha Chế| C["2. Pha chế nhận đơn<br/>(/barista)"]
    C -->|Bắt đầu pha chế| D["ORDERS: Đang pha chế (PREPARING)"]
    D -->|Hoàn thành món| E["ORDERS: Đã xong món (READY)"]
    E -->|Chuông & Toast<br/>báo Phục vụ + Thu ngân + Khách| F["3. Phục vụ mang đồ ra bàn"]
    F --> G{"4. Thu ngân xử lý (/orders)"}
    G -->|Thu tiền trước/sau<br/>PUT /orders/:id/pay| H["PAYMENT: Đã thanh toán (PAID)"]
    G -->|Hoàn tất & Trả bàn<br/>PUT /orders/:id/status| I["ORDERS: Hoàn tất (COMPLETED)<br/>PAYMENT: Đã thanh toán (PAID)<br/>CAFE_TABLE: Bàn trống (AVAILABLE)"]
    B -->|Khách đổi ý / Hủy| J["ORDERS: Đã hủy (CANCELLED)<br/>PAYMENT: Đã hủy (CANCELLED)<br/>CAFE_TABLE: Bàn trống (AVAILABLE)"]
    E -->|Hoặc Hủy trước khi hoàn tất| J
```

### 5.2. Mô tả chi tiết từng bước nghiệp vụ

#### Bước 1: Tạo đơn hàng (Tại quầy / Tại bàn / Khách tự đặt)
- **Người thực hiện:** Khách hàng (`/menu`), Nhân viên phục vụ (`/menu` hoặc `/orders`), Thu ngân hoặc Quản lý (`/orders`).
- **Kiểm tra dữ liệu đầu vào:**
  - Chặn đặt vào bàn đang có trạng thái `MAINTENANCE` (*Đang bảo trì*).
  - Chặn đặt các món có trạng thái `INACTIVE` (*Tạm ngưng*).
  - Nếu là Khách hàng tự đặt, hệ thống tự gán `customer_id` từ JWT Token (tránh giả mạo người khác) và tự động chọn nhân viên đang `ACTIVE` đầu tiên làm người tiếp nhận mặc định (đáp ứng ràng buộc `NOT NULL` của cột `ORDERS.employee_id`).
- **Tính giá an toàn:** Backend **không dùng giá gửi từ Frontend**, mà truy vấn trực tiếp cột `PRODUCT.price` từ Oracle để tính `subtotal` và `total_amount`.
- **Giao dịch đồng bộ (Oracle Transaction):** Trong cùng 1 kết nối `autoCommit: false`, hệ thống thực thi lần lượt:
  1. `INSERT INTO ORDERS` (`status = 'PENDING'`, trừ trường hợp Thu ngân chọn *Mua mang đi / Hoàn tất ngay* tại quầy).
  2. `INSERT INTO ORDER_DETAIL` cho từng món.
  3. `INSERT INTO PAYMENT` (`status = 'PENDING'` nếu khách chọn trả sau bằng tiền mặt, hoặc `'PAID'` nếu đã thanh toán trước).
  4. `UPDATE CAFE_TABLE SET status = 'OCCUPIED'` (nếu đơn đang chờ phục vụ tại bàn).
  5. `COMMIT` (nếu có bất kỳ lỗi nào → `ROLLBACK` toàn bộ).

#### Bước 2: Tiếp nhận & Pha chế đồ uống (`/barista`)
- Ngay khi đơn được tạo (`PENDING`), hệ thống thông báo tự động phát **Toast + Chuông thông báo + Badge đỏ** trên màn hình của **Pha chế**.
- Nhân viên Pha chế nhìn thấy thẻ đơn hàng kèm tên bàn và số lượng từng món:
  - Bấm **"Bắt đầu pha chế"** → chuyển `ORDERS.status = 'PREPARING'`.
  - Làm xong đồ uống, bấm **"Hoàn thành món"** → chuyển `ORDERS.status = 'READY'`.
- Nếu hết nguyên liệu một món bất kỳ, Pha chế có thể vào `/products` bấm nút **Bật/Tắt trạng thái** chuyển món sang `Tạm ngưng (INACTIVE)` mà không cần nhờ Quản lý.

#### Bước 3: Phục vụ bàn & Theo dõi của Khách hàng
- Khi đơn chuyển sang `READY` (*Đã xong món*), hệ thống tự động thông báo cho:
  - **Phục vụ (`WAITER`):** Hiển thị Toast *"Đơn #X (Bàn Y) đã pha xong! Mời bưng ra cho khách"* để mang đồ ra đúng bàn.
  - **Khách hàng (`CUSTOMER`):** Tại `/my-orders` tự động cập nhật tiến độ đơn hàng theo thời gian thực.
  - **Thu ngân (`CASHIER`):** Nắm được đơn nào đã xong món để sẵn sàng thu tiền và trả bàn khi khách về.

#### Bước 4: Tách biệt "Thu tiền" và "Hoàn tất & Trả bàn"
- **Thu tiền (`PUT /api/orders/:id/pay`):**
  - Thu ngân có thể thu tiền **bất kỳ lúc nào** (trước khi pha chế xong hoặc sau khi khách uống xong) bằng nút **Thu tiền (`$`)**.
  - Thao tác này chỉ cập nhật `PAYMENT.status = 'PAID'` và giữ nguyên `ORDERS.status` cùng trạng thái bàn `OCCUPIED`, giúp không làm mất đơn ở quầy pha chế.
- **Hoàn tất & Trả bàn (`PUT /api/orders/:id/status` với `status = 'COMPLETED'`):**
  - Chỉ được thực hiện **khi đơn đã ở trạng thái `READY` (*Đã xong món*)** — hệ thống Backend chặn hoàn toàn việc nhảy cóc từ `PENDING` / `PREPARING` sang `COMPLETED`.
  - Trong 1 Oracle Transaction: chuyển `ORDERS.status = 'COMPLETED'`, đồng bộ `PAYMENT.status = 'PAID'` (nếu chưa thu), và **chỉ chuyển bàn về `AVAILABLE` khi bàn đó không còn đơn nào khác đang phục vụ**.
- **In hóa đơn:** Thu ngân hoặc Khách hàng mở chi tiết đơn hàng (`OrderDetailModal`) và bấm **"In hóa đơn"** (`window.print()` tự động ẩn Sidebar & Header khi in).

#### Bước 5: Hủy đơn hàng & Thống kê Doanh thu chính xác
- Khi hủy đơn (`CANCELLED`), Backend dùng Oracle Transaction cập nhật đồng thời `ORDERS.status = 'CANCELLED'`, `PAYMENT.status = 'CANCELLED'` và giải phóng bàn nếu không còn đơn mở khác.
- Trang **Dashboard (`/dashboard`)** chỉ tổng hợp doanh thu, phương thức thanh toán và top món bán chạy từ các đơn **không bị hủy** (`o.status != 'CANCELLED'`) và phiếu thanh toán đã thu (`p.status IN ('PAID', 'COMPLETED')`).

---

## 6. Hệ thống Thông báo Tự động (Polling 5 giây theo Role)

- Component [Layout.jsx](file:///c:/Users/admin/Desktop/Du_An_Cua_Toi/Cafe_Manager/frontend/src/components/Layout.jsx) duy trì chu kỳ đồng bộ mỗi **5 giây** gọi `GET /api/orders/notifications`.
- Khi phát hiện có `event_key` mới phát sinh so với mốc trước đó:
  1. Phát thông báo nổi (Toast) đúng nội dung công việc cho vai trò đang đăng nhập.
  2. Tăng số đếm trên **Chuông thông báo** ([Header.jsx](file:///c:/Users/admin/Desktop/Du_An_Cua_Toi/Cafe_Manager/frontend/src/components/Header.jsx)) và **Badge đỏ** bên cạnh menu tương ứng trên [Sidebar.jsx](file:///c:/Users/admin/Desktop/Du_An_Cua_Toi/Cafe_Manager/frontend/src/components/Sidebar.jsx).
  3. **Tự động làm mới dữ liệu** trên trang người dùng đang mở (`/barista`, `/orders`, `/my-orders`, `/tables`, `/dashboard`) mà không cần tải lại trang.

---

## 7. Danh sách đầy đủ API Endpoints

| Nhóm | Method & Endpoint | Quyền truy cập | Mô tả |
|---|---|---|---|
| **Health** | `GET /api/health` | Công khai | Kiểm tra server hoạt động |
| **Auth** | `POST /api/auth/login` | Công khai | Đăng nhập (`EMPLOYEE` / `CUSTOMER`) |
| | `POST /api/auth/register` | Công khai | Đăng ký Khách hàng mới vào `CUSTOMER` |
| | `GET /api/auth/demo-accounts` | Công khai | Lấy danh sách tài khoản mẫu từ Oracle DB |
| | `GET /api/auth/me` | Đã đăng nhập | Lấy hồ sơ người dùng hiện tại |
| | `PUT /api/auth/change-password` | Đã đăng nhập | Đổi mật khẩu |
| **Dashboard** | `GET /api/dashboard/stats` | `MANAGER`, `CASHIER` | Thống kê doanh thu, đơn hàng, bàn, top món |
| **Category** | `GET /api/categories`, `/:id` | Đã đăng nhập | Xem danh mục |
| | `POST`, `PUT`, `DELETE /api/categories` | `MANAGER` | Thêm, sửa, xóa danh mục |
| **Product** | `GET /api/products`, `/:id` | Đã đăng nhập | Xem sản phẩm (JOIN `CATEGORY`), lọc/tìm kiếm |
| | `POST`, `DELETE /api/products` | `MANAGER` | Thêm, xóa sản phẩm |
| | `PUT /api/products/:id` | `MANAGER`, `BARISTA` | `MANAGER` sửa toàn bộ; `BARISTA` bật/tắt `ACTIVE`/`INACTIVE` |
| **Customer** | `GET /api/customers` | `MANAGER`, `CASHIER`, `WAITER` | Danh sách khách hàng (tìm tên/SĐT/email) |
| | `GET`, `PUT /api/customers/:id` | `MANAGER`, `CASHIER`, `WAITER`, `CUSTOMER` (chính mình) | Xem / cập nhật khách hàng |
| | `POST /api/customers` | `MANAGER`, `CASHIER`, `WAITER` | Thêm khách hàng |
| | `DELETE /api/customers/:id` | `MANAGER` | Xóa khách hàng |
| **Employee** | `GET`, `POST`, `PUT`, `DELETE /api/employees` | `MANAGER` | Quản lý nhân sự & lương |
| **Table** | `GET /api/tables`, `/:id` | Đã đăng nhập | Xem sơ đồ & trạng thái bàn |
| | `POST`, `DELETE /api/tables` | `MANAGER` | Thêm, xóa bàn |
| | `PUT /api/tables/:id` | `MANAGER`, `CASHIER`, `WAITER` | `MANAGER` sửa toàn bộ; `CASHIER`/`WAITER` đổi trạng thái bàn |
| **Orders** | `GET /api/orders/notifications` | Đã đăng nhập | Lấy danh sách & bộ đếm thông báo theo Role |
| | `GET /api/orders`, `/:id` | Đã đăng nhập | Xem đơn (`CUSTOMER` chỉ xem đơn của mình) |
| | `POST /api/orders` | `MANAGER`, `CASHIER`, `WAITER`, `CUSTOMER` | Tạo đơn mới (Oracle Transaction) |
| | `PUT /api/orders/:id/pay` | `MANAGER`, `CASHIER` | Xác nhận thu tiền (`PAYMENT.status = 'PAID'`) |
| | `PUT /api/orders/:id/status` | `MANAGER`, `CASHIER`, `WAITER`, `BARISTA` | Đổi trạng thái đơn theo quyền |
| | `DELETE /api/orders/:id` | `MANAGER` | Xóa đơn + chi tiết + thanh toán (Transaction) |
| **Order Detail** | `GET /api/order-details` | `MANAGER`, `CASHIER`, `BARISTA` | Danh sách chi tiết đơn |
| | `GET /api/order-details/by-order/:orderId` | Đã đăng nhập | Chi tiết món của 1 đơn (`CUSTOMER` chỉ xem đơn của mình) |
| **Payment** | `GET`, `POST`, `PUT /api/payments` | `MANAGER`, `CASHIER` | Xem & cập nhật thanh toán |
| | `DELETE /api/payments/:id` | `MANAGER` | Xóa phiếu thanh toán |
