# Bookstore Online: Frontend

React 19 + TypeScript + Vite + Tailwind CSS v4 + TanStack Router (định tuyến theo thư mục) + TanStack Query 5 + axios.
Backend: repo `Bookstore_Online` (Spring Boot), chạy ở `http://localhost:8080`, FE gọi qua `/api` (proxy trong `vite.config.ts`).

## Lệnh
```
npm install
npm run dev      # http://localhost:5173, tự sinh lại src/routeTree.gen.ts khi thêm/xóa file route
npm run routes   # sinh lại routeTree.gen.ts mà không cần chạy dev
npm run build    # sinh route + tsc + vite build, phải pass trước khi mở PR
npm run lint     # oxlint
```

## Định tuyến: TanStack Router, theo thư mục
URL đi theo cấu trúc thư mục `src/routes/`. Tạo file là có route, không khai báo tay.
`src/routeTree.gen.ts` là file tự sinh: không sửa tay, có commit, nếu xung đột khi merge thì chạy `npm run routes`.

| Quy ước tên | Ý nghĩa | Ví dụ |
|---|---|---|
| `index.tsx` | Trang tại đúng đường dẫn của thư mục | `books/index.tsx` → `/books` |
| `$ten` | Tham số động, đọc bằng `Route.useParams()` | `books/$slug/` → `/books/:slug` |
| `_ten.tsx` + thư mục `_ten/` | Layout hoặc nhóm chặn quyền, **không** thêm vào URL | `_store/`, `_customer/` |
| `route.tsx` | Cấu hình chung cho cả nhánh (layout, `beforeLoad`) | `_backoffice/staff/route.tsx` |
| `(ten)` | Nhóm thư mục cho gọn, không thêm vào URL | `(home)/index.tsx` → `/` |
| `-ten` | **Bị bỏ qua**, không thành URL: chỗ để code của trang | `-api/`, `-dto/`, `-hooks/`, `-components/` |

## Cấu trúc thư mục
```
src/
├─ app/                        Khởi động: router, query client, layouts
│  ├─ router.ts                createRouter + đăng ký kiểu
│  ├─ router-context.ts        context cho beforeLoad/loader: { auth, queryClient }
│  └─ layouts/                 StoreLayout (khách), BackofficeLayout (quản lý)
├─ routes/                     URL = thư mục
│  ├─ __root.tsx
│  ├─ _store.tsx               layout cửa hàng
│  ├─ _store/
│  │  ├─ (home)/index.tsx                    /
│  │  ├─ books/index.tsx                     /books
│  │  ├─ books/$slug/index.tsx               /books/:slug
│  │  ├─ login/  register/  403/
│  │  ├─ _customer.tsx                       chặn: chỉ CUSTOMER
│  │  ├─ _customer/cart/  checkout/  account/orders/  account/orders/$orderId/
│  │  ├─ _authenticated.tsx                  chặn: đã đăng nhập
│  │  └─ _authenticated/account/profile/
│  ├─ _backoffice.tsx          layout quản lý, chặn ADMIN/SALES_STAFF/SHIPPER
│  └─ _backoffice/
│     ├─ staff/route.tsx       chặn ADMIN, SALES_STAFF
│     ├─ staff/orders/  orders/$orderId/  books/  books/new/  books/$bookId/edit/
│     │  inventory/  payments/  reviews/
│     ├─ shipper/route.tsx     chặn SHIPPER
│     ├─ shipper/deliveries/  deliveries/$deliveryId/
│     ├─ admin/route.tsx       chặn ADMIN
│     └─ admin/(dashboard)/  admin/accounts/
├─ shared/                     Dùng chung, không biết gì về trang cụ thể
│  ├─ api/                     http (axios + tự refresh JWT), PageResponse, getErrorMessage
│  ├─ auth/                    AuthProvider, useAuth, requireRole (guards.ts), Role
│  ├─ components/              ui/ (Button, Input, Badge...), book/, layout/
│  ├─ dto/                     Kiểu dùng ở nhiều nhánh. status.ts: nhãn + màu trạng thái
│  ├─ hooks/                   Hook dùng ở nhiều nhánh
│  └─ lib/                     cn, formatVnd, formatDateTime, color-mode
├─ styles/theme.css            Token màu, font (xem docs/UI_THEME.md)
└─ routeTree.gen.ts            TỰ SINH
```

Mỗi trang là một thư mục:
```
_backoffice/staff/orders/
├─ index.tsx          createFileRoute(...) + component trang
├─ -api/              hàm gọi API:          staff-orders.api.ts
├─ -dto/              kiểu request/response: staff-orders.dto.ts
├─ -hooks/            useQuery/useMutation:  useStaffOrders.ts
└─ -components/       component chỉ trang này dùng
```
File `index.tsx` giữ mỏng: khai báo route (`validateSearch`, `loader` nếu cần) và ghép các component từ `-components/`.

## Quy tắc phụ thuộc
- Trang chỉ import từ thư mục `-xxx` của chính nó, của **thư mục cha** (thứ dùng chung trong cùng nhánh, vd form sách của `new/` và `$bookId/edit/` đặt ở `staff/books/-components/`), và từ `shared/`.
- **Không import chéo giữa hai nhánh** (vd `staff/orders` không import từ `_customer/account/orders`). Cần dùng chung thì chuyển vào `shared/`.
- `shared/` không import từ `routes/`.
- Import bằng alias `@/` (vd `@/shared/components/ui/Button`). Trong cùng thư mục trang dùng `./-api/...`.
- `verbatimModuleSyntax` đang bật: import kiểu phải viết `import type`. Không dùng `enum` (`erasableSyntaxOnly`), dùng union string + object `as const`.

