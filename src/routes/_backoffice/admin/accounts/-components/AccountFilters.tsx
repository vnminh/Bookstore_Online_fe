import { useState, type FormEvent } from 'react'
import { ROLES, ROLE_LABEL, type Role } from '@/shared/auth/auth.dto'
import { Button } from '@/shared/components/ui/Button'
import { Input } from '@/shared/components/ui/Input'
import { Select } from '@/shared/components/ui/Select'
import { ACCOUNT_STATUS, type AccountStatus } from '@/shared/dto/status'
import { cn } from '@/shared/lib/cn'

interface AccountFiltersProps {
  q?: string
  role?: Role
  status?: AccountStatus
  onChange: (patch: { q?: string; role?: Role; status?: AccountStatus }) => void
}

const STATUSES = Object.keys(ACCOUNT_STATUS) as AccountStatus[]

/** Tab trạng thái (lọc nhanh) ở trên, ô tìm kiếm + vai trò ở dưới. */
export function AccountFilters({ q, role, status, onChange }: AccountFiltersProps) {
  const [keyword, setKeyword] = useState(q ?? '')

  function handleSearch(event: FormEvent) {
    event.preventDefault()
    onChange({ q: keyword.trim() || undefined })
  }

  return (
    <div>
      <div role="group" aria-label="Lọc theo trạng thái" className="flex gap-1 border-b border-border px-4 pt-2">
        {[undefined, ...STATUSES].map((value) => {
          const active = value === status
          return (
            <button
              key={value ?? 'all'}
              type="button"
              aria-pressed={active}
              onClick={() => onChange({ status: value })}
              className={cn(
                '-mb-px border-b-2 px-3 py-2 text-sm font-medium transition-colors',
                active
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground',
              )}
            >
              {value ? ACCOUNT_STATUS[value].label : 'Tất cả'}
            </button>
          )
        })}
      </div>
      <form
        onSubmit={handleSearch}
        role="search"
        className="grid items-end gap-3 p-4 sm:grid-cols-[minmax(0,1fr)_200px_auto]"
      >
        <Input
          id="account-search"
          label="Tìm theo email"
          type="search"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          placeholder="vd: nguyen@"
        />
        <Select
          id="account-role"
          label="Vai trò"
          value={role ?? ''}
          onChange={(event) => onChange({ role: (event.target.value || undefined) as Role | undefined })}
        >
          <option value="">Tất cả</option>
          {ROLES.map((value) => (
            <option key={value} value={value}>
              {ROLE_LABEL[value]}
            </option>
          ))}
        </Select>
        <Button type="submit" variant="outline">
          Tìm
        </Button>
      </form>
    </div>
  )
}
