import { useState, type FormEvent } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { Select } from '@/shared/components/ui/Select'
import { ORDER_STATUS, type OrderStatus } from '@/shared/dto/status'

const STATUSES = Object.keys(ORDER_STATUS) as OrderStatus[]

interface StaffOrderFiltersProps {
  status?: OrderStatus
  q?: string
  onChange: (next: { status?: OrderStatus; q?: string }) => void
}

export function StaffOrderFilters({ status, q, onChange }: StaffOrderFiltersProps) {
  const [keyword, setKeyword] = useState(q ?? '')

  function handleSearch(event: FormEvent) {
    event.preventDefault()
    onChange({ status, q: keyword.trim() || undefined })
  }

  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="w-48">
        <Select
          id="status-filter"
          label="Trạng thái"
          hideLabel
          value={status ?? ''}
          onChange={(e) => onChange({ status: (e.target.value || undefined) as OrderStatus | undefined, q })}
        >
          <option value="">Tất cả trạng thái</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {ORDER_STATUS[s].label}
            </option>
          ))}
        </Select>
      </div>
      <form role="search" onSubmit={handleSearch} className="flex flex-1 flex-wrap gap-2">
        <label htmlFor="order-search" className="sr-only">
          Tìm theo mã đơn hoặc số điện thoại
        </label>
        <input
          id="order-search"
          type="search"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Mã đơn hoặc SĐT người nhận"
          className="h-10 min-w-0 flex-1 rounded-lg border border-input bg-surface px-3 text-sm placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none"
        />
        <Button type="submit" variant="outline">
          Tìm
        </Button>
      </form>
    </div>
  )
}
