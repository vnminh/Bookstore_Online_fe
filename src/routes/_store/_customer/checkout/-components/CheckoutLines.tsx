import type { CartLine } from '@/shared/cart/cart.dto'
import { formatVnd } from '@/shared/lib/format'

export function CheckoutLines({ lines }: { lines: CartLine[] }) {
  return (
    <ul className="grid gap-2 text-sm">
      {lines.map((line) => (
        <li key={line.bookId} className="flex justify-between gap-4">
          <span>
            {line.title} <span className="text-muted-foreground tabular-nums">× {line.quantity}</span>
          </span>
          <span className="tabular-nums">{formatVnd(line.lineTotal)}</span>
        </li>
      ))}
    </ul>
  )
}
