import type { Cart, CheckoutIssue } from '@/shared/cart/cart.dto'
import type { OrderingProblem } from '@/shared/dto/order'

/** Địa chỉ trong sổ địa chỉ của khách (module profile). */
export interface AddressOption {
  id: string
  receiverName: string
  receiverPhone: string
  fullAddress: string
  isDefault: boolean
}

/** GET /checkout/preview */
export interface CheckoutPreview {
  cart: Cart
  addresses: AddressOption[]
  paymentMethod: 'CASH'
}

/** POST /orders. expectedTotal = tổng tiền khách đang thấy, backend trả 409 nếu đã khác. */
export interface PlaceOrderRequest {
  addressId: string
  note?: string
  expectedTotal: number
}

export interface PlacedOrder {
  id: string
  orderNo: string
  total: number
}

/** 409 ORDER_PRICE_CHANGED */
export interface PriceChangedProblem extends OrderingProblem {
  newTotal: number
}

/** 422 CHECKOUT_REJECTED */
export interface CheckoutRejectedProblem extends OrderingProblem {
  issues: CheckoutIssue[]
}
