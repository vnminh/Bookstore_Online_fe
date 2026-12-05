import { Link } from '@tanstack/react-router'
import { BookCover } from '@/shared/components/book/BookCover'
import { Price } from '@/shared/components/book/Price'
import { RatingStars } from '@/shared/components/book/RatingStars'
import { Card } from '@/shared/components/ui/Card'
import type { StoreBook } from '@/shared/dto/catalog'
import { formatNumber } from '@/shared/lib/format'

export function BookGrid({ books }: { books: StoreBook[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
      {books.map((book) => (
        <li key={book.id}>
          <Link
            to="/books/$slug"
            params={{ slug: book.slug }}
            search={{}}
            className="block h-full rounded-xl focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <Card className="grid h-full content-start gap-2 p-3 hover:border-primary">
              <BookCover title={book.title} coverUrl={book.coverUrl} />
              <p className="line-clamp-2 font-semibold">{book.title}</p>
              {book.authors.length > 0 && (
                <p className="line-clamp-1 text-sm text-muted-foreground">{book.authors.map((author) => author.name).join(', ')}</p>
              )}
              <RatingStars value={book.ratingAvg} count={book.ratingCount} />
              <Price amount={book.price} />
              <p className="text-sm text-muted-foreground">
                {book.availableQuantity > 0 ? `Còn ${formatNumber(book.availableQuantity)} cuốn` : 'Hết hàng'}
              </p>
            </Card>
          </Link>
        </li>
      ))}
    </ul>
  )
}
