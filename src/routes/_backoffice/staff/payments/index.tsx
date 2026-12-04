import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { Button } from '@/shared/components/ui/Button'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { Pagination } from '@/shared/components/ui/Pagination'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import { CASH_STATUS, type CashStatus } from '@/shared/dto/status'
import { formatVnd } from '@/shared/lib/format'
import { OutstandingByShipper } from './-components/OutstandingByShipper'
import { PaymentFilters, type PaymentFilterValues } from './-components/PaymentFilters'
import { PaymentTable } from './-components/PaymentTable'
import { RemitDialog } from './-components/RemitDialog'
import { MAX_REMIT_BATCH, type CashPayment, type PaymentStatusFilter, type RemittanceResult } from './-dto/payments.dto'
import { usePayments } from './-hooks/usePayments'

interface PaymentsSearch {
  /** Bỏ trống = COLLECTED (khoản shipper đang giữ, việc cần làm); `ALL` = mọi trạng thái. */
  status?: PaymentStatusFilter
  shipperId?: string
  q?: string
  page?: number
}

export const Route = createFileRoute('/_backoffice/staff/payments/')({
  validateSearch: (search: Record<string, unknown>): PaymentsSearch => {
    const page = Number(search.page)
    const status = search.status
    return {
      status:
        status === 'ALL' || (typeof status === 'string' && Object.hasOwn(CASH_STATUS, status))
          ? (status as PaymentStatusFilter)
          : undefined,
      shipperId: typeof search.shipperId === 'string' && search.shipperId ? search.shipperId : undefined,
      q: typeof search.q === 'string' && search.q ? search.q : undefined,
      page: Number.isInteger(page) && page > 0 ? page : undefined,
    }
  },
  component: PaymentsPage,
})

function PaymentsPage() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const status: PaymentStatusFilter = search.status ?? 'COLLECTED'
  const [done, setDone] = useState<RemittanceResult | null>(null)

  function applyFilters(next: PaymentFilterValues) {
    setDone(null)
    void navigate({ search: { ...next, status: next.status === 'COLLECTED' ? undefined : next.status } })
  }

  return (
    <div className="grid gap-6">
      <PageHeader
        title="Tiền COD"
        description="Shipper thu tiền mặt khi giao xong rồi nộp về cửa hàng. Xác nhận khi bạn đã nhận đủ tiền."
      />
      <OutstandingByShipper
        selectedShipperId={search.shipperId}
        onSelect={(shipperId) => applyFilters({ status: 'COLLECTED', shipperId })}
      />
      {done && (
        <p role="status" className="rounded-lg bg-success-bg px-4 py-3 text-sm text-success">
          Đã xác nhận nhận <span className="font-semibold tabular-nums">{formatVnd(done.amount)}</span> cho{' '}
          <span className="tabular-nums">{done.count}</span> khoản.
        </p>
      )}
      <PaymentFilters
        key={search.q ?? ''}
        status={status}
        shipperId={search.shipperId}
        q={search.q}
        onChange={applyFilters}
      />
      {/* key: đổi bộ lọc hoặc trang thì bỏ các khoản đang chọn */}
      <PaymentList
        key={JSON.stringify(search)}
        status={status === 'ALL' ? undefined : status}
        shipperId={search.shipperId}
        q={search.q}
        page={search.page ?? 0}
        onPage={(p) => void navigate({ search: (prev) => ({ ...prev, page: p || undefined }) })}
        onDone={setDone}
      />
    </div>
  )
}

interface PaymentListProps {
  status?: CashStatus
  shipperId?: string
  q?: string
  page: number
  onPage: (page: number) => void
  onDone: (result: RemittanceResult) => void
}

function PaymentList({ status, shipperId, q, page, onPage, onDone }: PaymentListProps) {
  const payments = usePayments({ status, shipperId, q, page })
  const [selected, setSelected] = useState<Map<string, CashPayment>>(new Map())
  const [confirming, setConfirming] = useState<CashPayment[] | null>(null)
  const filtered = Boolean(shipperId || q)

  function toggle(list: CashPayment[], checked: boolean) {
    setSelected((prev) => {
      const next = new Map(prev)
      for (const p of list) {
        if (checked) next.set(p.id, p)
        else next.delete(p.id)
      }
      return next
    })
  }

  if (payments.isPending) return <PageSpinner />
  if (payments.isError) return <ErrorState error={payments.error} onRetry={() => void payments.refetch()} />
  if (payments.data.content.length === 0) {
    return (
      <EmptyState
        title={
          status === 'COLLECTED' && !filtered
            ? 'Không có khoản nào đang chờ nộp về'
            : 'Không có khoản thu nào khớp bộ lọc'
        }
        description={
          status === 'COLLECTED' && !filtered
            ? 'Khi shipper giao xong đơn, khoản thu sẽ hiện ở đây để bạn xác nhận.'
            : 'Thử bỏ bớt điều kiện lọc hoặc tìm bằng mã đơn khác.'
        }
      />
    )
  }

  const chosen = [...selected.values()]
  const chosenTotal = chosen.reduce((sum, p) => sum + p.amount, 0)

  return (
    <div className="grid gap-4">
      {chosen.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface px-4 py-3">
          <p className="text-sm">
            Đã chọn <span className="font-semibold tabular-nums">{chosen.length}</span> khoản · Tổng{' '}
            <span className="font-semibold tabular-nums">{formatVnd(chosenTotal)}</span>
          </p>
          <div className="flex flex-wrap gap-2">
            <Button variant="ghost" size="sm" onClick={() => setSelected(new Map())}>
              Bỏ chọn
            </Button>
            <Button size="sm" disabled={chosen.length > MAX_REMIT_BATCH} onClick={() => setConfirming(chosen)}>
              Xác nhận đã nhận tiền
            </Button>
          </div>
        </div>
      )}
      <PaymentTable
        payments={payments.data.content}
        selectedIds={new Set(selected.keys())}
        onToggle={(p, checked) => toggle([p], checked)}
        onToggleAll={toggle}
        onRemit={(p) => setConfirming([p])}
      />
      <Pagination page={payments.data.page.number} totalPages={payments.data.page.totalPages} onChange={onPage} />
      <RemitDialog
        open={confirming !== null}
        payments={confirming ?? []}
        onClose={() => setConfirming(null)}
        onDone={(result) => {
          setConfirming(null)
          setSelected(new Map())
          onDone(result)
        }}
      />
    </div>
  )
}
