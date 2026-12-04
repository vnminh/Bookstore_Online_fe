import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { listOutstanding, listPayments, listShippers, remitPayments } from '../-api/payments.api'
import type { PaymentListParams } from '../-dto/payments.dto'

export const paymentsKeys = {
  all: ['staff-payments'] as const,
  list: (params: PaymentListParams) => ['staff-payments', 'list', params] as const,
  outstanding: ['staff-payments', 'outstanding'] as const,
  shippers: ['staff-shippers'] as const,
}

export function usePayments(params: PaymentListParams) {
  return useQuery({
    queryKey: paymentsKeys.list(params),
    queryFn: () => listPayments(params),
    placeholderData: keepPreviousData,
  })
}

export function useOutstanding() {
  return useQuery({ queryKey: paymentsKeys.outstanding, queryFn: listOutstanding })
}

export function useShippers() {
  return useQuery({ queryKey: paymentsKeys.shippers, queryFn: listShippers, staleTime: 5 * 60_000 })
}

/** Thành công hay lỗi (vd người khác vừa xác nhận, 409) đều tải lại danh sách và tổng tiền đang giữ. */
export function useRemitPayments() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: remitPayments,
    onSettled: () => void queryClient.invalidateQueries({ queryKey: paymentsKeys.all }),
  })
}
