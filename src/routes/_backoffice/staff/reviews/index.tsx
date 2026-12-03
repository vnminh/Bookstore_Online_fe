import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'

export const Route = createFileRoute('/_backoffice/staff/reviews/')({
  component: ReviewsPage,
})

function ReviewsPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Kiểm duyệt đánh giá" />
      <TodoNotice
        owner="module review (Dev 2)"
        tasks={[
          'Bảng đánh giá lọc theo REVIEW_STATUS',
          'Ẩn/hiện kèm lý do',
        ]}
      />
    </div>
  )
}
