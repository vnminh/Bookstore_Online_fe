import { createFileRoute, redirect } from '@tanstack/react-router'
import { homePathFor } from '@/shared/auth/home-path'
import { BookIllustration } from '../-components/BookIllustration'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { RegisterForm } from './-components/RegisterForm'

export const Route = createFileRoute('/_store/register/')({
  // Đã đăng nhập (kể cả vừa đăng ký xong): về trang chủ theo role
  beforeLoad: ({ context }) => {
    const { user } = context.auth
    if (user) throw redirect({ href: homePathFor(user.role) })
  },
  component: RegisterPage,
})

function RegisterPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Đăng ký" description="Tạo tài khoản khách hàng để đặt sách và trả tiền khi nhận hàng." />
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,28rem)_minmax(0,1fr)]">
        <RegisterForm />
        <BookIllustration />
      </div>
    </div>
  )
}
