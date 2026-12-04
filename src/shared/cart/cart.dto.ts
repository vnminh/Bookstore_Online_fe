/** Giỏ hàng (khớp ordering CartView). Giá luôn là giá hiện tại của sách. */
export interface CartLine {
  bookId: string
  title: string
  slug: string | null
  coverUrl: string | null
  unitPrice: number
  quantity: number
  lineTotal: number
  active: boolean // false: sách đã ngừng bán
  availableQuantity: number
}

export type CheckoutIssueType =
  | 'CART_EMPTY'
  | 'BOOK_UNAVAILABLE'
  | 'MAX_QUANTITY_EXCEEDED'
  | 'OUT_OF_STOCK'
  | 'PRICE_CHANGED'

/** Vấn đề chặn đặt hàng, gắn với một sách (hoặc cả giỏ khi bookId null). */
export interface CheckoutIssue {
  bookId: string | null
  title: string | null
  type: CheckoutIssueType
  message: string
  available: number | null
}

export interface Cart {
  lines: CartLine[]
  totalQuantity: number
  subtotal: number
  shippingFee: number
  total: number
  freeShippingThreshold: number | null
  maxQuantityPerBook: number
  issues: CheckoutIssue[]
}

export interface AddCartItemRequest {
  bookId: string
  quantity: number
}
