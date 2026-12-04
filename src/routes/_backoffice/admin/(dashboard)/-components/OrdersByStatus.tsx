import { Card } from '@/shared/components/ui/Card'
import { ORDER_STATUS, type OrderStatus } from '@/shared/dto/status'
import { formatNumber } from '@/shared/lib/format'

const STATUSES = Object.keys(ORDER_STATUS) as OrderStatus[]

/**
 * Thanh ngang một màu (một chuỗi số liệu): độ dài theo số đơn, số ở đầu thanh.
 * Tên trạng thái là chữ thường (không tô màu), con số luôn hiện nên không phụ thuộc rê chuột.
 */
export function OrdersByStatus({ counts }: { counts: Record<OrderStatus, number> }) {
  const total = STATUSES.reduce((sum, s) => sum + (counts[s] ?? 0), 0)
  const max = Math.max(1, ...STATUSES.map((s) => counts[s] ?? 0))

  return (
    <Card className="grid content-start gap-4">
      <div className="grid gap-1">
        <h2 className="text-xl">Đơn theo trạng thái</h2>
        <p className="text-[13px] text-muted-foreground">Tất cả đơn hiện có, không theo kỳ · {formatNumber(total)} đơn</p>
      </div>
      <ul className="grid gap-2.5">
        {STATUSES.map((s) => {
          const n = counts[s] ?? 0
          const share = total ? Math.round((n / total) * 100) : 0
          return (
            <li
              key={s}
              className="grid grid-cols-[8.5rem_1fr] items-center gap-3 text-sm"
              title={`${ORDER_STATUS[s].label}: ${formatNumber(n)} đơn (${share}%)`}
            >
              <span className="truncate text-muted-foreground">{ORDER_STATUS[s].label}</span>
              <span className="flex items-center gap-2">
                {n > 0 && (
                  <span
                    className="h-3 min-w-0.5 rounded-r bg-primary"
                    style={{ width: `${(n / max) * 85}%` }}
                    aria-hidden="true"
                  />
                )}
                <span className="font-medium tabular-nums">{formatNumber(n)}</span>
              </span>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
