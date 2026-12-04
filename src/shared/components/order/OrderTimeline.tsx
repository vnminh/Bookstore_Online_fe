import { ROLE_LABEL } from '@/shared/auth/auth.dto'
import { StatusBadge } from '@/shared/components/ui/Badge'
import type { StatusChange } from '@/shared/dto/order'
import { ORDER_STATUS } from '@/shared/dto/status'
import { formatDateTime } from '@/shared/lib/format'

/** Lịch sử trạng thái, cũ nhất ở trên. */
export function OrderTimeline({ history, showActor = false }: { history: StatusChange[]; showActor?: boolean }) {
  return (
    <ol className="grid gap-4 border-l-2 border-border pl-4">
      {history.map((h, i) => (
        <li key={`${h.toStatus}-${h.createdAt}-${i}`} className="grid gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge meta={ORDER_STATUS[h.toStatus]} />
            <time dateTime={h.createdAt} className="text-[13px] text-muted-foreground tabular-nums">
              {formatDateTime(h.createdAt)}
            </time>
            {showActor && h.actorRole && (
              <span className="text-[13px] text-muted-foreground">· {ROLE_LABEL[h.actorRole]}</span>
            )}
          </div>
          {h.reason && <p className="text-sm">Lý do: {h.reason}</p>}
        </li>
      ))}
    </ol>
  )
}
