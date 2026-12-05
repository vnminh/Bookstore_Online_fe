import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { Button } from '@/shared/components/ui/Button'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { Pagination } from '@/shared/components/ui/Pagination'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import type { StoreBookSearch } from '../-api/store-books.api'
import { BookGrid } from '../-components/BookGrid'
import { useStoreBooks } from '../-hooks/useStoreBooks'
import { BookFilters } from './-components/BookFilters'

function nonnegativeInteger(value: unknown): number | undefined {
  if (typeof value !== 'number' && (typeof value !== 'string' || !/^\d+$/.test(value))) return undefined
  const number = Number(value)
  return Number.isSafeInteger(number) && number >= 0 ? number : undefined
}

export const Route = createFileRoute('/_store/books/')({
  validateSearch: (search: Record<string, unknown>): StoreBookSearch => ({
    q: typeof search.q === 'string' ? search.q.trim() || undefined : undefined,
    categoryId: typeof search.categoryId === 'string' &&
      /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(search.categoryId) ? search.categoryId : undefined,
    minPrice: nonnegativeInteger(search.minPrice),
    maxPrice: nonnegativeInteger(search.maxPrice),
    inStock: search.inStock === true ? true : undefined,
    page: Math.min(nonnegativeInteger(search.page) ?? 0, 2_147_483_647) || undefined,
  }),
  component: BookListPage,
})

function BookListPage() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const books = useStoreBooks(search)
  const { page: _page, ...filters } = search

  function changePage(page: number) {
    void navigate({ search: { ...search, page: page || undefined } })
  }

  let body
  if (books.isPending) body = <PageSpinner />
  else if (books.isError) body = <ErrorState error={books.error} onRetry={() => void books.refetch()} />
  else if (books.data.content.length === 0) {
    body = <EmptyState title="Không tìm thấy sách" action={search.page && books.data.page.totalPages > 0
      ? <Button variant="outline" onClick={() => changePage(0)}>Về trang đầu</Button> : undefined} />
  } else {
    body = <>
      <BookGrid books={books.data.content} />
      <Pagination page={books.data.page.number} totalPages={books.data.page.totalPages} onChange={changePage} />
    </>
  }

  return (
    <div className="grid gap-6">
      <PageHeader title="Tất cả sách" />
      <BookFilters key={JSON.stringify(filters)} search={search}
        onChange={(next) => void navigate({ search: next })} />
      {body}
    </div>
  )
}
