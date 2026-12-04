import { createFileRoute, Link } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { buttonClass } from '@/shared/components/ui/button-styles'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { Pagination } from '@/shared/components/ui/Pagination'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import { MyOrderList } from './-components/MyOrderList'
import { useMyOrders } from './-hooks/useMyOrders'

interface MyOrdersSearch {
  page?: number
}

export const Route = createFileRoute('/_store/_customer/account/orders/')({
  validateSearch: (search: Record<string, unknown>): MyOrdersSearch => {
    const page = Number(search.page)
    return { page: Number.isInteger(page) && page > 0 ? page : undefined }
  },
  component: MyOrdersPage,
})

function MyOrdersPage() {
  const { page = 0 } = Route.useSearch()
  const navigate = Route.useNavigate()
  const orders = useMyOrders(page)

  let body
  if (orders.isPending) body = <PageSpinner />
  else if (orders.isError) body = <ErrorState error={orders.error} onRetry={() => void orders.refetch()} />
  else if (orders.data.content.length === 0)
    body = (
      <EmptyState
        title="Bạn chưa có đơn hàng nào"
        description="Đơn bạn đặt sẽ hiện ở đây để theo dõi."
        action={
          <Link to="/books" className={buttonClass('primary')}>
            Mua sách
          </Link>
        }
      />
    )
  else
    body = (
      <>
        <MyOrderList orders={orders.data.content} />
        <Pagination
          page={orders.data.page.number}
          totalPages={orders.data.page.totalPages}
          onChange={(p) => void navigate({ search: { page: p || undefined } })}
        />
      </>
    )

  return (
    <div className="grid gap-6">
      <PageHeader title="Đơn hàng của tôi" />
      {body}
    </div>
  )
}
