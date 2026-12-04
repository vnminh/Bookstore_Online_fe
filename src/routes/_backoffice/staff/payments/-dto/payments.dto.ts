import type { CashStatus } from '@/shared/dto/status'

/** GET /staff/payments: một khoản thu tiền mặt (COD) của một đơn. */
export interface CashPayment {
  id: string
  orderId: string
  orderNo: string
  /** Số tiền thu (VND), bằng tổng đơn. */
  amount: number
  method: 'CASH'
  status: CashStatus
  /** Shipper đã thu tiền. */
  collectedBy: string | null
  collectedAt: string | null
  /** NVBH/Admin xác nhận đã nhận tiền nộp về. */
  remittedTo: string | null
  remittedAt: string | null
  voidedAt: string | null
  createdAt: string
}

/** GET /staff/payments/outstanding: tiền một shipper đang giữ (các khoản COLLECTED). */
export interface ShipperCash {
  shipperId: string
  count: number
  amount: number
}

/** GET /staff/shippers (ordering): shipper đang hoạt động, chỉ có email. */
export interface ShipperOption {
  id: string
  email: string
}

/** POST /staff/payments/remit. */
export interface RemittanceResult {
  count: number
  amount: number
}

/** `ALL` trên URL nghĩa là không lọc; bỏ trống thì mặc định COLLECTED (việc cần làm của trang). */
export type PaymentStatusFilter = CashStatus | 'ALL'

export interface PaymentListParams {
  status?: CashStatus
  shipperId?: string
  /** Một phần mã đơn. */
  q?: string
  page: number
  size?: number
}

/** Tối đa mỗi lần xác nhận (khớp backend). */
export const MAX_REMIT_BATCH = 100
