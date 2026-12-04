import { createFileRoute, Link } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { buttonClass } from '@/shared/components/ui/button-styles'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import { CheckoutForm } from './-components/CheckoutForm'
import { useAddressBook, useCheckoutPreview } from './-hooks/useCheckout'

export const Route = createFileRoute('/_store/_customer/checkout/')({
  component: CheckoutPage,
})

function CheckoutPage() {
  const preview = useCheckoutPreview()
  const addresses = useAddressBook()

  let body
  if (preview.isPending || addresses.isPending) body = <PageSpinner />
  else if (preview.isError) body = <ErrorState error={preview.error} onRetry={() => void preview.refetch()} />
  else if (addresses.isError) body = <ErrorState error={addresses.error} onRetry={() => void addresses.refetch()} />
  else if (preview.data.cart.lines.length === 0)
    body = (
      <EmptyState
        title="Giỏ hàng đang trống"
        description="Thêm sách vào giỏ trước khi đặt hàng."
        action={
          <Link to="/books" className={buttonClass('primary')}>
            Xem sách
          </Link>
        }
      />
    )
  else body = <CheckoutForm preview={preview.data} addresses={addresses.data} onStale={() => void preview.refetch()} />

  return (
    <div className="grid gap-6">
      <PageHeader title="Thanh toán" />
      {body}
    </div>
  )
}
