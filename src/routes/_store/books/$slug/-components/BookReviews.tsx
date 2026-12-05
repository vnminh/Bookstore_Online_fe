import { useState } from 'react'
import { RatingStars } from '@/shared/components/book/RatingStars'
import { Card } from '@/shared/components/ui/Card'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { Pagination } from '@/shared/components/ui/Pagination'
import { Spinner } from '@/shared/components/ui/Spinner'
import { formatDateTime } from '@/shared/lib/format'
import { useBookReviews } from '@/shared/review/useReviews'

export function BookReviews({ bookId }: { bookId: string }) {
  const [page, setPage] = useState(0)
  const reviews = useBookReviews(bookId, page)

  return (
    <section aria-labelledby="book-reviews-heading">
      <Card className="grid gap-4">
        <h2 id="book-reviews-heading" className="text-xl">Đánh giá sách</h2>
        {reviews.isPending && <Spinner />}
        {reviews.isError && <ErrorState error={reviews.error} onRetry={() => void reviews.refetch()} />}
        {reviews.isSuccess && (
          <>
            {reviews.data.content.length ? (
              <ul className="divide-y divide-border">
                {reviews.data.content.map((review) => (
                  <li key={review.id} className="grid gap-2 py-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <RatingStars value={review.rating} />
                      <time dateTime={review.createdAt} className="text-sm text-muted-foreground">
                        {formatDateTime(review.createdAt)}
                      </time>
                    </div>
                    {review.comment && <p className="whitespace-pre-wrap wrap-break-word">{review.comment}</p>}
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState title={page === 0 ? 'Chưa có đánh giá công khai' : 'Trang này không còn đánh giá'}
                action={page > 0 ? <button type="button" className="underline" onClick={() => setPage(0)}>
                  Về trang đầu
                </button> : undefined} />
            )}
            <Pagination page={page} totalPages={reviews.data.page.totalPages} onChange={setPage} />
          </>
        )}
      </Card>
    </section>
  )
}
