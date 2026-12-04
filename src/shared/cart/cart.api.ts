import { http } from '@/shared/api/http'
import type { AddCartItemRequest, Cart } from './cart.dto'

/** Mọi API giỏ trả về giỏ sau khi đổi. */
export async function getCart(): Promise<Cart> {
  const { data } = await http.get<Cart>('/cart')
  return data
}

export async function addCartItem(request: AddCartItemRequest): Promise<Cart> {
  const { data } = await http.post<Cart>('/cart/items', request)
  return data
}

export async function updateCartItem(bookId: string, quantity: number): Promise<Cart> {
  const { data } = await http.put<Cart>(`/cart/items/${bookId}`, { quantity })
  return data
}

export async function removeCartItem(bookId: string): Promise<Cart> {
  const { data } = await http.delete<Cart>(`/cart/items/${bookId}`)
  return data
}

export async function clearCart(): Promise<Cart> {
  const { data } = await http.delete<Cart>('/cart')
  return data
}
