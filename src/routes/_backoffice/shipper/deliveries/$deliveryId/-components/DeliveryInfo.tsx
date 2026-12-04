import { Card } from '@/shared/components/ui/Card'
import { formatDateTime, formatVnd } from '@/shared/lib/format'
import type { DeliveryDetail } from '../../-dto/deliveries.dto'

/** Thông tin giao hàng: người nhận, SĐT (bấm để gọi), địa chỉ, tiền cần thu, các mốc thời gian. */
export function DeliveryInfo({ delivery: d }: { delivery: DeliveryDetail }) {
  const timeline: Array<[string, string | null]> = [
    ['Được giao lúc', d.assignedAt],
    ['Nhận hàng lúc', d.pickedUpAt],
    ['Giao xong lúc', d.deliveredAt],
    ['Kết thúc lúc', d.closedAt],
  ]

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
      <Card className="grid gap-4">
        <h2 className="text-xl">Giao tới</h2>
        <dl className="grid gap-3 text-sm">
          <div className="grid gap-0.5">
            <dt className="text-muted-foreground">Người nhận</dt>
            <dd className="font-medium">{d.receiverName}</dd>
          </div>
          <div className="grid gap-0.5">
            <dt className="text-muted-foreground">Số điện thoại</dt>
            <dd>
              <a href={`tel:${d.receiverPhone}`} className="font-medium text-primary tabular-nums hover:underline">
                {d.receiverPhone}
              </a>
            </dd>
          </div>
          <div className="grid gap-0.5">
            <dt className="text-muted-foreground">Địa chỉ</dt>
            <dd>{d.address}</dd>
          </div>
          {d.reason && (
            <div className="grid gap-0.5">
              <dt className="text-muted-foreground">Lý do</dt>
              <dd>{d.reason}</dd>
            </div>
          )}
        </dl>
      </Card>
      <Card className="grid gap-4">
        <div className="grid gap-1">
          <h2 className="text-xl">Tiền thu hộ</h2>
          <p className="text-2xl font-semibold tabular-nums">{formatVnd(d.codAmount)}</p>
          <p className="text-[13px] text-muted-foreground">Thu đủ tiền mặt khi giao, sau đó nộp về cửa hàng.</p>
        </div>
        <dl className="grid gap-2 border-t border-border pt-4 text-sm">
          {timeline
            .filter(([, at]) => at)
            .map(([label, at]) => (
              <div key={label} className="flex justify-between gap-4">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="tabular-nums">{formatDateTime(at as string)}</dd>
              </div>
            ))}
        </dl>
      </Card>
    </div>
  )
}
