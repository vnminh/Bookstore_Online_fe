import { Link } from '@tanstack/react-router'
import { StatusBadge } from '@/shared/components/ui/Badge'
import { Button } from '@/shared/components/ui/Button'
import { CASH_STATUS } from '@/shared/dto/status'
import { formatDateTime, formatVnd } from '@/shared/lib/format'
import type { CashPayment } from '../-dto/payments.dto'
import { ShipperEmail } from './ShipperEmail'

interface PaymentTableProps {
  payments: CashPayment[]
  selectedIds: ReadonlySet<string>
  onToggle: (payment: CashPayment, checked: boolean) => void
  onToggleAll: (payments: CashPayment[], checked: boolean) => void
  /** Xác nhận nhận tiền cho một khoản. */
  onRemit: (payment: CashPayment) => void
}

/** Chỉ khoản COLLECTED (shipper đang giữ) mới chọn và xác nhận được. */
export function PaymentTable({ payments, selectedIds, onToggle, onToggleAll, onRemit }: PaymentTableProps) {
  const collectable = payments.filter((p) => p.status === 'COLLECTED')
  const allChecked = collectable.length > 0 && collectable.every((p) => selectedIds.has(p.id))

  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-surface">
      <table className="w-full text-sm">
        <thead className="text-left text-xs tracking-wide text-muted-foreground uppercase">
          <tr className="border-b border-border">
            <th scope="col" className="w-10 px-4 py-3">
              <input
                type="checkbox"
                aria-label="Chọn mọi khoản shipper đang giữ trong trang"
                className="size-4 accent-primary"
                checked={allChecked}
                disabled={collectable.length === 0}
                onChange={(e) => onToggleAll(collectable, e.target.checked)}
              />
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">Mã đơn</th>
            <th scope="col" className="px-4 py-3 text-right font-semibold">Số tiền</th>
            <th scope="col" className="px-4 py-3 font-semibold">Trạng thái</th>
            <th scope="col" className="px-4 py-3 font-semibold">Shipper</th>
            <th scope="col" className="px-4 py-3 font-semibold">Thu lúc</th>
            <th scope="col" className="px-4 py-3 font-semibold">Nộp về lúc</th>
            <th scope="col" className="px-4 py-3">
              <span className="sr-only">Thao tác</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {payments.map((p) => (
            <tr key={p.id} className="border-b border-border last:border-0 hover:bg-surface-muted">
              <td className="px-4 py-3">
                {p.status === 'COLLECTED' && (
                  <input
                    type="checkbox"
                    aria-label={`Chọn khoản của đơn ${p.orderNo}`}
                    className="size-4 accent-primary"
                    checked={selectedIds.has(p.id)}
                    onChange={(e) => onToggle(p, e.target.checked)}
                  />
                )}
              </td>
              <td className="px-4 py-3">
                <Link
                  to="/staff/orders/$orderId"
                  params={{ orderId: p.orderId }}
                  className="font-semibold text-primary tabular-nums hover:underline"
                >
                  {p.orderNo}
                </Link>
              </td>
              <td className="px-4 py-3 text-right whitespace-nowrap tabular-nums">{formatVnd(p.amount)}</td>
              <td className="px-4 py-3">
                <StatusBadge meta={CASH_STATUS[p.status]} />
              </td>
              <td className="max-w-56 truncate px-4 py-3">
                {p.collectedBy ? <ShipperEmail shipperId={p.collectedBy} /> : <span className="text-muted-foreground">–</span>}
              </td>
              <td className="px-4 py-3 whitespace-nowrap tabular-nums">
                {p.collectedAt ? formatDateTime(p.collectedAt) : <span className="text-muted-foreground">–</span>}
              </td>
              <td className="px-4 py-3 whitespace-nowrap tabular-nums">
                {p.remittedAt ? formatDateTime(p.remittedAt) : <span className="text-muted-foreground">–</span>}
              </td>
              <td className="px-4 py-3 text-right">
                {p.status === 'COLLECTED' && (
                  <Button size="sm" variant="outline" onClick={() => onRemit(p)}>
                    Đã nhận tiền
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
