import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'

export const Route = createFileRoute('/_backoffice/shipper/deliveries/$deliveryId/')({
  component: DeliveryDetailPage,
})

function DeliveryDetailPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Chi tiết giao hàng" />
      <TodoNotice
        owner="module delivery (Dev 4)"
        tasks={[
          'Địa chỉ, SĐT, tiền COD cần thu',
          'Nhận hàng, giao xong, khách trả (bắt buộc lý do)',
        ]}
      />
    </div>
  )
}
