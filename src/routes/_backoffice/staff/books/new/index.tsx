import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'

export const Route = createFileRoute('/_backoffice/staff/books/new/')({
  component: NewBookPage,
})

function NewBookPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Thêm sách" />
      <TodoNotice
        owner="module catalog (Dev 2)"
        tasks={[
          'Form sách: ISBN, tên, giá, tác giả, NXB, danh mục, ảnh bìa',
        ]}
      />
    </div>
  )
}
