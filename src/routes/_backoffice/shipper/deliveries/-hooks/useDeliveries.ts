import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { completeDelivery, getDelivery, listDeliveries, pickUpDelivery, returnDelivery } from '../-api/deliveries.api'
import type { DeliveryDetail, DeliveryListParams } from '../-dto/deliveries.dto'

export const deliveriesKeys = {
  all: ['shipper-deliveries'] as const,
  list: (params: DeliveryListParams) => ['shipper-deliveries', 'list', params] as const,
  detail: (deliveryId: string) => ['shipper-deliveries', 'detail', deliveryId] as const,
}

export function useDeliveries(params: DeliveryListParams) {
  return useQuery({
    queryKey: deliveriesKeys.list(params),
    queryFn: () => listDeliveries(params),
    placeholderData: keepPreviousData,
  })
}

export function useDelivery(deliveryId: string) {
  return useQuery({ queryKey: deliveriesKeys.detail(deliveryId), queryFn: () => getDelivery(deliveryId) })
}

/**
 * Sau mỗi thao tác: cập nhật chi tiết bằng kết quả trả về, tải lại danh sách.
 * Lỗi (vd NVBH vừa hủy đơn) thì tải lại chi tiết để nút thao tác đúng trạng thái mới.
 */
function useDeliveryMutation<TVars>(deliveryId: string, fn: (vars: TVars) => Promise<DeliveryDetail>) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: fn,
    onSuccess: (delivery) => {
      queryClient.setQueryData(deliveriesKeys.detail(deliveryId), delivery)
      void queryClient.invalidateQueries({ queryKey: ['shipper-deliveries', 'list'] })
    },
    onError: () => void queryClient.invalidateQueries({ queryKey: deliveriesKeys.detail(deliveryId) }),
  })
}

export function usePickUpDelivery(deliveryId: string) {
  return useDeliveryMutation(deliveryId, () => pickUpDelivery(deliveryId))
}

export function useCompleteDelivery(deliveryId: string) {
  return useDeliveryMutation(deliveryId, () => completeDelivery(deliveryId))
}

export function useReturnDelivery(deliveryId: string) {
  return useDeliveryMutation(deliveryId, (reason: string) => returnDelivery(deliveryId, reason))
}
