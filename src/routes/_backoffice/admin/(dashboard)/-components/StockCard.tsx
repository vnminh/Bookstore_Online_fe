import { Link } from '@tanstack/react-router'
import { Badge } from '@/shared/components/ui/Badge'
import { buttonClass } from '@/shared/components/ui/button-styles'
import { Card } from '@/shared/components/ui/Card'
import { formatNumber } from '@/shared/lib/format'
import type { Dashboard } from '../-dto/dashboard.dto'

/** Một con số nhỏ trong thẻ: nhãn trên, số dưới. */
function Figure({ label, value }: { label: string; value: number }) {
  return (
    <div className="grid gap-0.5">
      <p className="text-[13px] text-muted-foreground">{label}</p>
      <p className="text-xl font-semibold">{formatNumber(value)}</p>
    </div>
  )
}

/** Đầu sách đang bán / đã ẩn và danh sách sách sắp hết (ít nhất trước). */
export function StockCard({ stock }: { stock: Dashboard['stock'] }) {
  const more = stock.lowStockCount - stock.lowStock.length
  return (
    <Card className="grid content-start gap-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="grid gap-1">
          <h2 className="text-xl">Sách và tồn kho</h2>
          <p className="text-[13px] text-muted-foreground">
            Sắp hết: sách đang bán còn bán được từ {formatNumber(stock.lowStockThreshold)} cuốn trở xuống (hiện tại)
          </p>
        </div>
        <Link to="/staff/inventory" className={buttonClass('outline', 'sm')}>
          Mở trang tồn kho
        </Link>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <Figure label="Đang bán" value={stock.activeBooks} />
        <Figure label="Đã ẩn" value={stock.hiddenBooks} />
        <Figure label="Sắp hết" value={stock.lowStockCount} />
      </div>
      {stock.lowStock.length === 0 ? (
        <p className="text-sm text-muted-foreground">Không có sách nào sắp hết hàng.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-xs tracking-wide text-muted-foreground uppercase">
              <tr className="border-b border-border">
                <th scope="col" className="py-2 pr-3 font-semibold">Sách</th>
                <th scope="col" className="py-2 pr-3 text-right font-semibold" title="Tồn thực tế trong kho">Trong kho</th>
                <th scope="col" className="py-2 pr-3 text-right font-semibold" title="Đang giữ cho đơn chưa giao">Đang giữ</th>
                <th scope="col" className="py-2 text-right font-semibold">Bán được</th>
              </tr>
            </thead>
            <tbody>
              {stock.lowStock.map((b) => (
                <tr key={b.bookId} className="border-b border-border last:border-0">
                  <td className="py-2 pr-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span>{b.title ?? `Mã ${b.bookId.slice(0, 8)}`}</span>
                      {b.available <= 0 ? <Badge tone="danger">Hết hàng</Badge> : <Badge tone="warning">Sắp hết</Badge>}
                    </div>
                  </td>
                  <td className="py-2 pr-3 text-right tabular-nums">{formatNumber(b.onHand)}</td>
                  <td className="py-2 pr-3 text-right tabular-nums">{formatNumber(b.reserved)}</td>
                  <td className="py-2 text-right font-semibold tabular-nums">{formatNumber(b.available)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {more > 0 && (
            <p className="pt-2 text-[13px] text-muted-foreground">Còn {formatNumber(more)} sách sắp hết khác.</p>
          )}
        </div>
      )}
    </Card>
  )
}
