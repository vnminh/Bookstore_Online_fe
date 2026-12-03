import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'

export const Route = createFileRoute('/_store/_authenticated/account/profile/')({
  component: ProfilePage,
})

function ProfilePage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Hồ sơ" />
      <TodoNotice
        owner="module profile (Dev 1)"
        tasks={[
          'Sửa họ tên, SĐT, ngày sinh',
          'Sổ địa chỉ: thêm, sửa, xóa, đặt mặc định',
        ]}
      />
    </div>
  )
}
