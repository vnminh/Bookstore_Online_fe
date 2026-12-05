import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { storeBooksKey } from '@/shared/catalog/store-books'
import type { OrderDetail } from '@/shared/dto/order'
import { applyReasonAction, confirmOrder, getStaffOrder, listShippers, listStaffOrders } from '../-api/staff-orders.api'
import type { ReasonAction, StaffOrderListParams } from '../-dto/staff-orders.dto'

export const staffOrdersKeys = {
  all: ['staff-orders'] as const,
  list: (params: StaffOrderListParams) => ['staff-orders', 'list', params] as const,
  detail: (orderId: string) => ['staff-orders', 'detail', orderId] as const,
  shippers: ['staff-shippers'] as const,
}

export function useStaffOrders(params: StaffOrderListParams) {
  return useQuery({
    queryKey: staffOrdersKeys.list(params),
    queryFn: () => listStaffOrders(params),
    placeholderData: keepPreviousData,
  })
}

export function useStaffOrder(orderId: string) {
  return useQuery({ queryKey: staffOrdersKeys.detail(orderId), queryFn: () => getStaffOrder(orderId) })
}

export function useShippers() {
  return useQuery({ queryKey: staffOrdersKeys.shippers, queryFn: listShippers, staleTime: 5 * 60_000 })
}

/** Sau mỗi thao tác: cập nhật chi tiết bằng kết quả trả về; lỗi (vd người khác vừa xử lý) thì tải lại. */
function useOrderMutation<TVars>(orderId: string, fn: (vars: TVars) => Promise<OrderDetail>) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: fn,
    onSuccess: (order) => {
      queryClient.setQueryData(staffOrdersKeys.detail(orderId), order)
      void queryClient.invalidateQueries({ queryKey: ['staff-orders', 'list'] })
      void queryClient.invalidateQueries({ queryKey: storeBooksKey }) // số còn bán được đã đổi
    },
    onError: () => void queryClient.invalidateQueries({ queryKey: staffOrdersKeys.detail(orderId) }),
  })
}

export function useConfirmOrder(orderId: string) {
  return useOrderMutation(orderId, (shipperId: string) => confirmOrder(orderId, shipperId))
}

export function useReasonAction(orderId: string, action: ReasonAction) {
  return useOrderMutation(orderId, (reason: string) => applyReasonAction(orderId, action, reason))
}
