import { ConfirmDialog } from '@/shared/components/ui/Dialog'
import type { ReasonAction } from '../../-dto/staff-orders.dto'
import { useReasonAction } from '../../-hooks/useStaffOrders'

const COPY: Record<ReasonAction, { title: string; description: string; confirm: string; suggestions: string[] }> = {
  reject: {
    title: 'Từ chối đơn?',
    description: 'Khách sẽ thấy lý do này. Sách đã giữ chỗ được trả lại kho.',
    confirm: 'Từ chối đơn',
    suggestions: ['Sách trong kho bị lỗi, không đủ để giao', 'Không liên lạc được khách để xác nhận', 'Địa chỉ giao hàng không hợp lệ'],
  },
  cancel: {
    title: 'Hủy đơn?',
    description: 'Dùng khi khách nhờ hủy hoặc cửa hàng không giao được. Sách đã giữ chỗ được trả lại kho.',
    confirm: 'Hủy đơn',
    suggestions: ['Khách gọi điện yêu cầu hủy', 'Sách trong kho bị lỗi, không đủ để giao', 'Đơn đặt trùng'],
  },
  fail: {
    title: 'Đánh dấu giao thất bại?',
    description: 'Dùng khi shipper không giao được. Sách được nhập lại kho.',
    confirm: 'Đánh dấu thất bại',
    suggestions: ['Không liên lạc được người nhận', 'Sai địa chỉ, không tìm được nơi nhận', 'Sách hư hỏng khi vận chuyển'],
  },
}

interface ReasonActionDialogProps {
  orderId: string
  action: ReasonAction
  open: boolean
  onClose: () => void
}

export function ReasonActionDialog({ orderId, action, open, onClose }: ReasonActionDialogProps) {
  const mutation = useReasonAction(orderId, action)
  const copy = COPY[action]

  function close() {
    mutation.reset()
    onClose()
  }

  return (
    <ConfirmDialog
      open={open}
      onClose={close}
      title={copy.title}
      description={copy.description}
      confirmLabel={copy.confirm}
      tone="danger"
      requireReason
      reasonSuggestions={copy.suggestions}
      pending={mutation.isPending}
      error={mutation.error}
      onConfirm={(reason) => mutation.mutate(reason, { onSuccess: onClose })}
    />
  )
}
