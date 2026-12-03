import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'

interface BookListSearch {
  q?: string
}

export const Route = createFileRoute('/_store/books/')({
  validateSearch: (search: Record<string, unknown>): BookListSearch => ({
    q: typeof search.q === 'string' && search.q ? search.q : undefined,
  }),
  component: BookListPage,
})

function BookListPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Tất cả sách" />
      <TodoNotice
        owner="module catalog (Dev 2)"
        tasks={[
          'Tìm theo từ khóa (search.q), danh mục, khoảng giá, còn hàng',
          'Phân trang (shared Pagination)',
        ]}
      />
    </div>
  )
}
