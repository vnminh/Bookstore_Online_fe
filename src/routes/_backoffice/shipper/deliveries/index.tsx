import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'

export const Route = createFileRoute('/_backoffice/shipper/deliveries/')({
  component: DeliveriesPage,
})

function DeliveriesPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Đơn được giao" />
      <TodoNotice
        owner="module delivery (Dev 4)"
        tasks={[
          'Chỉ đơn của shipper đang đăng nhập, lọc DELIVERY_STATUS',
        ]}
      />
    </div>
  )
}
