import { Card } from '@/shared/components/ui/Card'
import { formatNumber, formatVnd } from '@/shared/lib/format'
import type { BestSeller } from '../-dto/dashboard.dto'

export function BestSellersTable({ books }: { books: BestSeller[] }) {
  return (
    <Card className="grid content-start gap-4">
      <div className="grid gap-1">
        <h2 className="text-xl">Sách bán chạy</h2>
        <p className="text-[13px] text-muted-foreground">Theo số cuốn trong các đơn đã giao trong kỳ</p>
      </div>
      {books.length === 0 ? (
        <p className="text-sm text-muted-foreground">Chưa có đơn nào được giao trong kỳ này.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-xs tracking-wide text-muted-foreground uppercase">
              <tr className="border-b border-border">
                <th scope="col" className="w-10 py-2 pr-3 font-semibold">#</th>
                <th scope="col" className="py-2 pr-3 font-semibold">Sách</th>
                <th scope="col" className="py-2 pr-3 text-right font-semibold">Số cuốn</th>
                <th scope="col" className="py-2 text-right font-semibold">Tiền sách</th>
              </tr>
            </thead>
            <tbody>
              {books.map((b, i) => (
                <tr key={b.bookId} className="border-b border-border last:border-0">
                  <td className="py-2 pr-3 text-muted-foreground tabular-nums">{i + 1}</td>
                  <td className="py-2 pr-3">{b.title}</td>
                  <td className="py-2 pr-3 text-right tabular-nums">{formatNumber(b.quantity)}</td>
                  <td className="py-2 text-right whitespace-nowrap tabular-nums">{formatVnd(b.revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  )
}
