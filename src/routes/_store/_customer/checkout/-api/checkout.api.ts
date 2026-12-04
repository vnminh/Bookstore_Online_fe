import { http } from '@/shared/api/http'
import type { CheckoutPreview, PlacedOrder, PlaceOrderRequest } from '../-dto/checkout.dto'

export const checkoutApi = {
  preview: () => http.get<CheckoutPreview>('/checkout/preview').then((r) => r.data),
  placeOrder: (body: PlaceOrderRequest) => http.post<PlacedOrder>('/orders', body).then((r) => r.data),
}
