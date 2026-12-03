import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'

export const Route = createFileRoute('/_store/_customer/account/orders/$orderId/')({
  component: MyOrderDetailPage,
})

function MyOrderDetailPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Chi tiết đơn hàng" />
      <TodoNotice
        owner="module ordering (Dev 3), review (Dev 2)"
        tasks={[
          'Dòng đơn, lịch sử trạng thái',
          'Hủy khi PENDING',
          'Viết đánh giá từng dòng khi DELIVERED',
        ]}
      />
    </div>
  )
}
