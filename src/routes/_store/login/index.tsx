import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'

interface LoginSearch {
  redirect?: string
}

export const Route = createFileRoute('/_store/login/')({
  validateSearch: (search: Record<string, unknown>): LoginSearch => ({
    redirect: typeof search.redirect === 'string' ? search.redirect : undefined,
  }),
  component: LoginPage,
})

function LoginPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Đăng nhập" />
      <TodoNotice
        owner="module identity (Dev 1)"
        tasks={[
          'Form email, mật khẩu',
          'Thành công: useAuth().signIn(tokens), rồi navigate tới search.redirect',
        ]}
      />
    </div>
  )
}
