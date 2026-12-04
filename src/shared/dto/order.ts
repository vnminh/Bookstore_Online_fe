import type { OrderStatus } from './status'

/** Kiểu đơn hàng dùng ở cả trang khách và trang NVBH (khớp ordering.application.query). */
export interface OrderSummary {
  id: string
  orderNo: string
  status: OrderStatus
  total: number
  totalQuantity: number
  receiverName: string
  receiverPhone: string
  placedAt: string
}

export interface OrderLine {
  id: string
  bookId: string
  title: string // tên sách lúc đặt
  unitPrice: number
  quantity: number
  lineTotal: number
}

export type ActorRole = 'ADMIN' | 'SALES_STAFF' | 'CUSTOMER' | 'SHIPPER'

export interface StatusChange {
  fromStatus: OrderStatus | null
  toStatus: OrderStatus
  actorRole: ActorRole | null
  reason: string | null
  createdAt: string
}

/** Thao tác người xem được làm với đơn, backend tính theo trạng thái và vai trò. */
export type OrderAction = 'CANCEL' | 'CONFIRM' | 'REJECT' | 'FAIL'

export interface OrderDetail {
  id: string
  orderNo: string
  customerId: string
  status: OrderStatus
  paymentMethod: 'CASH'
  receiverName: string
  receiverPhone: string
  shippingAddress: string
  subtotal: number
  shippingFee: number
  total: number
  note: string | null
  reason: string | null
  handledBy: string | null
  shipperId: string | null
  placedAt: string
  confirmedAt: string | null
  deliveredAt: string | null
  lines: OrderLine[]
  history: StatusChange[]
  actions: OrderAction[]
}
