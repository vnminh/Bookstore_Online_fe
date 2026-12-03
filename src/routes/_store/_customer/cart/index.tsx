import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'

export const Route = createFileRoute('/_store/_customer/cart/')({
  component: CartPage,
})

function CartPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Giỏ hàng" />
      <TodoNotice
        owner="module ordering (Dev 3)"
        tasks={[
          'Xem, sửa số lượng, xóa sách',
          'Tạm tính, nút Đặt hàng',
        ]}
      />
    </div>
  )
}