## Link, tham số, quyền
- Link có kiểm tra kiểu: `<Link to="/books/$slug" params={{ slug: book.slug }}>`. Sai đường dẫn hoặc thiếu tham số thì `npm run build` báo lỗi.
- Đọc tham số: `Route.useParams()`. Query string: khai báo `validateSearch` trong route rồi đọc bằng `Route.useSearch()` (xem `books/index.tsx`, `login/index.tsx`).
- Chặn quyền: `beforeLoad: ({ context, location }) => requireRole(context.auth, location, ['ADMIN'])` trong `route.tsx` hoặc `_ten.tsx` của nhánh. Không kiểm tra role bên trong component trang.
- Cần menu bên trái thì thêm vào `MENU` trong `src/app/layouts/BackofficeLayout.tsx`.

## Thêm một trang mới
1. Tạo thư mục theo URL trong nhánh có đúng quyền, vd `src/routes/_backoffice/staff/suppliers/`.
2. Tạo `index.tsx` rỗng rồi chạy `npm run dev` (hoặc `npm run routes`): plugin tự điền khung `createFileRoute(...)`.
3. Tạo `-api/ -dto/ -hooks/ -components/` (để `.gitkeep` nếu chưa dùng).

## Gọi API
- Luôn dùng `http` từ `@/shared/api/http` (đã gắn token và tự refresh khi 401). Không gọi `fetch` hay tạo axios mới.
- Hàm API trong `-api/`, kiểu trong `-dto/`. Trường và enum khớp backend (`Bookstore_Online/docs/bookstore.dbml`), tên trường camelCase.
- Đọc dữ liệu: `useQuery` trong `-hooks/`, query key khai báo trong file hook (vd `['staff-orders', params]`). Ghi dữ liệu: `useMutation` rồi `invalidateQueries`. Muốn tải trước khi vào trang thì dùng `loader` + `context.queryClient.ensureQueryData(...)`.
- Tiền là số nguyên VND. Phân trang theo `PageResponse<T>` (trang bắt đầu từ 0). Lỗi theo `ProblemDetail`, hiện bằng `getErrorMessage(error)`.

## Giao diện
Mọi giao diện phải theo theme chung dưới đây. Không viết mã màu trong component.

@docs/UI_THEME.md

## Phân công (theo module backend)
| Nhóm trang | Module | Người |
|---|---|---|
| `_store/login`, `register`, `_authenticated/account/profile`, `_backoffice/admin/accounts`, `shared/auth` | identity, profile | Dev 1 |
| `_store/(home)`, `books/**`, `_backoffice/staff/books/**`, `staff/inventory`, `staff/reviews` | catalog, inventory, review | Dev 2 |
| `_store/_customer/**`, `_backoffice/staff/orders/**` | ordering | Dev 3 |
| `_backoffice/shipper/**`, `staff/payments`, `admin/(dashboard)` | delivery, payment, dashboard | Dev 4 |

Mỗi trang đang có `TodoNotice` liệt kê việc cần làm. Xóa nó khi trang đã có giao diện thật.
Nhánh git: `feature/<trang>-<mô-tả>`, PR nhỏ, `npm run build` và `npm run lint` phải pass.

### Commit message (Conventional Commits)
Dòng đầu `<type>(<scope>): <mô tả>`: tiếng Việt không dấu, viết thường, không chấm cuối, tối đa 72 ký tự.

| type | Khi nào |
|---|---|
| `feat` | Thêm chức năng, API, trang, migration mới |
| `fix` | Sửa lỗi |
| `refactor` | Đổi cấu trúc code, không đổi hành vi (kể cả merge `main` có sửa code cho khớp) |
| `test` | Thêm/sửa test |
| `docs` | Chỉ sửa tài liệu (`*.md`, dbml, `CLAUDE.md`) |
| `chore` | Việc lặt vặt không đụng code chạy: merge thuần `chore(merge): ...`, dọn file, cấu hình |
| `build`, `ci`, `perf`, `style` | Build/dependency, CI, hiệu năng, định dạng code |

- `scope` là tên module (`ordering`, `identity`, `catalog`, `shared`, `contracts`...); đụng nhiều module thì liệt kê `feat(shared,identity): ...` hoặc bỏ scope.
- Thân (không bắt buộc): cách dòng đầu một dòng trống, gạch đầu dòng nói đã đổi gì và vì sao.
- Đổi/xóa chữ ký cổng, sự kiện công khai hoặc API đã có (phá tương thích): thêm `!`, vd `feat(identity)!: ...`, và dòng `BREAKING CHANGE: ...` trong thân.
- Ví dụ: `feat(ordering): them API huy don cho khach`, `fix(profile): sua loi dat dia chi mac dinh`, `docs: cap nhat quy uoc migration`.
- Chỉ sửa lịch sử (amend, rebase, force push) trên nhánh feature của mình, push bằng `--force-with-lease`. Không bao giờ force push `main`.
