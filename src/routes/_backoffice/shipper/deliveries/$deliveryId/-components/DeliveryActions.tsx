import { useState } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { ConfirmDialog } from '@/shared/components/ui/Dialog'
import { formatVnd } from '@/shared/lib/format'
import type { DeliveryAction, DeliveryDetail } from '../../-dto/deliveries.dto'
import { useCompleteDelivery, usePickUpDelivery, useReturnDelivery } from '../../-hooks/useDeliveries'

const RETURN_REASONS = ['Khách không hài lòng với sách', 'Sách bị hư hỏng khi vận chuyển', 'Khách đổi ý, không nhận hàng']

/** Nút thao tác theo `actions` backend trả về (đúng trạng thái hiện tại của chuyến giao). */
export function DeliveryActions({ delivery }: { delivery: DeliveryDetail }) {
  const [open, setOpen] = useState<DeliveryAction | null>(null)
  const pickUp = usePickUpDelivery(delivery.id)
  const complete = useCompleteDelivery(delivery.id)
  const giveBack = useReturnDelivery(delivery.id)
  const { actions } = delivery
  if (actions.length === 0) return null

  function close() {
    pickUp.reset()
    complete.reset()
    giveBack.reset()
    setOpen(null)
  }

  return (
    <div className="flex flex-wrap gap-2">
      {actions.includes('PICK_UP') && <Button onClick={() => setOpen('PICK_UP')}>Nhận hàng</Button>}
      {actions.includes('DELIVER') && <Button onClick={() => setOpen('DELIVER')}>Giao xong</Button>}
      {actions.includes('RETURN') && (
        <Button variant="danger" onClick={() => setOpen('RETURN')}>
          Khách trả hàng
        </Button>
      )}

      <ConfirmDialog
        open={open === 'PICK_UP'}
        onClose={close}
        title="Nhận hàng đi giao?"
        description={`Xác nhận bạn đã lấy sách của đơn ${delivery.orderNo} tại cửa hàng. Đơn sẽ chuyển sang “Đang giao”.`}
        confirmLabel="Đã nhận hàng"
        pending={pickUp.isPending}
        error={pickUp.error}
        onConfirm={() => pickUp.mutate(undefined, { onSuccess: close })}
      />
      <ConfirmDialog
        open={open === 'DELIVER'}
        onClose={close}
        title="Giao hàng thành công?"
        description={`Chỉ xác nhận khi khách đã nhận sách và bạn đã thu đủ ${formatVnd(delivery.codAmount)} tiền mặt.`}
        confirmLabel={`Đã thu ${formatVnd(delivery.codAmount)}`}
        pending={complete.isPending}
        error={complete.error}
        onConfirm={() => complete.mutate(undefined, { onSuccess: close })}
      />
      <ConfirmDialog
        open={open === 'RETURN'}
        onClose={close}
        title="Khách trả hàng?"
        description="Không thu tiền. Mang sách về cửa hàng; cửa hàng sẽ nhập lại kho."
        confirmLabel="Ghi nhận khách trả"
        tone="danger"
        requireReason
        reasonLabel="Lý do khách trả"
        reasonSuggestions={RETURN_REASONS}
        pending={giveBack.isPending}
        error={giveBack.error}
        onConfirm={(reason) => giveBack.mutate(reason, { onSuccess: close })}
      />
    </div>
  )
}
