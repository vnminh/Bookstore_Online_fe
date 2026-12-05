import { createFileRoute, Link } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { buttonClass } from '@/shared/components/ui/button-styles'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import { BookForm } from '../../-components/BookForm'
import { useSaveStaffBook, useStaffBook } from '../../-hooks/useStaffBooks'

export const Route = createFileRoute('/_backoffice/staff/books/$bookId/edit/')({
  component: EditBookPage,
})

function EditBookPage() {
  const { bookId } = Route.useParams()
  const query = useStaffBook(bookId)
  const save = useSaveStaffBook(bookId)
  const navigate = Route.useNavigate()
  return (
    <div className="grid gap-6">
      <PageHeader title="Sửa sách" actions={<Link to="/staff/books" search={{}} className={buttonClass('outline')}>Về danh sách</Link>} />
      {query.isPending ? <PageSpinner /> : query.isError ? (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      ) : <BookForm key={query.data.id} book={query.data} pending={save.isPending} error={save.error}
        onSave={(input) => save.mutate(input, { onSuccess: () => void navigate({ to: '/staff/books', search: {} }) })} />}
    </div>
  )
}
