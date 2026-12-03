import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'

export const Route = createFileRoute('/_store/_customer/account/orders/')({
  component: MyOrdersPage,
})

function MyOrdersPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Đơn hàng của tôi" />
      <TodoNotice
        owner="module ordering (Dev 3)"
        tasks={[
          'Danh sách đơn kèm StatusBadge (ORDER_STATUS)',
        ]}
      />
    </div>
  )
}
