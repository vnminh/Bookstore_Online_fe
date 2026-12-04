import { Card } from '@/shared/components/ui/Card'
import { formatNumber, formatVnd } from '@/shared/lib/format'
import type { Dashboard } from '../-dto/dashboard.dto'

interface TileProps {
  label: string
  value: string
  note: string
}

/** Ô số liệu: nhãn, một con số lớn, một dòng giải thích. */
function Tile({ label, value, note }: TileProps) {
  return (
    <Card className="grid content-start gap-1">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-2xl font-semibold">{value}</p>
      <p className="text-[13px] text-muted-foreground">{note}</p>
    </Card>
  )
}

export function KpiTiles({ data }: { data: Dashboard }) {
  const { revenue, cash } = data
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Tile
        label="Doanh thu trong kỳ"
        value={formatVnd(revenue.total)}
        note={`Tiền sách ${formatVnd(revenue.subtotal)}, còn lại là phí giao`}
      />
      <Tile
        label="Đơn đã giao trong kỳ"
        value={formatNumber(revenue.orderCount)}
        note="Tính theo ngày giao thành công"
      />
      <Tile
        label="Tiền shipper đang giữ"
        value={formatVnd(cash.outstandingAmount)}
        note={`${formatNumber(cash.outstandingCount)} khoản chưa nộp về (hiện tại)`}
      />
      <Tile
        label="Đã nộp về trong kỳ"
        value={formatVnd(cash.remittedAmount)}
        note={`${formatNumber(cash.remittedCount)} khoản đã xác nhận`}
      />
    </div>
  )
}
