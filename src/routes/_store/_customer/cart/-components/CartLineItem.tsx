import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import { getErrorMessage } from '@/shared/api/types'
import { BookCover } from '@/shared/components/book/BookCover'
import { Price } from '@/shared/components/book/Price'
import { Button } from '@/shared/components/ui/Button'
import type { CartLine } from '@/shared/cart/cart.dto'
import { useRemoveCartItem, useUpdateCartItem } from '@/shared/cart/useCart'
import { formatVnd } from '@/shared/lib/format'

export function CartLineItem({ line, maxQuantity }: { line: CartLine; maxQuantity: number }) {
  const update = useUpdateCartItem()
  const remove = useRemoveCartItem()
  const [error, setError] = useState<string | null>(null)
  const busy = update.isPending || remove.isPending
  const limit = Math.min(maxQuantity, Math.max(line.availableQuantity, line.quantity))

  function changeQuantity(quantity: number) {
    setError(null)
    update.mutate({ bookId: line.bookId, quantity }, { onError: (e) => setError(getErrorMessage(e)) })
  }

  function handleRemove() {
    setError(null)
    remove.mutate(line.bookId, { onError: (e) => setError(getErrorMessage(e)) })
  }

  const title = line.slug ? (
    <Link to="/books/$slug" params={{ slug: line.slug }} className="font-semibold hover:text-primary">
      {line.title}
    </Link>
  ) : (
    <span className="font-semibold">{line.title}</span>
  )

  return (
    <li className="grid grid-cols-[4rem_1fr] gap-4 py-4 sm:grid-cols-[4rem_1fr_auto]">
      <BookCover title={line.title} coverUrl={line.coverUrl} className="w-16" />
      <div className="grid content-start gap-1">
        {title}
        <Price amount={line.unitPrice} className="text-sm" />
        {!line.active && <p className="text-[13px] text-danger">Sách đã ngừng bán, vui lòng xóa khỏi giỏ.</p>}
        {line.active && line.quantity > line.availableQuantity && (
          <p className="text-[13px] text-danger">
            {line.availableQuantity === 0 ? 'Sách đã hết hàng.' : `Chỉ còn ${line.availableQuantity} cuốn.`}
          </p>
        )}
        {error && (
          <p role="alert" className="text-[13px] text-danger">
            {error}
          </p>
        )}
      </div>
      <div className="col-span-2 flex items-center justify-between gap-4 sm:col-span-1 sm:grid sm:justify-items-end">
        <div className="flex items-center gap-1" role="group" aria-label={`Số lượng ${line.title}`}>
          <Button
            variant="outline"
            size="sm"
            aria-label="Giảm số lượng"
            disabled={busy || line.quantity <= 1}
            onClick={() => changeQuantity(line.quantity - 1)}
          >
            −
          </Button>
          <span className="w-8 text-center tabular-nums" aria-live="polite">
            {line.quantity}
          </span>
          <Button
            variant="outline"
            size="sm"
            aria-label="Tăng số lượng"
            disabled={busy || !line.active || line.quantity >= limit}
            onClick={() => changeQuantity(line.quantity + 1)}
          >
            +
          </Button>
        </div>
        <span className="font-semibold tabular-nums">{formatVnd(line.lineTotal)}</span>
        <Button variant="ghost" size="sm" disabled={busy} onClick={handleRemove}>
          Xóa
        </Button>
      </div>
    </li>
  )
}
