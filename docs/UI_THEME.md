# UI Theme: "Mực & Giấy"

Theme chung của Bookstore Online. Mọi màn hình phải theo file này.
Token nằm ở `src/styles/theme.css`. Đó là nơi **duy nhất** được khai báo mã màu.

Tinh thần: xanh mực đậm cho cảm giác tin cậy, vàng bút dạ quang làm điểm nhấn như vệt highlight trên trang sách. Nền sáng, chữ dễ đọc, ít trang trí.

## 1. Màu

Dùng qua class Tailwind (`bg-primary`, `text-muted-foreground`, `border-border`...). Không viết `#hex`, `bg-blue-600`, `text-gray-500` hay `style={{ color }}` trong component.

| Token | Sáng | Tối | Dùng cho |
|---|---|---|---|
| `background` | `#F7F8FB` | `#0F1522` | Nền trang |
| `surface` | `#FFFFFF` | `#172033` | Thẻ, bảng, header, form |
| `surface-muted` | `#EEF1F6` | `#1D2940` | Hover dòng bảng, vùng phụ |
| `foreground` | `#172033` | `#E6EAF2` | Chữ chính |
| `muted-foreground` | `#5B6478` | `#9AA4B8` | Chữ phụ: tác giả, mô tả, nhãn |
| `border` | `#DDE2EC` | `#2A3550` | Viền thẻ, đường kẻ |
| `input` | `#CFD6E3` | `#34415F` | Viền ô nhập |
| `ring` | `#1F3A6E` | `#8FB0EE` | Viền focus |
| `primary` | `#1F3A6E` | `#8FB0EE` | Nút chính, link, logo, menu đang chọn |
| `primary-foreground` | `#FFFFFF` | `#0F1522` | Chữ trên nền primary |
| `accent` | `#FFC83D` | `#FFC83D` | Điểm nhấn: CTA khuyến mãi, số lượng giỏ hàng |
| `accent-foreground` | `#172033` | `#172033` | Chữ trên nền accent (luôn tối) |
| `price` | `#C2272D` | `#FF7A7F` | Giá tiền |
| `star` | `#E6A700` | `#F5B82E` | Sao đánh giá |

Màu trạng thái, mỗi tông gồm cặp chữ + nền nhạt (`text-success` + `bg-success-bg`):

| Tông | Dùng cho |
|---|---|
| `info` | Đã xác nhận, Đang giao |
| `success` | Đã giao, Đã nộp tiền, Đang bán, Hoạt động |
| `warning` | Chờ xác nhận, Chờ lấy hàng, Chưa thu |
| `danger` | Bị từ chối, Khách trả hàng, Giao thất bại, Đã khóa, lỗi |
| `neutral` | Đã hủy, Đã ẩn |

Quy tắc:
- **Accent vàng dùng ít.** Tối đa một nút accent trên mỗi màn hình. Nút hành động thường dùng `primary`.
- Không đặt chữ trắng lên nền vàng. Chữ trên `accent` luôn là `accent-foreground`.
- Màu đỏ `price` chỉ dành cho giá. Lỗi dùng `danger`.
- Trạng thái luôn hiển thị bằng `<StatusBadge meta={ORDER_STATUS[status]} />` (map ở `src/shared/dto/status.ts`), không tự đặt màu hay tự viết nhãn tiếng Việt.

## 2. Chữ

| Vai trò | Font | Class |
|---|---|---|
| Tiêu đề (h1–h3, tên sách lớn, logo) | Source Serif 4, 600–700 | `font-heading` (h1–h3 tự có) |
| Nội dung, nút, form, bảng | Be Vietnam Pro, 400–700 | `font-sans` (mặc định) |

Cả hai font hỗ trợ đủ dấu tiếng Việt, tải sẵn trong `index.html`. Không thêm font khác.

| Cấp | Class | Dùng cho |
|---|---|---|
| Tiêu đề trang | `text-2xl md:text-3xl` | `PageHeader` |
| Tiêu đề mục | `text-xl` | Mục trong trang |
| Tiêu đề thẻ | `text-base font-semibold` | Tên sách trong thẻ (font-sans) |
| Nội dung | `text-[15px]` (mặc định body) | Đoạn văn |
| Phụ | `text-sm` / `text-[13px]` | Mô tả, nhãn form, ô bảng |
| Nhỏ nhất | `text-xs` | Badge, chú thích. Không nhỏ hơn |

- Số tiền, số lượng, cột số trong bảng: thêm `tabular-nums`.
- Tiền luôn qua `formatVnd()` hoặc `<Price />`. Ngày giờ qua `formatDateTime()` (giờ Việt Nam). Không tự ghép chuỗi `"đ"`.
- Văn bản giao diện viết tiếng Việt, câu ngắn, gọi đúng tên người dùng hiểu ("Đơn hàng", không phải "Order entity").

