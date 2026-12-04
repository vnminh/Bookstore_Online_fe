import { cn } from '@/shared/lib/cn'

/** Khung chung cho ô nhập, ô chọn, ô văn bản nhiều dòng. */
export function fieldClass(hasError: boolean, extra?: string) {
  return cn(
    'rounded-lg border border-input bg-surface px-3 text-sm placeholder:text-muted-foreground',
    'focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/25',
    hasError && 'border-danger',
    extra,
  )
}
