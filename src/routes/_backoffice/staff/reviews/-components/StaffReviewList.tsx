import { useState } from 'react'
import { RatingStars } from '@/shared/components/book/RatingStars'
import { StatusBadge } from '@/shared/components/ui/Badge'
import { Button } from '@/shared/components/ui/Button'
import { Card } from '@/shared/components/ui/Card'
import { ConfirmDialog } from '@/shared/components/ui/Dialog'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { Pagination } from '@/shared/components/ui/Pagination'
import { Select } from '@/shared/components/ui/Select'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import { REVIEW_STATUS, type ReviewStatus } from '@/shared/dto/status'
import { formatDateTime } from '@/shared/lib/format'
import type { StaffReview } from '@/shared/review/review.dto'
import { useModerateReview, useStaffReviews } from '@/shared/review/useReviews'

interface StaffReviewListProps {
  page: number
  status?: ReviewStatus
  onPageChange: (page: number) => void
  onStatusChange: (status?: ReviewStatus) => void
}

export function StaffReviewList({ page, status, onPageChange, onStatusChange }: StaffReviewListProps) {
  const reviews = useStaffReviews(page, status)
  const moderation = useModerateReview()
  const [selected, setSelected] = useState<StaffReview | null>(null)
  const hiding = selected?.status === 'VISIBLE'
  const title = hiding ? 'Ẩn đánh giá' : 'Hiện lại đánh giá'

  return (
    <>
      <Card className="grid gap-3">
        <Select id="review-status-filter" label="Lọc theo trạng thái" className="w-full sm:w-56"
          value={status ?? ''}
          onChange={(event) => onStatusChange((event.target.value || undefined) as ReviewStatus | undefined)}>
          <option value="">Tất cả trạng thái</option>
          <option value="VISIBLE">{REVIEW_STATUS.VISIBLE.label}</option>
          <option value="HIDDEN">{REVIEW_STATUS.HIDDEN.label}</option>
        </Select>
      </Card>
      {reviews.isPending && <PageSpinner />}
      {reviews.isError && <ErrorState error={reviews.error} onRetry={() => void reviews.refetch()} />}
      {reviews.isSuccess && (
        <>
          {reviews.data.content.length ? (
            <ul className="grid gap-3">
              {reviews.data.content.map((review) => (
                <li key={review.id}><StaffReviewCard review={review} onSelect={() => {
                  moderation.reset()
                  setSelected(review)
                }} /></li>
              ))}
            </ul>
          ) : (
            <EmptyState title={status ? 'Không có đánh giá khớp bộ lọc' : 'Chưa có đánh giá'}
              action={page > 0 ? <Button variant="outline" onClick={() => onPageChange(0)}>Về trang đầu</Button> : undefined} />
          )}
          <Pagination page={page} totalPages={reviews.data.page.totalPages} onChange={onPageChange} />
        </>
      )}
      <ConfirmDialog
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={title}
        confirmLabel={title}
        tone={hiding ? 'danger' : 'primary'}
        requireReason
        pending={moderation.isPending}
        error={moderation.error}
        onConfirm={(reason) => {
          if (!selected) return
          moderation.mutate({ id: selected.id, action: hiding ? 'hide' : 'show', reason }, {
            onSuccess: () => {
              setSelected(null)
              if (status && page > 0) onPageChange(0)
            },
          })
        }}
      />
    </>
  )
}

function StaffReviewCard({ review, onSelect }: { review: StaffReview; onSelect: () => void }) {
  return (
    <Card className="grid gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <RatingStars value={review.rating} />
        <StatusBadge meta={REVIEW_STATUS[review.status]} />
        <time dateTime={review.createdAt} className="text-sm text-muted-foreground">
          {formatDateTime(review.createdAt)}
        </time>
      </div>
      {review.comment && <p className="whitespace-pre-wrap wrap-break-word">{review.comment}</p>}
      <dl className="grid gap-x-3 gap-y-1 text-sm sm:grid-cols-[auto_minmax(0,1fr)]">
        <dt className="text-muted-foreground">Mã sách</dt>
        <dd className="wrap-break-word">{review.bookId}</dd>
        <dt className="text-muted-foreground">Mã khách hàng</dt>
        <dd className="wrap-break-word">{review.userId}</dd>
        <dt className="text-muted-foreground">Mã dòng đơn</dt>
        <dd className="wrap-break-word">{review.orderLineId}</dd>
        {review.hiddenAt && (
          <>
            <dt className="text-muted-foreground">Người ẩn</dt>
            <dd className="wrap-break-word">{review.hiddenBy}</dd>
            <dt className="text-muted-foreground">Thời điểm ẩn</dt>
            <dd>{formatDateTime(review.hiddenAt)}</dd>
            <dt className="text-muted-foreground">Lý do ẩn</dt>
            <dd className="whitespace-pre-wrap wrap-break-word">{review.hiddenReason}</dd>
          </>
        )}
      </dl>
      <Button variant="outline" className="justify-self-start" onClick={onSelect}>
        {review.status === 'VISIBLE' ? 'Ẩn đánh giá' : 'Hiện lại đánh giá'}
      </Button>
    </Card>
  )
}
