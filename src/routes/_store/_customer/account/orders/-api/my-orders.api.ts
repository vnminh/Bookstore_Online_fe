import { http } from '@/shared/api/http'
import type { PageResponse } from '@/shared/api/types'
import type { OrderDetail, OrderSummary } from '@/shared/dto/order'

/** Đơn của khách đang đăng nhập (dùng cho cả trang danh sách và trang chi tiết bên dưới). */
export async function listMyOrders(page: number, size = 10): Promise<PageResponse<OrderSummary>> {
  const { data } = await http.get<PageResponse<OrderSummary>>('/orders', { params: { page, size } })
  return data
}

export async function getMyOrder(orderId: string): Promise<OrderDetail> {
  const { data } = await http.get<OrderDetail>(`/orders/${orderId}`)
  return data
}

export async function cancelMyOrder(orderId: string, reason: string): Promise<OrderDetail> {
  const { data } = await http.post<OrderDetail>(`/orders/${orderId}/cancel`, { reason })
  return data
}
