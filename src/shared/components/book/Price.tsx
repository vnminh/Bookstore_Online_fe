import { formatVnd } from '@/shared/lib/format'
import { cn } from '@/shared/lib/cn'

export function Price({ amount, className }: { amount: number; className?: string }) {
  return <span className={cn('font-bold text-price tabular-nums', className)}>{formatVnd(amount)}</span>
}
