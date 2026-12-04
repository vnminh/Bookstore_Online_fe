import { http } from '@/shared/api/http'
import type { PageResponse } from '@/shared/api/types'
import type { DeliveryDetail, DeliveryListParams, DeliverySummary } from '../-dto/deliveries.dto'

/** Chỉ chuyến của shipper đang đăng nhập (backend lọc theo token), mới giao trước. */
export async function listDeliveries({ status, page, size = 20 }: DeliveryListParams): Promise<PageResponse<DeliverySummary>> {
  const { data } = await http.get<PageResponse<DeliverySummary>>('/shipper/deliveries', { params: { status, page, size } })
  return data
}

export async function getDelivery(deliveryId: string): Promise<DeliveryDetail> {
  const { data } = await http.get<DeliveryDetail>(`/shipper/deliveries/${deliveryId}`)
  return data
}

/** Nhận hàng đi giao: đơn chuyển sang Đang giao. */
export async function pickUpDelivery(deliveryId: string): Promise<DeliveryDetail> {
  const { data } = await http.post<DeliveryDetail>(`/shipper/deliveries/${deliveryId}/pick-up`)
  return data
}

/** Giao xong, đã thu đủ tiền mặt. */
export async function completeDelivery(deliveryId: string): Promise<DeliveryDetail> {
  const { data } = await http.post<DeliveryDetail>(`/shipper/deliveries/${deliveryId}/deliver`)
  return data
}

/** Khách không nhận, trả hàng: bắt buộc lý do (tối đa 500 ký tự). */
export async function returnDelivery(deliveryId: string, reason: string): Promise<DeliveryDetail> {
  const { data } = await http.post<DeliveryDetail>(`/shipper/deliveries/${deliveryId}/return`, { reason })
  return data
}
