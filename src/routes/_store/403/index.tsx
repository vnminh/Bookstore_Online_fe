import { createFileRoute, Link } from '@tanstack/react-router'
import { buttonClass } from '@/shared/components/ui/button-styles'
import { EmptyState } from '@/shared/components/ui/EmptyState'

export const Route = createFileRoute('/_store/403/')({
  component: ForbiddenPage,
})

function ForbiddenPage() {
  return (
    <EmptyState
      title="Bạn không có quyền xem trang này"
      description="Đăng nhập bằng tài khoản có quyền phù hợp, hoặc quay về trang chủ."
      action={
        <Link to="/" className={buttonClass('primary')}>
          Về trang chủ
        </Link>
      }
    />
  )
}
