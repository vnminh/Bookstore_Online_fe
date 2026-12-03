import { formatNumber } from '@/shared/lib/format'

export function RatingStars({ value, count }: { value: number; count?: number }) {
  const full = Math.round(value)
  return (
    <span className="inline-flex items-center gap-1 text-xs" aria-label={`${value} trên 5 sao`}>
      <span className="tracking-[1px] text-star" aria-hidden="true">
        {'★'.repeat(full)}
        <span className="text-border">{'★'.repeat(5 - full)}</span>
      </span>
      {count !== undefined && (
        <span className="text-muted-foreground tabular-nums">
          {value.toFixed(1)} ({formatNumber(count)})
        </span>
      )}
    </span>
  )
}
