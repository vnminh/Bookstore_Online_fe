import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { isAxiosError } from 'axios'
import { cartKeys } from '@/shared/cart/useCart'
import { storeBooksKey } from '@/shared/catalog/store-books'
import { getCheckoutPreview, getProfileAddresses, placeOrder } from '../-api/checkout.api'
import type { PlaceOrderRequest } from '../-dto/checkout.dto'

export const checkoutKeys = {
  preview: ['checkout-preview'] as const,
  // Trùng key với trang hồ sơ (cùng gọi GET /profile) để thêm địa chỉ bên đó là bên này thấy ngay
  profile: ['profile'] as const,
}

export function useCheckoutPreview() {
  // Luôn lấy giá, tồn kho mới nhất khi vào trang thanh toán
  return useQuery({ queryKey: checkoutKeys.preview, queryFn: getCheckoutPreview, staleTime: 0 })
}

export function useAddressBook() {
  return useQuery({
    queryKey: checkoutKeys.profile,
    queryFn: getProfileAddresses,
    select: (profile) => profile.addresses,
    // Hồ sơ của tài khoản vừa đăng ký được tạo bất đồng bộ nên có thể 404 lúc đầu
    retry: (failureCount, error) => isAxiosError(error) && error.response?.status === 404 && failureCount < 3,
    retryDelay: 700,
  })
}

export function usePlaceOrder() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (request: PlaceOrderRequest) => placeOrder(request),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: cartKeys.detail })
      void queryClient.invalidateQueries({ queryKey: ['my-orders'] })
      void queryClient.invalidateQueries({ queryKey: storeBooksKey }) // số còn bán được đã đổi
    },
  })
}
