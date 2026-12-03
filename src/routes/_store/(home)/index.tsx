import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'

export const Route = createFileRoute('/_store/(home)/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Trang chủ" />
      <TodoNotice
        owner="module catalog (Dev 2)"
        tasks={[
          'Banner, sách bán chạy, sách mới',
          'Lưới sách dùng BookCover, Price, RatingStars',
        ]}
      />
    </div>
  )
}
