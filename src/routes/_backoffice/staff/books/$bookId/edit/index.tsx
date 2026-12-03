import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'

export const Route = createFileRoute('/_backoffice/staff/books/$bookId/edit/')({
  component: EditBookPage,
})

function EditBookPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Sửa sách" />
      <TodoNotice
        owner="module catalog (Dev 2)"
        tasks={[
          'Nạp sách theo bookId vào form sách dùng chung',
        ]}
      />
    </div>
  )
}
