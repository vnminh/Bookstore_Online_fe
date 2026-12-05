import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import type { ReviewStatus } from '@/shared/dto/status'
import { StaffReviewList } from './-components/StaffReviewList'

interface ReviewSearch {
  status?: ReviewStatus
  page?: number
}

export const Route = createFileRoute('/_backoffice/staff/reviews/')({
  validateSearch: (search: Record<string, unknown>): ReviewSearch => {
    const page = Number(search.page)
    return {
      status: search.status === 'VISIBLE' || search.status === 'HIDDEN' ? search.status : undefined,
      page: Number.isSafeInteger(page) && page > 0 && page <= 2_147_483_647 ? page : undefined,
    }
  },
  component: ReviewsPage,
})

function ReviewsPage() {
  const { page = 0, status } = Route.useSearch()
  const navigate = Route.useNavigate()
  return (
    <div className="grid gap-6">
      <PageHeader title="Kiểm duyệt đánh giá" />
      <StaffReviewList
        page={page}
        status={status}
        onPageChange={(next) => void navigate({ search: { status, page: next || undefined } })}
        onStatusChange={(next) => void navigate({ search: { status: next } })}
      />
    </div>
  )
}
