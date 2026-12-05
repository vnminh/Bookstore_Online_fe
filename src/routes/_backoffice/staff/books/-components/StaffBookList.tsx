import { Link } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { Price } from '@/shared/components/book/Price'
import { StatusBadge } from '@/shared/components/ui/Badge'
import { Button } from '@/shared/components/ui/Button'
import { buttonClass } from '@/shared/components/ui/button-styles'
import { Card } from '@/shared/components/ui/Card'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { Input } from '@/shared/components/ui/Input'
import { Pagination } from '@/shared/components/ui/Pagination'
import { Select } from '@/shared/components/ui/Select'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import { BOOK_STATUS, type BookStatus } from '@/shared/dto/status'
import type { StaffBookSearch } from '../-dto/staff-books.dto'
import { useBookVisibility, useStaffBooks } from '../-hooks/useStaffBooks'

export function StaffBookList({ search, onChange }: { search: StaffBookSearch; onChange: (value: StaffBookSearch) => void }) {
  const query = useStaffBooks(search)
  const visibility = useBookVisibility()
  const [q, setQ] = useState(search.q ?? '')
  const [status, setStatus] = useState<BookStatus | ''>(search.status ?? '')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onChange({ q: q.trim() || undefined, status: status || undefined })
  }

  return <section className="grid gap-4" aria-label="Danh sách sách">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <Link to="/staff/books/new" className={buttonClass('primary')}>Thêm sách</Link>
    </div>
    <Card>
      <form onSubmit={submit} className="grid gap-3 sm:grid-cols-[1fr_12rem_auto] sm:items-end">
        <Input id="staff-books-q" label="Tìm tên sách, tác giả, ISBN" value={q} onChange={(event) => setQ(event.target.value)} />
        <Select id="staff-books-status" label="Trạng thái" value={status}
          onChange={(event) => setStatus(event.target.value as BookStatus | '')}>
          <option value="">Tất cả</option>
          <option value="ACTIVE">{BOOK_STATUS.ACTIVE.label}</option>
          <option value="HIDDEN">{BOOK_STATUS.HIDDEN.label}</option>
        </Select>
        <Button type="submit">Tìm sách</Button>
      </form>
    </Card>
    {visibility.isError && <ErrorState error={visibility.error} />}
    {query.isPending ? <PageSpinner /> : query.isError ? (
      <ErrorState error={query.error} onRetry={() => void query.refetch()} />
    ) : query.data.content.length === 0 ? (
      <EmptyState title="Không tìm thấy sách" action={search.page && query.data.page.totalPages > 0
        ? <Button variant="outline" onClick={() => onChange({ ...search, page: undefined })}>Về trang đầu</Button> : undefined} />
    ) : <>
      <div className="overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="w-full min-w-[36rem] text-left text-sm">
          <thead className="border-b border-border text-muted-foreground">
            <tr><th scope="col" className="p-3">Sách</th><th scope="col" className="p-3">Giá bán</th>
              <th scope="col" className="p-3">Trạng thái</th><th scope="col" className="p-3">Thao tác</th></tr>
          </thead>
          <tbody className="divide-y divide-border">
            {query.data.content.map((book) => <tr key={book.id}>
              <td className="p-3"><p className="font-semibold">{book.title}</p><p className="text-muted-foreground">{book.isbn}</p></td>
              <td className="p-3"><Price amount={book.price} /></td>
              <td className="p-3"><StatusBadge meta={BOOK_STATUS[book.status]} /></td>
              <td className="p-3"><div className="flex flex-wrap gap-2">
                <Link to="/staff/books/$bookId/edit" params={{ bookId: book.id }} className={buttonClass('outline', 'sm')}>Sửa</Link>
                <Button variant="ghost" size="sm" disabled={visibility.isPending}
                  loading={visibility.isPending && visibility.variables?.id === book.id}
                  onClick={() => visibility.mutate({ id: book.id, visible: book.status === 'HIDDEN' })}>
                  {book.status === 'ACTIVE' ? 'Ẩn sách' : 'Hiện lại'}
                </Button>
              </div></td>
            </tr>)}
          </tbody>
        </table>
      </div>
      <Pagination page={query.data.page.number} totalPages={query.data.page.totalPages}
        onChange={(page) => onChange({ ...search, page: page || undefined })} />
    </>}
  </section>
}
