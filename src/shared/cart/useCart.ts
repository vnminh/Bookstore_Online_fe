import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '@/shared/auth/useAuth'
import { cartApi } from './cart.api'
import type { AddCartItemRequest, Cart } from './cart.dto'

export const cartKey = ['cart'] as const

/** Giỏ của khách đang đăng nhập. Chỉ gọi API khi role là CUSTOMER. */
export function useCart() {
  const { hasRole } = useAuth()
  return useQuery({ queryKey: cartKey, queryFn: cartApi.get, enabled: hasRole('CUSTOMER') })
}

/** Mọi API giỏ trả về giỏ mới: ghi thẳng vào cache, không cần tải lại. */
function useCartMutation<TVars>(fn: (vars: TVars) => Promise<Cart>) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: fn,
    onSuccess: (cart) => queryClient.setQueryData(cartKey, cart),
  })
}

export function useAddToCart() {
  return useCartMutation((body: AddCartItemRequest) => cartApi.add(body))
}

export function useUpdateCartItem() {
  return useCartMutation(({ bookId, quantity }: { bookId: string; quantity: number }) =>
    cartApi.update(bookId, quantity),
  )
}

export function useRemoveCartItem() {
  return useCartMutation((bookId: string) => cartApi.remove(bookId))
}

export function useClearCart() {
  return useCartMutation(() => cartApi.clear())
}
