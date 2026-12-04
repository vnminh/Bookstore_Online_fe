import { Link } from '@tanstack/react-router'
import { StatusBadge } from '@/shared/components/ui/Badge'
import type { OrderSummary } from '@/shared/dto/order'
import { ORDER_STATUS } from '@/shared/dto/status'
import { formatDateTime, formatVnd } from '@/shared/lib/format'

export function StaffOrderTable({ orders }: { orders: OrderSummary[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-surface">
      <table className="w-full text-sm">
        <thead className="text-left text-xs tracking-wide text-muted-foreground uppercase">
          <tr className="border-b border-border">
            <th scope="col" className="px-4 py-3 font-semibold">Mã đơn</th>
            <th scope="col" className="px-4 py-3 font-semibold">Đặt lúc</th>
            <th scope="col" className="px-4 py-3 font-semibold">Người nhận</th>
            <th scope="col" className="px-4 py-3 text-right font-semibold">SL</th>
            <th scope="col" className="px-4 py-3 text-right font-semibold">Tổng tiền</th>
            <th scope="col" className="px-4 py-3 font-semibold">Trạng thái</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id} className="border-b border-border last:border-0 hover:bg-surface-muted">
              <td className="px-4 py-3">
                <Link
                  to="/staff/orders/$orderId"
                  params={{ orderId: o.id }}
                  className="font-semibold text-primary tabular-nums hover:underline"
                >
                  {o.orderNo}
                </Link>
              </td>
              <td className="px-4 py-3 whitespace-nowrap tabular-nums">{formatDateTime(o.placedAt)}</td>
              <td className="px-4 py-3">
                <div>{o.receiverName}</div>
                <div className="text-[13px] text-muted-foreground tabular-nums">{o.receiverPhone}</div>
              </td>
              <td className="px-4 py-3 text-right tabular-nums">{o.totalQuantity}</td>
              <td className="px-4 py-3 text-right whitespace-nowrap tabular-nums">{formatVnd(o.total)}</td>
              <td className="px-4 py-3">
                <StatusBadge meta={ORDER_STATUS[o.status]} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
