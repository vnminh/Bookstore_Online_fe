import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'

export const Route = createFileRoute('/_store/books/$slug/')({
  component: BookDetailPage,
})

function BookDetailPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Chi tiết sách" />
      <TodoNotice
        owner="module catalog (Dev 2), review (Dev 2)"
        tasks={[
          'Thông tin sách theo slug, nút Thêm vào giỏ',
          'Danh sách đánh giá đang hiện',
        ]}
      />
    </div>
  )
}
