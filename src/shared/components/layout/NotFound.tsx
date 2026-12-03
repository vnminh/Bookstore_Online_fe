import { Link } from '@tanstack/react-router'
import { buttonClass } from '@/shared/components/ui/button-styles'
import { EmptyState } from '@/shared/components/ui/EmptyState'

export function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <EmptyState
        title="Không tìm thấy trang"
        description="Đường dẫn không tồn tại hoặc đã bị xóa."
        action={
          <Link to="/" className={buttonClass('primary')}>
            Về trang chủ
          </Link>
        }
      />
    </div>
  )
}
