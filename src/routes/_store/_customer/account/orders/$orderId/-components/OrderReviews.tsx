import { Card } from '@/shared/components/ui/Card'
import type { OrderLine } from '@/shared/dto/order'
import { OrderLineReviewForm } from '@/shared/review/OrderLineReviewForm'

/** Đơn đã giao: mỗi dòng đơn một form đánh giá (form của module review, Dev 2). */
export function OrderReviews({ lines }: { lines: OrderLine[] }) {
  return (
    <Card className="grid gap-4">
      <h2 className="text-xl">Đánh giá sách</h2>
      <ul className="grid gap-4">
        {lines.map((line) => (
          <li key={line.id} className="grid gap-3 border-t border-border pt-4 first:border-t-0 first:pt-0">
            <p className="font-semibold">{line.title}</p>
            <OrderLineReviewForm orderLineId={line.id} />
          </li>
        ))}
      </ul>
    </Card>
  )
}
