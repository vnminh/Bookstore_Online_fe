import { http } from '@/shared/api/http'
import type { PageResponse } from '@/shared/api/types'
import type { OrderDetail, OrderSummary, ReasonRequest } from '@/shared/dto/order'
import type { ConfirmOrderRequest, ReasonAction, ShipperOption, StaffOrderListParams } from '../-dto/staff-orders.dto'

/** Dùng cho cả hàng đợi đơn và trang xử lý đơn bên dưới. */
export const staffOrdersApi = {
  list: ({ status, q, page, size = 20 }: StaffOrderListParams) =>
    http
      .get<PageResponse<OrderSummary>>('/staff/orders', { params: { status, q, page, size } })
      .then((r) => r.data),
  detail: (orderId: string) => http.get<OrderDetail>(`/staff/orders/${orderId}`).then((r) => r.data),
  confirm: (orderId: string, body: ConfirmOrderRequest) =>
    http.post<OrderDetail>(`/staff/orders/${orderId}/confirm`, body).then((r) => r.data),
  withReason: (orderId: string, action: ReasonAction, body: ReasonRequest) =>
    http.post<OrderDetail>(`/staff/orders/${orderId}/${action}`, body).then((r) => r.data),
  shippers: () => http.get<ShipperOption[]>('/staff/shippers').then((r) => r.data),
}
