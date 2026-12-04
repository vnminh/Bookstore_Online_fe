import { useState, type FormEvent } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { Input } from '@/shared/components/ui/Input'
import type { DashboardParams } from '../-dto/dashboard.dto'
import { addDays, todayVn } from './date-range'

interface RangePickerProps extends DashboardParams {
  onChange: (next: DashboardParams) => void
}

/** Chọn kỳ: 7 ngày, 30 ngày (mặc định), tháng này, hoặc tự chọn ngày. Một hàng phía trên số liệu. */
export function RangePicker({ from, to, onChange }: RangePickerProps) {
  const today = todayVn()
  const presets: Array<{ label: string; value: DashboardParams }> = [
    { label: '7 ngày', value: { from: addDays(today, -6) } },
    { label: '30 ngày', value: {} },
    { label: 'Tháng này', value: { from: `${today.slice(0, 8)}01` } },
  ]
  const isActive = (p: DashboardParams) => p.from === from && p.to === to
  const custom = !presets.some((p) => isActive(p.value))

  const [draftFrom, setDraftFrom] = useState(from ?? addDays(today, -29))
  const [draftTo, setDraftTo] = useState(to ?? today)
  const invalid = draftFrom > draftTo

  function apply(event: FormEvent) {
    event.preventDefault()
    if (!invalid) onChange({ from: draftFrom, to: draftTo })
  }

  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Kỳ thống kê">
        {presets.map((p) => (
          <Button
            key={p.label}
            size="sm"
            variant={isActive(p.value) ? 'primary' : 'outline'}
            aria-pressed={isActive(p.value)}
            onClick={() => onChange(p.value)}
          >
            {p.label}
          </Button>
        ))}
      </div>
      <form onSubmit={apply} className="flex flex-wrap items-end gap-2" aria-label="Tự chọn kỳ">
        <div className="w-40">
          <Input id="range-from" label="Từ ngày" type="date" value={draftFrom} max={draftTo}
            onChange={(e) => setDraftFrom(e.target.value)} />
        </div>
        <div className="w-40">
          <Input id="range-to" label="Đến ngày" type="date" value={draftTo} min={draftFrom}
            onChange={(e) => setDraftTo(e.target.value)}
            error={invalid ? 'Phải sau ngày bắt đầu' : undefined} />
        </div>
        <Button type="submit" size="md" variant={custom ? 'primary' : 'outline'} disabled={invalid || !draftFrom || !draftTo}>
          Xem
        </Button>
      </form>
    </div>
  )
}
