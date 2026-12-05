import { createFileRoute, Link } from '@tanstack/react-router'
import { getProblem } from '@/shared/api/types'
import { AddToCartButton } from '@/shared/cart/AddToCartButton'
import { BookCover } from '@/shared/components/book/BookCover'
import { Price } from '@/shared/components/book/Price'
import { RatingStars } from '@/shared/components/book/RatingStars'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { buttonClass } from '@/shared/components/ui/button-styles'
import { Card } from '@/shared/components/ui/Card'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import { formatNumber } from '@/shared/lib/format'
import { useStoreBook } from '../../-hooks/useStoreBooks'
import { BookReviews } from './-components/BookReviews'

export const Route = createFileRoute('/_store/books/$slug/')({
  component: BookDetailPage,
})

function BookDetailPage() {
  const { slug } = Route.useParams()
  const query = useStoreBook(slug)
  const back = <Link to="/books" search={{}} className={buttonClass('outline')}>Xem tất cả sách</Link>
  if (query.isPending) return <PageSpinner />
  if (query.isError) {
    return getProblem(query.error)?.status === 404
      ? <EmptyState title="Không tìm thấy sách" action={back} />
      : <ErrorState error={query.error} onRetry={() => void query.refetch()} />
  }

  const book = query.data
  return (
    <div className="grid gap-6">
      <PageHeader title={book.title} actions={back} />
      <Card className="grid gap-6 md:grid-cols-[minmax(0,14rem)_1fr]">
        <BookCover title={book.title} coverUrl={book.coverUrl} className="mx-auto max-w-56" />
        <div className="grid content-start gap-3">
          {book.authors.length > 0 && <p>{book.authors.map((author) => author.name).join(', ')}</p>}
          <RatingStars value={book.ratingAvg} count={book.ratingCount} />
          <Price amount={book.price} className="text-xl" />
          <p className="text-sm text-muted-foreground">
            {book.availableQuantity > 0 ? `Còn ${formatNumber(book.availableQuantity)} cuốn` : 'Hết hàng'}
          </p>
          <AddToCartButton bookId={book.id} outOfStock={!(book.availableQuantity > 0)} className="w-fit" />
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
            <dt className="text-muted-foreground">ISBN</dt><dd>{book.isbn}</dd>
            {book.publisher && <><dt className="text-muted-foreground">Nhà xuất bản</dt><dd>{book.publisher.name}</dd></>}
            {book.publishYear && <><dt className="text-muted-foreground">Năm xuất bản</dt><dd>{book.publishYear}</dd></>}
            {book.pages && <><dt className="text-muted-foreground">Số trang</dt><dd>{book.pages}</dd></>}
          </dl>
          {book.categories.length > 0 && <div className="flex flex-wrap gap-2" aria-label="Danh mục">
            {book.categories.map((category) => <Link key={category.id} to="/books"
              search={{ categoryId: category.id }} className={buttonClass('outline', 'sm')}>{category.name}</Link>)}
          </div>}
        </div>
      </Card>
      {book.description && <Card className="grid gap-2">
        <h2 className="text-xl">Giới thiệu sách</h2>
        <p className="max-w-prose whitespace-pre-wrap">{book.description}</p>
      </Card>}
      <BookReviews key={book.id} bookId={book.id} />
    </div>
  )
}
