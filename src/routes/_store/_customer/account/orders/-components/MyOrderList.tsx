import { Link } from '@tanstack/react-router'
import { Price } from '@/shared/components/book/Price'
import { StatusBadge } from '@/shared/components/ui/Badge'
import type { OrderSummary } from '@/shared/dto/order'
import { ORDER_STATUS } from '@/shared/dto/status'
import { formatDateTime } from '@/shared/lib/format'

export function MyOrderList({ orders }: { orders: OrderSummary[] }) {
  return (
    <ul className="grid gap-3">
      {orders.map((o) => (
        <li key={o.id}>
          <Link
            to="/account/orders/$orderId"
            params={{ orderId: o.id }}
            className="grid gap-2 rounded-xl border border-border bg-surface p-4 hover:bg-surface-muted sm:grid-cols-[1fr_auto] sm:items-center"
          >
            <div className="grid gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold tabular-nums">{o.orderNo}</span>
                <StatusBadge meta={ORDER_STATUS[o.status]} />
              </div>
              <p className="text-[13px] text-muted-foreground tabular-nums">
                {formatDateTime(o.placedAt)} · {o.totalQuantity} cuốn
              </p>
            </div>
            <Price amount={o.total} />
          </Link>
        </li>
      ))}
    </ul>
  )
}
