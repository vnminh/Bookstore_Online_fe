import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'

export const Route = createFileRoute('/_store/_customer/checkout/')({
  component: CheckoutPage,
})

function CheckoutPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Thanh toán" />
      <TodoNotice
        owner="module ordering (Dev 3), profile (Dev 1)"
        tasks={[
          'Chọn địa chỉ từ sổ địa chỉ, ghi chú',
          'Thanh toán COD, đặt đơn',
        ]}
      />
    </div>
  )
}
