import type { OrderStatus } from '@/shared/dto/status'

export interface StaffOrderListParams {
  status?: OrderStatus
  /** Khớp một phần mã đơn hoặc SĐT người nhận. */
  q?: string
  page: number
  size?: number
}

/** GET /staff/shippers: shipper đang hoạt động. */
export interface ShipperOption {
  id: string
  fullName: string
  email: string
}

export interface ConfirmOrderRequest {
  shipperId: string
}

/** Thao tác cần lý do, khớp đường dẫn POST /staff/orders/{id}/<action>. */
export type ReasonAction = 'reject' | 'cancel' | 'fail'
