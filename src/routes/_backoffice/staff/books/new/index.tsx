import { createFileRoute, Link } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { buttonClass } from '@/shared/components/ui/button-styles'
import { BookForm } from '../-components/BookForm'
import { useSaveStaffBook } from '../-hooks/useStaffBooks'

export const Route = createFileRoute('/_backoffice/staff/books/new/')({
  component: NewBookPage,
})

function NewBookPage() {
  const save = useSaveStaffBook()
  const navigate = Route.useNavigate()
  return (
    <div className="grid gap-6">
      <PageHeader title="Thêm sách" actions={<Link to="/staff/books" search={{}} className={buttonClass('outline')}>Về danh sách</Link>} />
      <BookForm pending={save.isPending} error={save.error}
        onSave={(input) => save.mutate(input, { onSuccess: () => void navigate({ to: '/staff/books', search: {} }) })} />
    </div>
  )
}
