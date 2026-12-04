import { http } from '@/shared/api/http'
import type { CheckoutAddress, CheckoutPreview, PlacedOrder, PlaceOrderRequest } from '../-dto/checkout.dto'

export async function getCheckoutPreview(): Promise<CheckoutPreview> {
  const { data } = await http.get<CheckoutPreview>('/checkout/preview')
  return data
}

/** Hồ sơ của người dùng (module profile); trang này chỉ dùng sổ địa chỉ, mặc định đứng đầu. */
export async function getProfileAddresses(): Promise<{ addresses: CheckoutAddress[] }> {
  const { data } = await http.get<{ addresses: CheckoutAddress[] }>('/profile')
  return data
}

export async function placeOrder(request: PlaceOrderRequest): Promise<PlacedOrder> {
  const { data } = await http.post<PlacedOrder>('/orders', request)
  return data
}
