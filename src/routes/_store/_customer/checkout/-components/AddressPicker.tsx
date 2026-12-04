import { cn } from '@/shared/lib/cn'
import { formatAddress, type CheckoutAddress } from '../-dto/checkout.dto'

interface AddressPickerProps {
  addresses: CheckoutAddress[]
  value: string | null
  onChange: (id: string) => void
}

export function AddressPicker({ addresses, value, onChange }: AddressPickerProps) {
  return (
    <fieldset className="grid gap-2">
      <legend className="sr-only">Địa chỉ giao hàng</legend>
      {addresses.map((a) => (
        <label
          key={a.id}
          className={cn(
            'flex cursor-pointer gap-3 rounded-lg border p-3 text-sm',
            value === a.id ? 'border-primary bg-surface-muted' : 'border-border hover:bg-surface-muted',
          )}
        >
          <input
            type="radio"
            name="address"
            value={a.id}
            checked={value === a.id}
            onChange={() => onChange(a.id)}
            className="mt-1 accent-primary"
          />
          <span className="grid gap-0.5">
            <span className="font-semibold">
              {a.receiverName} · {a.receiverPhone}
              {a.isDefault && <span className="ml-2 text-xs font-normal text-muted-foreground">(mặc định)</span>}
            </span>
            <span className="text-muted-foreground">{formatAddress(a)}</span>
          </span>
        </label>
      ))}
    </fieldset>
  )
}
