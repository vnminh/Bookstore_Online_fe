import { useState, type FormEvent } from 'react'
import { getErrorMessage } from '@/shared/api/types'
import { Button } from '@/shared/components/ui/Button'
import { Dialog } from '@/shared/components/ui/Dialog'
import { Select } from '@/shared/components/ui/Select'
import { Spinner } from '@/shared/components/ui/Spinner'
import { useConfirmOrder, useShippers } from '../../-hooks/useStaffOrders'

export function ConfirmOrderDialog({ orderId, onClose }: { orderId: string; onClose: () => void }) {
  const shippers = useShippers()
  const confirm = useConfirmOrder(orderId)
  const [shipperId, setShipperId] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setSubmitted(true)
    if (shipperId) confirm.mutate(shipperId, { onSuccess: onClose })
  }

  return (
    <Dialog
      title="Xác nhận đơn"
      description="Chọn shipper giao đơn này. Sau khi xác nhận, khách không tự hủy được nữa."
      onClose={onClose}
      busy={confirm.isPending}
    >
      {shippers.isPending ? (
        <Spinner />
      ) : shippers.isError ? (
        <p role="alert" className="text-sm text-danger">{getErrorMessage(shippers.error)}</p>
      ) : shippers.data.length === 0 ? (
        <p className="text-sm text-muted-foreground">Chưa có shipper nào đang hoạt động.</p>
      ) : (
        <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
          <Select
            id="shipper"
            label="Shipper"
            value={shipperId}
            onChange={(e) => setShipperId(e.target.value)}
            error={submitted && !shipperId ? 'Vui lòng chọn shipper' : undefined}
          >
            <option value="">Chọn shipper</option>
            {shippers.data.map((s) => (
              <option key={s.id} value={s.id}>
                {s.fullName} ({s.email})
              </option>
            ))}
          </Select>
          {confirm.isError && (
            <p role="alert" className="rounded-lg bg-danger-bg px-3 py-2 text-sm text-danger">
              {getErrorMessage(confirm.error)}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <Button type="submit" loading={confirm.isPending}>
              Xác nhận đơn
            </Button>
            <Button variant="ghost" disabled={confirm.isPending} onClick={onClose}>
              Quay lại
            </Button>
          </div>
        </form>
      )}
    </Dialog>
  )
}
