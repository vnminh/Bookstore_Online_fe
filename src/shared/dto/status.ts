/**
 * Trạng thái dùng chung + nhãn tiếng Việt + tông màu.
 * Giá trị khớp enum trong backend (docs/bookstore.dbml).
 * Hiển thị bằng <StatusBadge meta={ORDER_STATUS[order.status]} />.
 */
export type Tone = 'info' | 'success' | 'warning' | 'danger' | 'neutral'

export interface StatusMeta {
  label: string
  tone: Tone
}

export type OrderStatus =
  | 'PENDING'
  | 'REJECTED'
  | 'CANCELLED'
  | 'CONFIRMED'
  | 'SHIPPING'
  | 'DELIVERED'
  | 'RETURNED'
  | 'FAILED'

export const ORDER_STATUS: Record<OrderStatus, StatusMeta> = {
  PENDING: { label: 'Chờ xác nhận', tone: 'warning' },
  CONFIRMED: { label: 'Đã xác nhận', tone: 'info' },
  SHIPPING: { label: 'Đang giao', tone: 'info' },
  DELIVERED: { label: 'Đã giao', tone: 'success' },
  CANCELLED: { label: 'Đã hủy', tone: 'neutral' },
  REJECTED: { label: 'Bị từ chối', tone: 'danger' },
  RETURNED: { label: 'Khách trả hàng', tone: 'danger' },
  FAILED: { label: 'Giao thất bại', tone: 'danger' },
}

export type DeliveryStatus =
  | 'AWAITING_PICKUP'
  | 'IN_TRANSIT'
  | 'DELIVERED'
  | 'RETURNED'
  | 'FAILED'
  | 'CANCELLED'

export const DELIVERY_STATUS: Record<DeliveryStatus, StatusMeta> = {
  AWAITING_PICKUP: { label: 'Chờ lấy hàng', tone: 'warning' },
  IN_TRANSIT: { label: 'Đang giao', tone: 'info' },
  DELIVERED: { label: 'Đã giao', tone: 'success' },
  RETURNED: { label: 'Khách trả hàng', tone: 'danger' },
  FAILED: { label: 'Giao thất bại', tone: 'danger' },
  CANCELLED: { label: 'Đã hủy', tone: 'neutral' },
}

export type CashStatus = 'PENDING' | 'COLLECTED' | 'REMITTED' | 'VOIDED'

export const CASH_STATUS: Record<CashStatus, StatusMeta> = {
  PENDING: { label: 'Chưa thu', tone: 'warning' },
  COLLECTED: { label: 'Shipper đang giữ', tone: 'info' },
  REMITTED: { label: 'Đã nộp về', tone: 'success' },
  VOIDED: { label: 'Đã hủy', tone: 'neutral' },
}

export type ReviewStatus = 'VISIBLE' | 'HIDDEN'

export const REVIEW_STATUS: Record<ReviewStatus, StatusMeta> = {
  VISIBLE: { label: 'Đang hiện', tone: 'success' },
  HIDDEN: { label: 'Đã ẩn', tone: 'neutral' },
}

export type BookStatus = 'ACTIVE' | 'HIDDEN'

export const BOOK_STATUS: Record<BookStatus, StatusMeta> = {
  ACTIVE: { label: 'Đang bán', tone: 'success' },
  HIDDEN: { label: 'Đã ẩn', tone: 'neutral' },
}

export type AccountStatus = 'ACTIVE' | 'LOCKED'

export const ACCOUNT_STATUS: Record<AccountStatus, StatusMeta> = {
  ACTIVE: { label: 'Hoạt động', tone: 'success' },
  LOCKED: { label: 'Đã khóa', tone: 'danger' },
}
