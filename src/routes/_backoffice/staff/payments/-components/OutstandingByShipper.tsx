import { Card } from '@/shared/components/ui/Card'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { Spinner } from '@/shared/components/ui/Spinner'
import { cn } from '@/shared/lib/cn'
import { formatVnd } from '@/shared/lib/format'
import { useOutstanding } from '../-hooks/usePayments'
import { ShipperEmail } from './ShipperEmail'

interface OutstandingByShipperProps {
  selectedShipperId?: string
  /** Bấm vào một shipper: lọc các khoản người đó đang giữ. */
  onSelect: (shipperId: string) => void
}

/** Tiền mặt đang ở chỗ từng shipper (đã thu, chưa nộp về), nhiều nhất trước. */
export function OutstandingByShipper({ selectedShipperId, onSelect }: OutstandingByShipperProps) {
  const outstanding = useOutstanding()

  let body
  if (outstanding.isPending) body = <Spinner className="size-5" />
  else if (outstanding.isError) body = <ErrorState error={outstanding.error} onRetry={() => void outstanding.refetch()} />
  else if (outstanding.data.length === 0)
    body = <p className="text-sm text-muted-foreground">Hiện không shipper nào đang giữ tiền.</p>
  else {
    const total = outstanding.data.reduce((sum, s) => sum + s.amount, 0)
    const count = outstanding.data.reduce((sum, s) => sum + s.count, 0)
    body = (
      <div className="grid gap-3">
        <p className="text-sm">
          Tổng đang giữ: <span className="font-semibold tabular-nums">{formatVnd(total)}</span>
          <span className="text-muted-foreground tabular-nums"> · {count} khoản</span>
        </p>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {outstanding.data.map((s) => (
            <li key={s.shipperId}>
              <button
                type="button"
                aria-pressed={selectedShipperId === s.shipperId}
                onClick={() => onSelect(s.shipperId)}
                className={cn(
                  'grid w-full gap-1 rounded-lg border px-4 py-3 text-left hover:bg-surface-muted',
                  selectedShipperId === s.shipperId ? 'border-primary' : 'border-border',
                )}
              >
                <span className="truncate text-sm font-medium">
                  <ShipperEmail shipperId={s.shipperId} />
                </span>
                <span className="flex items-baseline justify-between gap-2">
                  <span className="text-[13px] text-muted-foreground tabular-nums">{s.count} khoản</span>
                  <span className="font-semibold tabular-nums">{formatVnd(s.amount)}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <Card className="grid gap-3">
      <h2 className="text-xl">Shipper đang giữ tiền</h2>
      {body}
    </Card>
  )
}
