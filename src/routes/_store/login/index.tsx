import { createFileRoute, redirect } from '@tanstack/react-router'
import { homePathFor, safeRedirect } from '@/shared/auth/home-path'
import { BookIllustration } from '../-components/BookIllustration'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { LoginForm } from './-components/LoginForm'

interface LoginSearch {
  redirect?: string
}

export const Route = createFileRoute('/_store/login/')({
  validateSearch: (search: Record<string, unknown>): LoginSearch => ({
    redirect: typeof search.redirect === 'string' ? search.redirect : undefined,
  }),
  // Đã đăng nhập (kể cả vừa đăng nhập xong): đi tiếp tới trang cần vào, hoặc trang chủ theo role
  beforeLoad: ({ context, search }) => {
    const { user } = context.auth
    if (user) throw redirect({ href: safeRedirect(search.redirect, user.role) ?? homePathFor(user.role) })
  },
  component: LoginPage,
})

function LoginPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Đăng nhập" description="Đăng nhập để đặt hàng và theo dõi đơn của bạn." />
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,28rem)_minmax(0,1fr)]">
        <LoginForm />
        <BookIllustration />
      </div>
    </div>
  )
}