## 3. Khoảng cách, bo góc, đổ bóng

- Khoảng cách theo bước 4px của Tailwind. Giữa các khối trong trang: `gap-6`. Trong thẻ: `gap-2`–`gap-3`. Padding thẻ: `p-5` (thẻ sách nhỏ `p-3`).
- Dùng `flex`/`grid` + `gap`, không dùng margin lẻ giữa các phần tử anh em.
- Nội dung trang khách tối đa `max-w-6xl`, đoạn văn tối đa `max-w-prose`.
- Bo góc: nút, ô nhập, thẻ sách `rounded-lg` (8px). Thẻ lớn, khung `rounded-xl`. Badge `rounded-full`. Ảnh bìa `rounded-md`.
- Đổ bóng: hầu như không dùng. Tách khối bằng `border border-border`. Chỉ menu thả xuống / modal được có `shadow-lg`.

## 4. Thành phần có sẵn (`src/shared/components`)

Dùng lại trước khi tự viết. Cần thành phần mới dùng ở từ 2 trang trở lên thì thêm vào `shared/components`, theo cùng token.

| Thành phần | Ghi chú |
|---|---|
| `Button` | `variant`: `primary` (mặc định) · `accent` · `outline` · `ghost` · `danger`. `size`: `sm` · `md` · `lg`. Có `loading` |
| `buttonClass()` | Cho `<Link>` trông như nút |
| `Input` | Bắt buộc `id` + `label`. Lỗi qua `error` |
| `Card` | Khung `surface` có viền |
| `Badge`, `StatusBadge` | Nhãn trạng thái |
| `Spinner`, `PageSpinner` | Đang tải |
| `EmptyState` | Danh sách rỗng: tiêu đề + gợi ý + hành động |
| `ErrorState` | Lỗi API, có nút Thử lại |
| `Pagination` | Trang bắt đầu từ 0 như Spring |
| `PageHeader` | Tiêu đề + mô tả + nút hành động của trang |
| `BookCover` | Ảnh bìa tỉ lệ 2:3, tự vẽ bìa giả khi không có ảnh |
| `Price`, `RatingStars` | Giá, sao |

Mẫu cho các mảnh giao diện hay gặp:
- **Thẻ sách**: `BookCover` → tên sách (`line-clamp-2`, `font-semibold text-sm`) → tác giả (`text-xs text-muted-foreground`) → `RatingStars` → `Price` → nút `primary` full width "Thêm vào giỏ". Hết hàng: nút disabled + chữ "Hết hàng".
- **Lưới sách**: `grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4`.
- **Bảng quản trị**: nền `surface`, đầu bảng `text-xs uppercase tracking-wide text-muted-foreground`, dòng hover `bg-surface-muted`, cột tiền canh phải + `tabular-nums`, cột trạng thái dùng `StatusBadge`. Bảng rộng bọc trong `overflow-x-auto`.
- **Form**: một cột, `grid gap-4`, nút gửi ở cuối bên trái. Lỗi từ API (`ProblemDetail.errors`) gắn vào đúng ô.
- **Hành động nguy hiểm** (từ chối, hủy, khóa, FAILED, trả hàng): nút `danger`, mở hộp xác nhận có ô nhập lý do bắt buộc.

## 5. Trạng thái của mỗi màn hình

Mọi màn hình lấy dữ liệu phải có đủ 4 trạng thái: **đang tải** (`PageSpinner`), **lỗi** (`ErrorState`), **rỗng** (`EmptyState`), **có dữ liệu**. Nút đang gửi dùng `loading`, không cho bấm hai lần.

## 6. Dark mode và responsive

- Dark mode bật bằng class `dark` trên `<html>` (nút `ThemeToggle`). Vì mọi màu đi qua token nên không cần viết `dark:`. Chỉ dùng `dark:` khi thật sự cần khác biệt.
- Thiết kế từ màn hình điện thoại (~375px) lên. Không để trang cuộn ngang. Lưới tự xuống 1–2 cột.
- Focus bàn phím phải nhìn thấy được (đã có sẵn `outline-ring`). Ảnh có `alt`, nút chỉ có biểu tượng phải có `aria-label`.

## 7. Không làm

- Không dùng màu Tailwind mặc định (`blue-500`, `gray-*`...), gradient, emoji làm biểu tượng.
- Không bo góc và đổ bóng cho mọi thứ. Không căn giữa toàn bộ trang.
- Không cài thêm thư viện UI (MUI, Ant Design, Bootstrap...) khi chưa thống nhất cả nhóm.
- Không sửa `src/styles/theme.css` trong PR tính năng. Đổi theme phải có PR riêng và cả nhóm duyệt.
