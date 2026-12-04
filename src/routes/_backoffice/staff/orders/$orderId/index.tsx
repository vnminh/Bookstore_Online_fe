import { createFileRoute, Link } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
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
import { formatDateTime } from '@/shared/lib/format'
import { useStaffOrder } from '../-hooks/useStaffOrders'
import { ShipperName } from './-components/ShipperName'
import { StaffOrderActions } from './-components/StaffOrderActions'

export const Route = createFileRoute('/_backoffice/staff/orders/$orderId/')({
  component: StaffOrderDetailPage,
})

function StaffOrderDetailPage() {
  const { orderId } = Route.useParams()
  const order = useStaffOrder(orderId)
  const back = (
    <Link to="/staff/orders" className={buttonClass('ghost', 'sm', 'justify-self-start')}>
      ← Hàng đợi đơn
    </Link>
  )

  if (order.isPending) return <PageSpinner />
  if (order.isError) {
    return (
      <div className="grid gap-6">
        {back}
        <PageHeader title="Xử lý đơn" />
        <ErrorState error={order.error} onRetry={() => void order.refetch()} />
      </div>
    )
  }

  const o = order.data
  return (
    <div className="grid gap-6">
      {back}
      <PageHeader title={`Đơn ${o.orderNo}`} actions={<StaffOrderActions orderId={o.id} actions={o.actions} />} />
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
        <span className="flex items-center gap-2">
          <span className="text-muted-foreground">Trạng thái:</span>
          <StatusBadge meta={ORDER_STATUS[o.status]} />
        </span>
        {o.shipperId && (
          <span>
            <span className="text-muted-foreground">Shipper: </span>
            <ShipperName shipperId={o.shipperId} />
          </span>
        )}
        {o.confirmedAt && (
          <span className="tabular-nums">
            <span className="text-muted-foreground">Xác nhận lúc: </span>
            {formatDateTime(o.confirmedAt)}
          </span>
        )}
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
        <div className="grid gap-6">
          <Card className="grid gap-4">
            <h2 className="text-xl">Sách trong đơn</h2>
            <OrderLinesTable lines={o.lines} />
            <OrderTotals subtotal={o.subtotal} shippingFee={o.shippingFee} total={o.total} />
            <p className="text-[13px] text-muted-foreground">Shipper thu tiền mặt đúng số tổng cộng.</p>
          </Card>
          <Card className="grid gap-4">
            <h2 className="text-xl">Giao hàng</h2>
            <OrderInfo order={o} />
          </Card>
        </div>
        <Card className="grid gap-4">
          <h2 className="text-xl">Lịch sử</h2>
          <OrderTimeline history={o.history} showActor />
        </Card>
      </div>
    </div>
  )
}
