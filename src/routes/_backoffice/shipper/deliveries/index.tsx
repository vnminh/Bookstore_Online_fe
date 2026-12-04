import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { Pagination } from '@/shared/components/ui/Pagination'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import { DELIVERY_STATUS, type DeliveryStatus } from '@/shared/dto/status'
import { DeliveryList } from './-components/DeliveryList'
import { DeliveryStatusFilter } from './-components/DeliveryStatusFilter'
import { useDeliveries } from './-hooks/useDeliveries'

interface DeliveriesSearch {
  status?: DeliveryStatus
  page?: number
}

export const Route = createFileRoute('/_backoffice/shipper/deliveries/')({
  validateSearch: (search: Record<string, unknown>): DeliveriesSearch => {
    const page = Number(search.page)
    return {
      status:
        typeof search.status === 'string' && Object.hasOwn(DELIVERY_STATUS, search.status)
          ? (search.status as DeliveryStatus)
          : undefined,
      page: Number.isInteger(page) && page > 0 ? page : undefined,
    }
  },
  component: DeliveriesPage,
})

function DeliveriesPage() {
  const { status, page = 0 } = Route.useSearch()
  const navigate = Route.useNavigate()
  const deliveries = useDeliveries({ status, page })

  let body
  if (deliveries.isPending) body = <PageSpinner />
  else if (deliveries.isError) body = <ErrorState error={deliveries.error} onRetry={() => void deliveries.refetch()} />
  else if (deliveries.data.content.length === 0)
    body = (
      <EmptyState
        title={status ? `Không có chuyến nào “${DELIVERY_STATUS[status].label}”` : 'Chưa có đơn nào được giao cho bạn'}
        description={status ? 'Chọn “Tất cả” để xem mọi chuyến giao.' : 'Khi nhân viên xác nhận đơn và chọn bạn, đơn sẽ hiện ở đây.'}
      />
    )
  else
    body = (
      <>
        <DeliveryList deliveries={deliveries.data.content} />
        <Pagination
          page={deliveries.data.page.number}
          totalPages={deliveries.data.page.totalPages}
          onChange={(p) => void navigate({ search: (prev) => ({ ...prev, page: p || undefined }) })}
        />
      </>
    )

  return (
    <div className="grid gap-6">
      <PageHeader title="Đơn được giao" description="Chuyến mới được giao ở trên. Bấm vào chuyến để nhận hàng, giao xong hoặc ghi khách trả." />
      <DeliveryStatusFilter status={status} onChange={(next) => void navigate({ search: { status: next } })} />
      {body}
    </div>
  )
}
