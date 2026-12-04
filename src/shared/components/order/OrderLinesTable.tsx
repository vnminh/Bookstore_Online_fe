import type { OrderLine } from '@/shared/dto/order'
import { formatVnd } from '@/shared/lib/format'

/** Bảng dòng đơn: tên và giá là ảnh chụp lúc đặt, không đổi theo giá sách hiện tại. */
export function OrderLinesTable({ lines }: { lines: OrderLine[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="text-left text-xs tracking-wide text-muted-foreground uppercase">
          <tr className="border-b border-border">
            <th scope="col" className="py-2 pr-3 font-semibold">
              Sách
            </th>
            <th scope="col" className="px-3 py-2 text-right font-semibold">
              Đơn giá
            </th>
            <th scope="col" className="px-3 py-2 text-right font-semibold">
              SL
            </th>
            <th scope="col" className="py-2 pl-3 text-right font-semibold">
              Thành tiền
            </th>
          </tr>
        </thead>
        <tbody>
          {lines.map((line) => (
            <tr key={line.id} className="border-b border-border last:border-0">
              <td className="py-3 pr-3 font-medium">{line.title}</td>
              <td className="px-3 py-3 text-right tabular-nums">{formatVnd(line.unitPrice)}</td>
              <td className="px-3 py-3 text-right tabular-nums">{line.quantity}</td>
              <td className="py-3 pl-3 text-right tabular-nums">{formatVnd(line.lineTotal)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
