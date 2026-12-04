import { Link } from '@tanstack/react-router'
import { buttonClass } from '@/shared/components/ui/button-styles'
import { Card } from '@/shared/components/ui/Card'
import { formatNumber, formatVnd } from '@/shared/lib/format'
import type { ShipperCash } from '../-dto/dashboard.dto'
import { useShippers } from '../-hooks/useDashboard'

/** Shipper đang giữ tiền nhiều nhất (hiện tại, không theo kỳ). */
export function OutstandingCashCard({ rows }: { rows: ShipperCash[] }) {
  const shippers = useShippers()
  const email = (id: string) => shippers.data?.find((s) => s.id === id)?.email ?? `Mã ${id.slice(0, 8)}`

  return (
    <Card className="grid content-start gap-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="grid gap-1">
          <h2 className="text-xl">Tiền chưa nộp theo shipper</h2>
          <p className="text-[13px] text-muted-foreground">Đã thu khi giao, chưa nộp về cửa hàng</p>
        </div>
        <Link to="/staff/payments" className={buttonClass('outline', 'sm')}>
          Trang Tiền COD
        </Link>
      </div>
      {rows.length === 0 ? (
        <p className="text-sm text-muted-foreground">Không shipper nào đang giữ tiền.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-xs tracking-wide text-muted-foreground uppercase">
              <tr className="border-b border-border">
                <th scope="col" className="py-2 pr-3 font-semibold">Shipper</th>
                <th scope="col" className="py-2 pr-3 text-right font-semibold">Số khoản</th>
                <th scope="col" className="py-2 text-right font-semibold">Số tiền</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.shipperId} className="border-b border-border last:border-0">
                  <td className="max-w-56 truncate py-2 pr-3">{email(r.shipperId)}</td>
                  <td className="py-2 pr-3 text-right tabular-nums">{formatNumber(r.count)}</td>
                  <td className="py-2 text-right whitespace-nowrap tabular-nums">{formatVnd(r.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  )
}
