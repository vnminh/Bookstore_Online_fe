import { http } from '@/shared/api/http'
import type { AddCartItemRequest, Cart } from './cart.dto'

export const cartApi = {
  get: () => http.get<Cart>('/cart').then((r) => r.data),
  add: (body: AddCartItemRequest) => http.post<Cart>('/cart/items', body).then((r) => r.data),
  update: (bookId: string, quantity: number) =>
    http.put<Cart>(`/cart/items/${bookId}`, { quantity }).then((r) => r.data),
  remove: (bookId: string) => http.delete<Cart>(`/cart/items/${bookId}`).then((r) => r.data),
  clear: () => http.delete<Cart>('/cart').then((r) => r.data),
}
