import { http } from '@/shared/api/http'
import type { PageResponse } from '@/shared/api/types'
import type { OrderDetail, OrderSummary } from '@/shared/dto/order'
import type { ReasonAction, ShipperOption, StaffOrderListParams } from '../-dto/staff-orders.dto'

/** Dùng cho cả hàng đợi đơn và trang xử lý đơn bên dưới. */
export async function listStaffOrders({ status, q, page, size = 20 }: StaffOrderListParams): Promise<PageResponse<OrderSummary>> {
  const { data } = await http.get<PageResponse<OrderSummary>>('/staff/orders', { params: { status, q, page, size } })
  return data
}

export async function getStaffOrder(orderId: string): Promise<OrderDetail> {
  const { data } = await http.get<OrderDetail>(`/staff/orders/${orderId}`)
  return data
}

export async function confirmOrder(orderId: string, shipperId: string): Promise<OrderDetail> {
  const { data } = await http.post<OrderDetail>(`/staff/orders/${orderId}/confirm`, { shipperId })
  return data
}

/** Từ chối, hủy, đánh dấu giao thất bại: đều bắt buộc lý do. */
export async function applyReasonAction(orderId: string, action: ReasonAction, reason: string): Promise<OrderDetail> {
  const { data } = await http.post<OrderDetail>(`/staff/orders/${orderId}/${action}`, { reason })
  return data
}

export async function listShippers(): Promise<ShipperOption[]> {
  const { data } = await http.get<ShipperOption[]>('/staff/shippers')
  return data
}
