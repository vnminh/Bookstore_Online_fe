import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { cartKey } from '@/shared/cart/useCart'
import { checkoutApi } from '../-api/checkout.api'
import type { PlaceOrderRequest } from '../-dto/checkout.dto'

export const checkoutPreviewKey = ['checkout-preview'] as const

export function useCheckoutPreview() {
  // Luôn lấy giá, tồn kho mới nhất khi vào trang thanh toán
  return useQuery({ queryKey: checkoutPreviewKey, queryFn: checkoutApi.preview, staleTime: 0 })
}

export function usePlaceOrder() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (body: PlaceOrderRequest) => checkoutApi.placeOrder(body),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: cartKey })
      void queryClient.invalidateQueries({ queryKey: ['my-orders'] })
    },
  })
}
