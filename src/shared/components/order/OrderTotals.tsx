import { Price } from '@/shared/components/book/Price'
import { formatVnd } from '@/shared/lib/format'

interface OrderTotalsProps {
  subtotal: number
  shippingFee: number
  total: number
  /** Hiện gợi ý "mua thêm X để được miễn phí giao hàng". */
  freeShippingThreshold?: number | null
}

export function OrderTotals({ subtotal, shippingFee, total, freeShippingThreshold }: OrderTotalsProps) {
  const missing = freeShippingThreshold != null && shippingFee > 0 ? freeShippingThreshold - subtotal : 0
  return (
    <dl className="grid gap-2 text-sm">
      <div className="flex justify-between gap-4">
        <dt className="text-muted-foreground">Tạm tính</dt>
        <dd className="tabular-nums">{formatVnd(subtotal)}</dd>
      </div>
      <div className="flex justify-between gap-4">
        <dt className="text-muted-foreground">Phí giao hàng</dt>
        <dd className="tabular-nums">{shippingFee === 0 ? 'Miễn phí' : formatVnd(shippingFee)}</dd>
      </div>
      {missing > 0 && (
        <p className="text-[13px] text-muted-foreground">
          Mua thêm {formatVnd(missing)} để được miễn phí giao hàng.
        </p>
      )}
      <div className="flex items-baseline justify-between gap-4 border-t border-border pt-2">
        <dt className="font-semibold">Tổng cộng</dt>
        <dd>
          <Price amount={total} className="text-lg" />
        </dd>
      </div>
    </dl>
  )
}
