import { http } from '@/shared/api/http'
import type { PageResponse } from '@/shared/api/types'
import type { CashPayment, PaymentListParams, RemittanceResult, ShipperCash, ShipperOption } from '../-dto/payments.dto'

/** Khoản thu mới tạo trước. */
export async function listPayments({ status, shipperId, q, page, size = 50 }: PaymentListParams): Promise<PageResponse<CashPayment>> {
  const { data } = await http.get<PageResponse<CashPayment>>('/staff/payments', { params: { status, shipperId, q, page, size } })
  return data
}

/** Tiền đang ở chỗ từng shipper, nhiều nhất trước. */
export async function listOutstanding(): Promise<ShipperCash[]> {
  const { data } = await http.get<ShipperCash[]>('/staff/payments/outstanding')
  return data
}

/** Xác nhận đã nhận tiền cho một hoặc nhiều khoản (tất cả hoặc không). */
export async function remitPayments(paymentIds: string[]): Promise<RemittanceResult> {
  const { data } = await http.post<RemittanceResult>('/staff/payments/remit', { paymentIds })
  return data
}

export async function listShippers(): Promise<ShipperOption[]> {
  const { data } = await http.get<ShipperOption[]>('/staff/shippers')
  return data
}
