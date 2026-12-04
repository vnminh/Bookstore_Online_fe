import { Button } from '@/shared/components/ui/Button'
import { DELIVERY_STATUS, type DeliveryStatus } from '@/shared/dto/status'

const STATUSES = Object.keys(DELIVERY_STATUS) as DeliveryStatus[]

interface DeliveryStatusFilterProps {
  status?: DeliveryStatus
  onChange: (status?: DeliveryStatus) => void
}

/** Hàng nút lọc theo trạng thái, bấm được bằng một tay trên điện thoại. */
export function DeliveryStatusFilter({ status, onChange }: DeliveryStatusFilterProps) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Lọc theo trạng thái">
      <Button size="sm" variant={status ? 'outline' : 'primary'} aria-pressed={!status} onClick={() => onChange(undefined)}>
        Tất cả
      </Button>
      {STATUSES.map((s) => (
        <Button
          key={s}
          size="sm"
          variant={status === s ? 'primary' : 'outline'}
          aria-pressed={status === s}
          onClick={() => onChange(s)}
        >
          {DELIVERY_STATUS[s].label}
        </Button>
      ))}
    </div>
  )
}
