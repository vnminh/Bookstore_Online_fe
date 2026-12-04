import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { getErrorMessage } from '@/shared/api/types'
import { CartIssueList } from '@/shared/cart/CartIssueList'
import { useCart, useClearCart } from '@/shared/cart/useCart'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { Button } from '@/shared/components/ui/Button'
import { buttonClass } from '@/shared/components/ui/button-styles'
import { Card } from '@/shared/components/ui/Card'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import { CartLineItem } from './-components/CartLineItem'
import { CartSummary } from './-components/CartSummary'

export const Route = createFileRoute('/_store/_customer/cart/')({
  component: CartPage,
})

function CartPage() {
  const cart = useCart()
  const clear = useClearCart()
  const [clearError, setClearError] = useState<string | null>(null)

  if (cart.isPending) return <PageSpinner />
  if (cart.isError) return <ErrorState error={cart.error} onRetry={() => void cart.refetch()} />

  const data = cart.data
  if (data.lines.length === 0) {
    return (
      <div className="grid gap-6">
        <PageHeader title="Giỏ hàng" />
        <EmptyState
          title="Giỏ hàng đang trống"
          description="Chọn vài cuốn sách bạn thích rồi quay lại đây."
          action={
            <Link to="/books" className={buttonClass('primary')}>
              Xem sách
            </Link>
          }
        />
      </div>
    )
  }

  return (
    <div className="grid gap-6">
      <PageHeader
        title="Giỏ hàng"
        description={`${data.totalQuantity} cuốn`}
        actions={
          <Button
            variant="ghost"
            size="sm"
            loading={clear.isPending}
            onClick={() => {
              setClearError(null)
              clear.mutate(undefined, { onError: (e) => setClearError(getErrorMessage(e)) })
            }}
          >
            Xóa hết
          </Button>
        }
      />
      {clearError && (
        <p role="alert" className="rounded-lg bg-danger-bg px-4 py-3 text-sm text-danger">
          {clearError}
        </p>
      )}
      <CartIssueList issues={data.issues} />
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
        <Card className="py-0">
          <ul className="divide-y divide-border">
            {data.lines.map((line) => (
              <CartLineItem key={line.bookId} line={line} maxQuantity={data.maxQuantityPerBook} />
            ))}
          </ul>
        </Card>
        <CartSummary cart={data} />
      </div>
    </div>
  )
}
