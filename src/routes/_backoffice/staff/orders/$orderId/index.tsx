import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'

export const Route = createFileRoute('/_backoffice/staff/orders/$orderId/')({
  component: StaffOrderDetailPage,
})

function StaffOrderDetailPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Xử lý đơn" />
      <TodoNotice
        owner="module ordering (Dev 3)"
        tasks={[
          'Xác nhận (chọn shipper), từ chối (lý do), hủy',
          'Đánh dấu FAILED (lý do), xem hóa đơn',
        ]}
      />
    </div>
  )
}
