import { useState, type FormEvent } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { Input } from '@/shared/components/ui/Input'
import { Pagination } from '@/shared/components/ui/Pagination'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import type { CatalogBook } from '@/shared/dto/catalog'
import { useInventoryBooks } from '../-hooks/useInventory'

export function InventoryBooks({ selected, onSelect }: {
  selected?: string
  onSelect: (book: CatalogBook) => void
}) {
  const [search, setSearch] = useState('')
  const [keyword, setKeyword] = useState('')
  const [page, setPage] = useState(0)
  const books = useInventoryBooks(keyword, page)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setKeyword(search.trim())
    setPage(0)
  }

  return <section className="grid content-start gap-4" aria-label="Chọn sách">
    <form onSubmit={submit} className="grid items-end gap-2 sm:grid-cols-[1fr_auto]">
      <Input id="inventory-search" label="Tìm sách" placeholder="Tên sách hoặc ISBN"
        value={search} onChange={(event) => setSearch(event.target.value)} />
      <Button type="submit">Tìm</Button>
    </form>
    {books.isPending ? <PageSpinner /> : books.isError ? <ErrorState error={books.error} onRetry={() => void books.refetch()} />
      : books.data.content.length === 0 ? <EmptyState title="Không tìm thấy sách" /> : <>
        <ul className="grid gap-1">
          {books.data.content.map((book) => <li key={book.id}>
            <button type="button" aria-pressed={selected === book.id} onClick={() => onSelect(book)}
              className="grid w-full break-words rounded-lg border border-transparent px-3 py-2 text-left hover:bg-surface-muted aria-pressed:border-primary aria-pressed:bg-surface-muted">
              <span className="font-medium">{book.title}</span>
              <span className="text-sm text-muted-foreground">{book.isbn}</span>
            </button>
          </li>)}
        </ul>
        <Pagination page={books.data.page.number} totalPages={books.data.page.totalPages} onChange={setPage} />
      </>}
  </section>
}
