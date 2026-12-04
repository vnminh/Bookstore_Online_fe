import { createFileRoute, Link } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { StatusBadge } from '@/shared/components/ui/Badge'
import { buttonClass } from '@/shared/components/ui/button-styles'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import { DELIVERY_STATUS } from '@/shared/dto/status'
import { useDelivery } from '../-hooks/useDeliveries'
import { DeliveryActions } from './-components/DeliveryActions'
import { DeliveryInfo } from './-components/DeliveryInfo'

export const Route = createFileRoute('/_backoffice/shipper/deliveries/$deliveryId/')({
  component: DeliveryDetailPage,
})

function DeliveryDetailPage() {
  const { deliveryId } = Route.useParams()
  const delivery = useDelivery(deliveryId)
  const back = (
    <Link to="/shipper/deliveries" className={buttonClass('ghost', 'sm', 'justify-self-start')}>
      ← Đơn được giao
    </Link>
  )

  if (delivery.isPending) return <PageSpinner />
  if (delivery.isError) {
    return (
      <div className="grid gap-6">
        {back}
        <PageHeader title="Chi tiết giao hàng" />
        <ErrorState error={delivery.error} onRetry={() => void delivery.refetch()} />
      </div>
    )
  }

  const d = delivery.data
  return (
    <div className="grid gap-6">
      {back}
      <PageHeader title={`Đơn ${d.orderNo}`} actions={<DeliveryActions delivery={d} />} />
      <div className="flex items-center gap-2 text-sm">
        <span className="text-muted-foreground">Trạng thái:</span>
        <StatusBadge meta={DELIVERY_STATUS[d.status]} />
      </div>
      <DeliveryInfo delivery={d} />
    </div>
  )
}
