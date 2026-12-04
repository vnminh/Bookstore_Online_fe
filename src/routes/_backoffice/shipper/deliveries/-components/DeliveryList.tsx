import { Link } from '@tanstack/react-router'
import { StatusBadge } from '@/shared/components/ui/Badge'
import { DELIVERY_STATUS } from '@/shared/dto/status'
import { formatDateTime, formatVnd } from '@/shared/lib/format'
import type { DeliverySummary } from '../-dto/deliveries.dto'

/** Danh sách dạng thẻ (dễ bấm trên điện thoại): mỗi thẻ mở trang chi tiết chuyến giao. */
export function DeliveryList({ deliveries }: { deliveries: DeliverySummary[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {deliveries.map((d) => (
        <li key={d.id}>
          <Link
            to="/shipper/deliveries/$deliveryId"
            params={{ deliveryId: d.id }}
            className="grid gap-2 rounded-xl border border-border bg-surface p-4 hover:bg-surface-muted"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-primary tabular-nums">{d.orderNo}</span>
              <StatusBadge meta={DELIVERY_STATUS[d.status]} />
            </div>
            <div className="text-sm">
              <span className="font-medium">{d.receiverName}</span>
              <span className="text-muted-foreground tabular-nums"> · {d.receiverPhone}</span>
            </div>
            <p className="line-clamp-2 text-sm text-muted-foreground">{d.address}</p>
            <div className="flex items-end justify-between gap-2">
              <span className="text-[13px] text-muted-foreground tabular-nums">
                Được giao lúc {formatDateTime(d.assignedAt)}
              </span>
              <span className="text-right">
                <span className="block text-xs text-muted-foreground">Thu hộ</span>
                <span className="font-semibold tabular-nums">{formatVnd(d.codAmount)}</span>
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
