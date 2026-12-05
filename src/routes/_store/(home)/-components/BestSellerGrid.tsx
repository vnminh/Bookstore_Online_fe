import { Link } from '@tanstack/react-router'
import { BookCover } from '@/shared/components/book/BookCover'
import { Price } from '@/shared/components/book/Price'
import { Card } from '@/shared/components/ui/Card'
import { formatNumber } from '@/shared/lib/format'
import type { BestSeller } from '../-dto/best-seller.dto'

export function BestSellerGrid({ books }: { books: BestSeller[] }) {
  return (
    <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
      {books.map((book, index) => (
        <li key={book.bookId}>
          <Link
            to="/books/$slug"
            params={{ slug: book.slug }}
            search={{}}
            className="block h-full rounded-xl focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <Card className="relative grid h-full content-start gap-2 p-3 hover:border-primary">
              <span className="absolute left-2 top-2 rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">
                #{index + 1}
              </span>
              <BookCover title={book.title} coverUrl={book.coverUrl} />
              <p className="line-clamp-2 font-semibold">{book.title}</p>
              <Price amount={book.price} />
              <p className="text-sm text-muted-foreground">
                Đã bán {formatNumber(book.soldQuantity)}
                {' · '}
                {book.availableQuantity > 0 ? `Còn ${formatNumber(book.availableQuantity)}` : 'Hết hàng'}
              </p>
            </Card>
          </Link>
        </li>
      ))}
    </ol>
  )
}
