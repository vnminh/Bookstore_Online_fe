import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { Pagination } from '@/shared/components/ui/Pagination'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import { ORDER_STATUS, type OrderStatus } from '@/shared/dto/status'
import { StaffOrderFilters } from './-components/StaffOrderFilters'
import { StaffOrderTable } from './-components/StaffOrderTable'
import { useStaffOrders } from './-hooks/useStaffOrders'

interface StaffOrdersSearch {
  status?: OrderStatus
  q?: string
  page?: number
}

export const Route = createFileRoute('/_backoffice/staff/orders/')({
  validateSearch: (search: Record<string, unknown>): StaffOrdersSearch => {
    const page = Number(search.page)
    return {
      status: typeof search.status === 'string' && Object.hasOwn(ORDER_STATUS, search.status) ? (search.status as OrderStatus) : undefined,
      q: typeof search.q === 'string' && search.q ? search.q : undefined,
      page: Number.isInteger(page) && page > 0 ? page : undefined,
    }
  },
  component: StaffOrdersPage,
})

function StaffOrdersPage() {
  const { status, q, page = 0 } = Route.useSearch()
  const navigate = Route.useNavigate()
  const orders = useStaffOrders({ status, q, page })
  const filtered = Boolean(status || q)

  let body
  if (orders.isPending) body = <PageSpinner />
  else if (orders.isError) body = <ErrorState error={orders.error} onRetry={() => void orders.refetch()} />
  else if (orders.data.content.length === 0)
    body = (
      <EmptyState
        title={filtered ? 'Không có đơn nào khớp bộ lọc' : 'Chưa có đơn hàng nào'}
        description={filtered ? 'Thử bỏ bớt điều kiện lọc hoặc tìm bằng mã đơn khác.' : undefined}
      />
    )
  else
    body = (
      <>
        <StaffOrderTable orders={orders.data.content} />
        <Pagination
          page={orders.data.page.number}
          totalPages={orders.data.page.totalPages}
          onChange={(p) => void navigate({ search: (prev) => ({ ...prev, page: p || undefined }) })}
        />
      </>
    )

  return (
    <div className="grid gap-6">
      <PageHeader title="Hàng đợi đơn" description="Đơn mới nhất ở trên. Lọc “Chờ xác nhận” để xử lý đơn mới." />
      <StaffOrderFilters
        key={q ?? ''}
        status={status}
        q={q}
        onChange={(next) => void navigate({ search: { ...next, page: undefined } })}
      />
      {body}
    </div>
  )
}
