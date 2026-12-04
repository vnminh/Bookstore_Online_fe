import { http } from '@/shared/api/http'
import type { PageResponse } from '@/shared/api/types'
import type { OrderDetail, OrderSummary, ReasonRequest } from '@/shared/dto/order'

/** Đơn của khách đang đăng nhập (dùng cho cả trang danh sách và trang chi tiết bên dưới). */
export const myOrdersApi = {
  list: (page: number, size = 10) =>
    http.get<PageResponse<OrderSummary>>('/orders', { params: { page, size } }).then((r) => r.data),
  detail: (orderId: string) => http.get<OrderDetail>(`/orders/${orderId}`).then((r) => r.data),
  cancel: (orderId: string, body: ReasonRequest) =>
    http.post<OrderDetail>(`/orders/${orderId}/cancel`, body).then((r) => r.data),
}
