import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'

export const Route = createFileRoute('/_backoffice/staff/orders/')({
  component: StaffOrdersPage,
})

function StaffOrdersPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Hàng đợi đơn" />
      <TodoNotice
        owner="module ordering (Dev 3)"
        tasks={[
          'Bảng đơn lọc theo trạng thái',
          'Mở chi tiết để xử lý',
        ]}
      />
    </div>
  )
}
