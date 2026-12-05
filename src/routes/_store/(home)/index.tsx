import { createFileRoute, Link } from '@tanstack/react-router'
import { buttonClass } from '@/shared/components/ui/button-styles'
import { Card } from '@/shared/components/ui/Card'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import { BookGrid } from '../-components/BookGrid'
import { useStoreBooks } from '../-hooks/useStoreBooks'
import { BestSellerGrid } from './-components/BestSellerGrid'
import { useBestSellers } from './-hooks/useBestSellers'

export const Route = createFileRoute('/_store/(home)/')({
  component: HomePage,
})

function HomePage() {
  const latest = useStoreBooks({ size: 8 })
  const bestSellers = useBestSellers(8)

  return (
    <div className="grid gap-8">
      <Card className="grid justify-items-start gap-4 bg-surface-muted sm:p-8">
        <h1 className="text-3xl md:text-4xl">Tìm sách cho lần đọc tiếp theo</h1>
        <Link to="/books" search={{}} className={buttonClass('primary')}>Xem tất cả sách</Link>
      </Card>
      <section className="grid gap-4" aria-labelledby="new-books">
        <h2 id="new-books" className="text-xl">Sách mới</h2>
        {latest.isPending ? <PageSpinner /> : latest.isError
          ? <ErrorState error={latest.error} onRetry={() => void latest.refetch()} />
          : latest.data.content.length === 0 ? <EmptyState title="Chưa có sách mới" />
          : <BookGrid books={latest.data.content} />}
      </section>
      <section className="grid gap-4" aria-labelledby="best-sellers">
        <h2 id="best-sellers" className="text-xl">Sách bán chạy</h2>
        {bestSellers.isPending ? <PageSpinner /> : bestSellers.isError
          ? <ErrorState error={bestSellers.error} onRetry={() => void bestSellers.refetch()} />
          : bestSellers.data.length === 0 ? <EmptyState title="Chưa có sách bán chạy" />
          : <BestSellerGrid books={bestSellers.data} />}
      </section>
    </div>
  )
}
