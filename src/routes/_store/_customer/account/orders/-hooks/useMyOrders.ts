import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { myOrdersApi } from '../-api/my-orders.api'

export const myOrdersKeys = {
  all: ['my-orders'] as const,
  list: (page: number) => ['my-orders', 'list', page] as const,
  detail: (orderId: string) => ['my-orders', 'detail', orderId] as const,
}

export function useMyOrders(page: number) {
  return useQuery({
    queryKey: myOrdersKeys.list(page),
    queryFn: () => myOrdersApi.list(page),
    placeholderData: keepPreviousData,
  })
}

export function useMyOrder(orderId: string) {
  return useQuery({ queryKey: myOrdersKeys.detail(orderId), queryFn: () => myOrdersApi.detail(orderId) })
}

export function useCancelMyOrder(orderId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (reason: string) => myOrdersApi.cancel(orderId, { reason }),
    onSuccess: (order) => {
      queryClient.setQueryData(myOrdersKeys.detail(orderId), order)
      void queryClient.invalidateQueries({ queryKey: myOrdersKeys.all, refetchType: 'inactive' })
    },
  })
}
