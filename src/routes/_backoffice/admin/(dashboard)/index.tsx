import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { Button } from '@/shared/components/ui/Button'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import { formatDateTime } from '@/shared/lib/format'
import { BestSellersTable } from './-components/BestSellersTable'
import { formatDay, isIsoDate } from './-components/date-range'
import { KpiTiles } from './-components/KpiTiles'
import { OrdersByStatus } from './-components/OrdersByStatus'
import { OutstandingCashCard } from './-components/OutstandingCashCard'
import { RangePicker } from './-components/RangePicker'
import { StockCard } from './-components/StockCard'
import type { DashboardParams } from './-dto/dashboard.dto'
import { useDashboard } from './-hooks/useDashboard'

export const Route = createFileRoute('/_backoffice/admin/(dashboard)/')({
  validateSearch: (search: Record<string, unknown>): DashboardParams => ({
    from: isIsoDate(search.from) ? search.from : undefined,
    to: isIsoDate(search.to) ? search.to : undefined,
  }),
  component: DashboardPage,
})

function DashboardPage() {
  const { from, to } = Route.useSearch()
  const navigate = Route.useNavigate()
  const dashboard = useDashboard({ from, to })
  const data = dashboard.data

  const picker = (
    <RangePicker
      key={`${from ?? ''}_${to ?? ''}`}
      from={from}
      to={to}
      onChange={(next) => void navigate({ search: next })}
    />
  )

  let body
  if (dashboard.isPending) body = <PageSpinner />
  else if (dashboard.isError) body = <ErrorState error={dashboard.error} onRetry={() => void dashboard.refetch()} />
  else if (data)
    body = (
      <>
        <KpiTiles data={data} />
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <OrdersByStatus counts={data.ordersByStatus} />
          <OutstandingCashCard rows={data.cash.outstandingByShipper} />
        </div>
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <BestSellersTable books={data.bestSellers} />
          <StockCard stock={data.stock} />
        </div>
      </>
    )

  return (
    <div className="grid gap-6">
      <PageHeader
        title="Tổng quan"
        description={
          data
            ? `Từ ${formatDay(data.range.from)} đến ${formatDay(data.range.to)} · cập nhật ${formatDateTime(data.generatedAt)}`
            : 'Doanh thu, đơn hàng, tiền COD và tồn kho của cửa hàng'
        }
        actions={
          <Button variant="outline" loading={dashboard.isFetching && !dashboard.isPending} onClick={() => void dashboard.refetch()}>
            Tải lại
          </Button>
        }
      />
      {picker}
      {body}
    </div>
  )
}
