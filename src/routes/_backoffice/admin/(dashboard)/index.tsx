import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'

export const Route = createFileRoute('/_backoffice/admin/(dashboard)/')({
  component: DashboardPage,
})

function DashboardPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Tổng quan" />
      <TodoNotice
        owner="module dashboard (Dev 4)"
        tasks={[
          'Doanh thu, đơn theo trạng thái',
          'Sách bán chạy, tồn thấp, tiền chưa nộp',
        ]}
      />
    </div>
  )
}
