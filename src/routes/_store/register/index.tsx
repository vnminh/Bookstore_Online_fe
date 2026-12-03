import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'

export const Route = createFileRoute('/_store/register/')({
  component: RegisterPage,
})

function RegisterPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Đăng ký" />
      <TodoNotice
        owner="module identity (Dev 1)"
        tasks={[
          'Form email, mật khẩu, họ tên, SĐT',
          'Hiện lỗi theo từng trường từ ProblemDetail.errors',
        ]}
      />
    </div>
  )
}
