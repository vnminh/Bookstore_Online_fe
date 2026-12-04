import { createFileRoute, Link } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'
import { OrderInfo } from '@/shared/components/order/OrderInfo'
import { OrderLinesTable } from '@/shared/components/order/OrderLinesTable'
import { OrderTimeline } from '@/shared/components/order/OrderTimeline'
import { OrderTotals } from '@/shared/components/order/OrderTotals'
import { StatusBadge } from '@/shared/components/ui/Badge'
import { buttonClass } from '@/shared/components/ui/button-styles'
import { Card } from '@/shared/components/ui/Card'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import { ORDER_STATUS } from '@/shared/dto/status'
import { useMyOrder } from '../-hooks/useMyOrders'
import { CancelOrderButton } from './-components/CancelOrderButton'

interface MyOrderSearch {
  /** true khi vừa đặt xong: hiện lời cảm ơn. */
  placed?: boolean
}

export const Route = createFileRoute('/_store/_customer/account/orders/$orderId/')({
  validateSearch: (search: Record<string, unknown>): MyOrderSearch => ({
    placed: search.placed === true || search.placed === 'true' ? true : undefined,
  }),
  component: MyOrderDetailPage,
})

function MyOrderDetailPage() {
  const { orderId } = Route.useParams()
  const { placed } = Route.useSearch()
  const order = useMyOrder(orderId)

  if (order.isPending) return <PageSpinner />
  if (order.isError) {
    return (
      <div className="grid gap-6">
        <PageHeader title="Chi tiết đơn hàng" />
        <ErrorState error={order.error} onRetry={() => void order.refetch()} />
        <Link to="/account/orders" className={buttonClass('outline', 'md', 'justify-self-start')}>
          Về danh sách đơn
        </Link>
      </div>
    )
  }

  const o = order.data
  return (
    <div className="grid gap-6">
      <PageHeader
        title={`Đơn ${o.orderNo}`}
        actions={o.actions.includes('CANCEL') ? <CancelOrderButton orderId={o.id} /> : undefined}
      />
      {placed && o.status === 'PENDING' && (
        <p role="status" className="rounded-xl bg-success-bg px-5 py-4 text-sm text-success">
          Đặt hàng thành công. Cửa hàng sẽ xác nhận đơn sớm; bạn có thể hủy khi đơn còn chờ xác nhận.
        </p>
      )}
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Trạng thái:</span>
        <StatusBadge meta={ORDER_STATUS[o.status]} />
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
        <div className="grid gap-6">
          <Card className="grid gap-4">
            <h2 className="text-xl">Sách đã đặt</h2>
            <OrderLinesTable lines={o.lines} />
            <OrderTotals subtotal={o.subtotal} shippingFee={o.shippingFee} total={o.total} />
          </Card>
          {o.status === 'DELIVERED' && (
            // Phần đánh giá do module review làm: gắn vào từng dòng đơn (orderLineId = line.id)
            <TodoNotice owner="module review (Dev 2)" tasks={['Viết đánh giá từng dòng đơn khi đơn đã giao']} />
          )}
          <Card className="grid gap-4">
            <h2 className="text-xl">Thông tin giao hàng</h2>
            <OrderInfo order={o} />
          </Card>
        </div>
        <Card className="grid gap-4">
          <h2 className="text-xl">Lịch sử</h2>
          <OrderTimeline history={o.history} />
        </Card>
      </div>
    </div>
  )
}
