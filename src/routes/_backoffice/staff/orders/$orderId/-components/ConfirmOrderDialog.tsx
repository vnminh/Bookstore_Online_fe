import { useState, type FormEvent } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { Dialog } from '@/shared/components/ui/Dialog'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { Select } from '@/shared/components/ui/Select'
import { Spinner } from '@/shared/components/ui/Spinner'
import { useConfirmOrder, useShippers } from '../../-hooks/useStaffOrders'

interface ConfirmOrderDialogProps {
  orderId: string
  open: boolean
  onClose: () => void
}

export function ConfirmOrderDialog({ orderId, open, onClose }: ConfirmOrderDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Xác nhận đơn"
      description="Chọn shipper giao đơn này. Sau khi xác nhận, khách không tự hủy được nữa."
    >
      {open && <ConfirmOrderForm orderId={orderId} onDone={onClose} />}
    </Dialog>
  )
}

function ConfirmOrderForm({ orderId, onDone }: { orderId: string; onDone: () => void }) {
  const shippers = useShippers()
  const confirm = useConfirmOrder(orderId)
  const [shipperId, setShipperId] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setSubmitted(true)
    if (shipperId) confirm.mutate(shipperId, { onSuccess: onDone })
  }

  if (shippers.isPending) return <Spinner />
  if (shippers.isError) return <ErrorState error={shippers.error} onRetry={() => void shippers.refetch()} />
  if (shippers.data.length === 0) {
    return <p className="text-sm text-muted-foreground">Chưa có shipper nào đang hoạt động.</p>
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
      <Select
        id="shipper"
        label="Shipper"
        value={shipperId}
        onChange={(e) => setShipperId(e.target.value)}
        error={submitted && !shipperId ? 'Vui lòng chọn shipper.' : undefined}
      >
        <option value="">Chọn shipper</option>
        {shippers.data.map((s) => (
          <option key={s.id} value={s.id}>
            {s.email}
          </option>
        ))}
      </Select>
      {confirm.isError && <ErrorState error={confirm.error} />}
      <div className="flex flex-wrap justify-end gap-2">
        <Button variant="outline" disabled={confirm.isPending} onClick={onDone}>
          Hủy bỏ
        </Button>
        <Button type="submit" loading={confirm.isPending}>
          Xác nhận đơn
        </Button>
      </div>
    </form>
  )
}
