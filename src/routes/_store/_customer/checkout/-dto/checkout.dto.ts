import type { ProblemDetail } from '@/shared/api/types'
import type { Cart, CheckoutIssue } from '@/shared/cart/cart.dto'

/** GET /checkout/preview: giỏ đã tính tiền. Sổ địa chỉ lấy riêng từ GET /profile. */
export interface CheckoutPreview {
  cart: Cart
  paymentMethod: 'CASH'
}

/** Địa chỉ trong sổ địa chỉ (AddressView của module profile), chỉ các trường trang này cần. */
export interface CheckoutAddress {
  id: string
  receiverName: string
  receiverPhone: string
  province: string
  district: string
  ward: string
  street: string
  isDefault: boolean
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
export interface PriceChangedProblem extends ProblemDetail {
  newTotal: number
}

/** 422 CHECKOUT_REJECTED */
export interface CheckoutRejectedProblem extends ProblemDetail {
  issues: CheckoutIssue[]
}

/** Cùng định dạng backend chụp vào đơn. */
export function formatAddress(a: CheckoutAddress) {
  return [a.street, a.ward, a.district, a.province].join(', ')
}
