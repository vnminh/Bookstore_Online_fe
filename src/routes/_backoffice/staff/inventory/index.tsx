import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'

export const Route = createFileRoute('/_backoffice/staff/inventory/')({
  component: InventoryPage,
})

function InventoryPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Kho" />
      <TodoNotice
        owner="module inventory (Dev 2)"
        tasks={[
          'Tồn kho, giữ chỗ theo sách',
          'Nhập, xuất thủ công, điều chỉnh; sổ nhập xuất',
        ]}
      />
    </div>
  )
}
