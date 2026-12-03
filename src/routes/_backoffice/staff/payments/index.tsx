import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'

export const Route = createFileRoute('/_backoffice/staff/payments/')({
  component: PaymentsPage,
})

function PaymentsPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Tiền COD" />
      <TodoNotice
        owner="module payment (Dev 4)"
        tasks={[
          'Khoản shipper đang giữ (COLLECTED)',
          'Xác nhận đã nhận tiền (REMITTED)',
        ]}
      />
    </div>
  )
}
