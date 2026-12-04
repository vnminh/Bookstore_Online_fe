import { useState } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { ConfirmDialog } from '@/shared/components/ui/Dialog'
import { useCancelMyOrder } from '../../-hooks/useMyOrders'

const SUGGESTIONS = [
  'Tôi đổi ý, không muốn mua nữa',
  'Đặt nhầm sách hoặc số lượng',
  'Muốn đổi địa chỉ giao hàng',
  'Tìm được nơi bán rẻ hơn',
]

export function CancelOrderButton({ orderId }: { orderId: string }) {
  const [open, setOpen] = useState(false)
  const cancel = useCancelMyOrder(orderId)

  function close() {
    cancel.reset()
    setOpen(false)
  }

  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>
        Hủy đơn
      </Button>
      <ConfirmDialog
        open={open}
        onClose={close}
        title="Hủy đơn hàng?"
        description="Đơn chưa được xác nhận nên có thể hủy ngay. Vui lòng cho cửa hàng biết lý do."
        confirmLabel="Hủy đơn"
        tone="danger"
        requireReason
        reasonSuggestions={SUGGESTIONS}
        pending={cancel.isPending}
        error={cancel.error}
        onConfirm={(reason) => cancel.mutate(reason, { onSuccess: () => setOpen(false) })}
      />
    </>
  )
}
