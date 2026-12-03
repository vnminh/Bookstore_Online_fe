import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { TodoNotice } from '@/shared/components/layout/TodoNotice'

export const Route = createFileRoute('/_backoffice/admin/accounts/')({
  component: AccountsPage,
})

function AccountsPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="Tài khoản" />
      <TodoNotice
        owner="module identity (Dev 1)"
        tasks={[
          'CRUD tài khoản, khóa/mở (ACCOUNT_STATUS), đổi role',
        ]}
      />
    </div>
  )
}
