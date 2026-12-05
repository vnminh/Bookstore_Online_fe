import { useId, useState, type FormEvent } from 'react'
import { getFieldErrors } from '@/shared/api/types'
import { useAuth } from '@/shared/auth/useAuth'
import { StatusBadge } from '@/shared/components/ui/Badge'
import { Button } from '@/shared/components/ui/Button'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { Select } from '@/shared/components/ui/Select'
import { Spinner } from '@/shared/components/ui/Spinner'
import { Textarea } from '@/shared/components/ui/Textarea'
import { REVIEW_STATUS } from '@/shared/dto/status'
import type { CustomerReview } from './review.dto'
import { useCustomerReview, useSaveCustomerReview } from './useReviews'

/** Gắn vào từng dòng của đơn DELIVERED trên trang đơn hàng của khách. */
export function OrderLineReviewForm({ orderLineId }: { orderLineId: string }) {
  const { user } = useAuth()
  if (user?.role !== 'CUSTOMER') return null
  return <OrderLineReview key={`${user.id}:${orderLineId}`} accountId={user.id} orderLineId={orderLineId} />
}

function OrderLineReview({ accountId, orderLineId }: { accountId: string; orderLineId: string }) {
  const query = useCustomerReview(accountId, orderLineId)
  const save = useSaveCustomerReview(orderLineId)
  if (query.isPending) return <Spinner />
  if (query.isError) return <ErrorState error={query.error} onRetry={() => void query.refetch()} />

  const review = query.data
  return (
    <div className="grid gap-2">
      <ReviewFields
        key={review?.id ?? 'new'}
        review={review}
        pending={save.isPending}
        error={save.error}
        onSave={(rating, comment) => save.mutate({
          content: { rating, comment: comment.trim() || null },
          editing: review !== null,
        })}
      />
      {save.isSuccess && <p role="status" className="text-sm text-success">Đã lưu đánh giá.</p>}
    </div>
  )
}

function ReviewFields({ review, pending, error, onSave }: {
  review: CustomerReview | null
  pending: boolean
  error: unknown
  onSave: (rating: number, comment: string) => void
}) {
  const id = useId()
  const [rating, setRating] = useState(review?.rating.toString() ?? '')
  const [comment, setComment] = useState(review?.comment ?? '')
  const fields = getFieldErrors(error)
  const title = review ? 'Sửa đánh giá' : 'Viết đánh giá'

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (rating && !pending) onSave(Number(rating), comment)
  }

  return (
    <form aria-labelledby={`${id}-title`} className="grid gap-3" onSubmit={submit}>
      <div className="flex flex-wrap items-center gap-2">
        <h3 id={`${id}-title`} className="font-semibold">{title}</h3>
        {review?.status === 'HIDDEN' && <StatusBadge meta={REVIEW_STATUS.HIDDEN} />}
      </div>
      <Select id={`${id}-rating`} label="Điểm đánh giá" required disabled={pending}
        value={rating} onChange={(event) => setRating(event.target.value)} error={fields.rating}>
        <option value="">Chọn số sao</option>
        {[1, 2, 3, 4, 5].map((value) => <option key={value} value={value}>{value} sao</option>)}
      </Select>
      <Textarea id={`${id}-comment`} label="Nhận xét (không bắt buộc)" disabled={pending}
        value={comment} onChange={(event) => setComment(event.target.value)} error={fields.comment} />
      {error != null && Object.keys(fields).length === 0 && <ErrorState error={error} />}
      <Button type="submit" loading={pending} className="justify-self-start">
        {review ? 'Lưu thay đổi' : 'Gửi đánh giá'}
      </Button>
    </form>
  )
}
