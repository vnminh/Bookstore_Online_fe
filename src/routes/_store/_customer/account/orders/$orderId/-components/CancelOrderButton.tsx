import { useState } from 'react'
import { getErrorMessage } from '@/shared/api/types'
import { Button } from '@/shared/components/ui/Button'
import { ReasonDialog } from '@/shared/components/ui/ReasonDialog'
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

  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>
        Hủy đơn
      </Button>
      {open && (
        <ReasonDialog
          title="Hủy đơn hàng?"
          description="Đơn chưa được xác nhận nên có thể hủy ngay. Vui lòng cho cửa hàng biết lý do."
          suggestions={SUGGESTIONS}
          confirmLabel="Hủy đơn"
          pending={cancel.isPending}
          error={cancel.isError ? getErrorMessage(cancel.error) : null}
          onConfirm={(reason) => cancel.mutate(reason, { onSuccess: () => setOpen(false) })}
          onClose={() => {
            cancel.reset()
            setOpen(false)
          }}
        />
      )}
    </>
  )
}
