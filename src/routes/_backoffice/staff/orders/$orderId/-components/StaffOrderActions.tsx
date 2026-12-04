import { useState } from 'react'
import { Button } from '@/shared/components/ui/Button'
import type { OrderAction } from '@/shared/dto/order'
import type { ReasonAction } from '../../-dto/staff-orders.dto'
import { ConfirmOrderDialog } from './ConfirmOrderDialog'
import { ReasonActionDialog } from './ReasonActionDialog'

const REASON_ACTIONS: Array<{ action: OrderAction; path: ReasonAction; label: string }> = [
  { action: 'REJECT', path: 'reject', label: 'Từ chối' },
  { action: 'CANCEL', path: 'cancel', label: 'Hủy đơn' },
  { action: 'FAIL', path: 'fail', label: 'Giao thất bại' },
]

/** Nút thao tác theo `actions` backend trả về (đúng trạng thái hiện tại của đơn). */
export function StaffOrderActions({ orderId, actions }: { orderId: string; actions: OrderAction[] }) {
  const [open, setOpen] = useState<'confirm' | ReasonAction | null>(null)
  if (actions.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2">
      {actions.includes('CONFIRM') && <Button onClick={() => setOpen('confirm')}>Xác nhận đơn</Button>}
      {REASON_ACTIONS.filter((a) => actions.includes(a.action)).map((a) => (
        <Button key={a.path} variant="danger" onClick={() => setOpen(a.path)}>
          {a.label}
        </Button>
      ))}
      {open === 'confirm' && <ConfirmOrderDialog orderId={orderId} onClose={() => setOpen(null)} />}
      {open && open !== 'confirm' && (
        <ReasonActionDialog key={open} orderId={orderId} action={open} onClose={() => setOpen(null)} />
      )}
    </div>
  )
}
