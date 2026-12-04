import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '@/shared/auth/useAuth'
import { addCartItem, clearCart, getCart, removeCartItem, updateCartItem } from './cart.api'
import type { AddCartItemRequest, Cart } from './cart.dto'

export const cartKeys = {
  detail: ['cart'] as const,
}

/** Giỏ của khách đang đăng nhập. Chỉ gọi API khi role là CUSTOMER. */
export function useCart() {
  const { hasRole } = useAuth()
  return useQuery({ queryKey: cartKeys.detail, queryFn: getCart, enabled: hasRole('CUSTOMER') })
}

/** API giỏ trả về giỏ mới: ghi thẳng vào cache, không cần tải lại. */
function useCartMutation<TVariables>(mutationFn: (variables: TVariables) => Promise<Cart>) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: (cart) => queryClient.setQueryData(cartKeys.detail, cart),
  })
}

export function useAddToCart() {
  return useCartMutation((request: AddCartItemRequest) => addCartItem(request))
}

export function useUpdateCartItem() {
  return useCartMutation(({ bookId, quantity }: { bookId: string; quantity: number }) =>
    updateCartItem(bookId, quantity),
  )
}

export function useRemoveCartItem() {
  return useCartMutation((bookId: string) => removeCartItem(bookId))
}

export function useClearCart() {
  return useCartMutation(() => clearCart())
}
