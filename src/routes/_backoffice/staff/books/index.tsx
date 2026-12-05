import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { Button } from '@/shared/components/ui/Button'
import type { ReferenceKind } from '@/shared/catalog/catalog-lookups'
import { ReferenceManager } from './-components/ReferenceManager'
import { StaffBookList } from './-components/StaffBookList'
import type { StaffBookSearch } from './-dto/staff-books.dto'

type Section = ReferenceKind | 'books'
const sections: Record<Section, string> = { books: 'Sách', authors: 'Tác giả', publishers: 'Nhà xuất bản', categories: 'Danh mục' }

export const Route = createFileRoute('/_backoffice/staff/books/')({
  validateSearch: (search: Record<string, unknown>): StaffBookSearch & { section?: Section } => {
    const page = Number(search.page)
    return {
      section: typeof search.section === 'string' && Object.hasOwn(sections, search.section) ? search.section as Section : undefined,
      q: typeof search.q === 'string' ? search.q.trim() || undefined : undefined,
      status: search.status === 'ACTIVE' || search.status === 'HIDDEN' ? search.status : undefined,
      page: Number.isInteger(page) && page > 0 && page <= 2_147_483_647 ? page : undefined,
    }
  },
  component: StaffBooksPage,
})

function StaffBooksPage() {
  const { section = 'books', ...search } = Route.useSearch()
  const navigate = Route.useNavigate()
  return (
    <div className="grid gap-6">
      <PageHeader title="Quản lý sách" />
      <div className="flex flex-wrap gap-2" role="group" aria-label="Mục quản lý">
        {(Object.keys(sections) as Section[]).map((id) => <Button key={id}
          variant={id === section ? 'primary' : 'outline'} aria-pressed={id === section}
          onClick={() => void navigate({ search: { section: id === 'books' ? undefined : id } })}>
          {sections[id]}
        </Button>)}
      </div>
      {section === 'books' ? <StaffBookList key={JSON.stringify([search.q, search.status])}
        search={search} onChange={(next) => void navigate({ search: next })} />
        : <ReferenceManager key={section} kind={section} />}
    </div>
  )
}
