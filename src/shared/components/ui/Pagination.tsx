import { Button } from './Button'

interface PaginationProps {
  page: number // bắt đầu từ 0
  totalPages: number
  onChange: (page: number) => void
}

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  if (totalPages <= 1) return null
  return (
    <nav aria-label="Phân trang" className="flex items-center justify-center gap-3">
      <Button variant="outline" size="sm" disabled={page === 0} onClick={() => onChange(page - 1)}>
        Trước
      </Button>
      <span className="text-sm text-muted-foreground tabular-nums">
        Trang {page + 1} / {totalPages}
      </span>
      <Button variant="outline" size="sm" disabled={page >= totalPages - 1} onClick={() => onChange(page + 1)}>
        Sau
      </Button>
    </nav>
  )
}
