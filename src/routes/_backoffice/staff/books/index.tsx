import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'

export const Route = createFileRoute('/_backoffice/staff/books/')({
  component: StaffBooksPage,
})

function StaffBooksPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Quản lý sách" />
      <TodoNotice
        owner="module catalog (Dev 2)"
        tasks={[
          'Bảng sách, tìm kiếm, ẩn/hiện (BOOK_STATUS)',
          'Form sách dùng chung cho thêm/sửa đặt ở staff/books/-components',
        ]}
      />
    </div>
  )
}
