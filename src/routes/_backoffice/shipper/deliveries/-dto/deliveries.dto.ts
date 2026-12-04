import type { DeliveryStatus } from '@/shared/dto/status'

/** Thao tác shipper được phép làm ở trạng thái hiện tại (backend trả trong `actions`). */
export type DeliveryAction = 'PICK_UP' | 'DELIVER' | 'RETURN'

/** GET /shipper/deliveries: một chuyến giao của shipper đang đăng nhập. */
export interface DeliverySummary {
  id: string
  orderId: string
  orderNo: string
  status: DeliveryStatus
  receiverName: string
  receiverPhone: string
  address: string
  /** Tiền mặt cần thu khi giao (VND), bằng tổng đơn. */
  codAmount: number
  assignedAt: string
  pickedUpAt: string | null
  deliveredAt: string | null
}

/** GET /shipper/deliveries/{id}, và kết quả của mọi thao tác. */
export interface DeliveryDetail extends DeliverySummary {
  /** Lý do khách trả, giao thất bại hoặc hủy. */
  reason: string | null
  /** Lúc kết thúc (khách trả, thất bại, hủy). */
  closedAt: string | null
  actions: DeliveryAction[]
}

export interface DeliveryListParams {
  status?: DeliveryStatus
  page: number
  size?: number
}
