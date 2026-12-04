import { useState, type FormEvent } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { Select } from '@/shared/components/ui/Select'
import { CASH_STATUS, type CashStatus } from '@/shared/dto/status'
import type { PaymentStatusFilter } from '../-dto/payments.dto'
import { useShippers } from '../-hooks/usePayments'

const STATUSES = Object.keys(CASH_STATUS) as CashStatus[]

export interface PaymentFilterValues {
  status: PaymentStatusFilter
  shipperId?: string
  q?: string
}

interface PaymentFiltersProps extends PaymentFilterValues {
  onChange: (next: PaymentFilterValues) => void
}

export function PaymentFilters({ status, shipperId, q, onChange }: PaymentFiltersProps) {
  const [keyword, setKeyword] = useState(q ?? '')
  const shippers = useShippers()
  const known = shippers.data?.some((s) => s.id === shipperId)

  function handleSearch(event: FormEvent) {
    event.preventDefault()
    onChange({ status, shipperId, q: keyword.trim() || undefined })
  }

  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="w-48">
        <Select
          id="cash-status-filter"
          label="Trạng thái"
          value={status}
          onChange={(e) => onChange({ status: e.target.value as PaymentStatusFilter, shipperId, q })}
        >
          <option value="ALL">Tất cả trạng thái</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {CASH_STATUS[s].label}
            </option>
          ))}
        </Select>
      </div>
      <div className="w-64 max-w-full">
        <Select
          id="shipper-filter"
          label="Shipper đã thu"
          value={shipperId ?? ''}
          onChange={(e) => onChange({ status, shipperId: e.target.value || undefined, q })}
        >
          <option value="">Tất cả shipper</option>
          {shipperId && !known && <option value={shipperId}>Mã {shipperId.slice(0, 8)}</option>}
          {shippers.data?.map((s) => (
            <option key={s.id} value={s.id}>
              {s.email}
            </option>
          ))}
        </Select>
      </div>
      <form role="search" onSubmit={handleSearch} className="flex min-w-60 flex-1 flex-wrap gap-2">
        <label htmlFor="payment-search" className="w-full text-sm font-medium">
          Tìm theo mã đơn
        </label>
        <input
          id="payment-search"
          type="search"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Ví dụ DH2612"
          className="h-10 min-w-0 flex-1 rounded-lg border border-input bg-surface px-3 text-sm placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none"
        />
        <Button type="submit" variant="outline">
          Tìm
        </Button>
      </form>
    </div>
  )
}
