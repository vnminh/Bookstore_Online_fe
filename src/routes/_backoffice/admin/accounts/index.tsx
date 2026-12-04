import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { ROLES, type Role } from '@/shared/auth/auth.dto'
import { useAuth } from '@/shared/auth/useAuth'
import { PageHeader } from '@/shared/components/layout/PageHeader'
import { Button } from '@/shared/components/ui/Button'
import { Card } from '@/shared/components/ui/Card'
import { ConfirmDialog } from '@/shared/components/ui/Dialog'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { Pagination } from '@/shared/components/ui/Pagination'
import { PageSpinner } from '@/shared/components/ui/Spinner'
import { ACCOUNT_STATUS, type AccountStatus } from '@/shared/dto/status'
import { formatNumber } from '@/shared/lib/format'
import { AccountFilters } from './-components/AccountFilters'
import { AccountsTable, type AccountAction } from './-components/AccountsTable'
import { ChangeRoleDialog } from './-components/ChangeRoleDialog'
import { CreateAccountDialog } from './-components/CreateAccountDialog'
import type { AccountSummary } from './-dto/admin-accounts.dto'
import { useAdminAccounts, useLockAccount, useUnlockAccount } from './-hooks/useAdminAccounts'

interface AccountsSearch {
  q?: string
  role?: Role
  status?: AccountStatus
  page?: number // bắt đầu từ 0; bỏ trống = trang đầu
}

const PAGE_SIZE = 20

export const Route = createFileRoute('/_backoffice/admin/accounts/')({
  validateSearch: (search: Record<string, unknown>): AccountsSearch => {
    const page = Number(search.page)
    return {
      q: typeof search.q === 'string' && search.q ? search.q : undefined,
      role: ROLES.find((role) => role === search.role),
      status: (Object.keys(ACCOUNT_STATUS) as AccountStatus[]).find((status) => status === search.status),
      page: Number.isInteger(page) && page > 0 ? page : undefined,
    }
  },
  component: AccountsPage,
})

type PendingAction = { action: AccountAction; account: AccountSummary } | undefined

function AccountsPage() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const { user } = useAuth()
  const accounts = useAdminAccounts({ ...search, page: search.page ?? 0, size: PAGE_SIZE })
  const [creating, setCreating] = useState(false)
  const [pending, setPending] = useState<PendingAction>()
  const lock = useLockAccount()
  const unlock = useUnlockAccount()

  const hasFilters = Boolean(search.q || search.role || search.status)

  function changeFilters(patch: Partial<AccountsSearch>) {
    void navigate({ search: (previous) => ({ ...previous, ...patch, page: undefined }) })
  }

  function closeAction() {
    setPending(undefined)
    lock.reset()
    unlock.reset()
  }

  return (
    <div className="grid gap-6">
      <PageHeader
        title="Tài khoản"
        description="Tạo tài khoản nhân viên, khóa hoặc mở khóa, đổi vai trò."
        actions={<Button onClick={() => setCreating(true)}>Tạo tài khoản</Button>}
      />

      <Card className="overflow-hidden p-0">
        <AccountFilters
          key={search.q ?? ''}
          q={search.q}
          role={search.role}
          status={search.status}
          onChange={changeFilters}
        />

        {accounts.isPending ? (
          <PageSpinner />
        ) : accounts.isError ? (
          <div className="p-4">
            <ErrorState error={accounts.error} onRetry={() => void accounts.refetch()} />
          </div>
        ) : accounts.data.content.length === 0 ? (
          <div className="p-4">
            <EmptyState
              title="Không có tài khoản phù hợp"
              description={hasFilters ? 'Thử đổi hoặc bỏ bớt bộ lọc.' : 'Chưa có tài khoản nào.'}
              action={
                hasFilters ? (
                  <Button variant="outline" onClick={() => void navigate({ search: {} })}>
                    Xóa bộ lọc
                  </Button>
                ) : undefined
              }
            />
          </div>
        ) : (
          <div aria-busy={accounts.isFetching}>
            <AccountsTable
              accounts={accounts.data.content}
              currentUserId={user?.id}
              onAction={(action, account) => setPending({ action, account })}
            />
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3">
              <p className="text-sm text-muted-foreground tabular-nums">
                {formatNumber(accounts.data.page.totalElements)} tài khoản
              </p>
              <Pagination
                page={accounts.data.page.number}
                totalPages={accounts.data.page.totalPages}
                onChange={(page) =>
                  void navigate({ search: (previous) => ({ ...previous, page: page || undefined }) })
                }
              />
            </div>
          </div>
        )}
      </Card>

      <CreateAccountDialog open={creating} onClose={() => setCreating(false)} />

      <ChangeRoleDialog account={pending?.action === 'role' ? pending.account : undefined} onClose={closeAction} />

      <ConfirmDialog
        open={pending?.action === 'lock'}
        onClose={closeAction}
        title="Khóa tài khoản?"
        description={
          pending
            ? `${pending.account.email} sẽ bị đăng xuất khỏi mọi thiết bị và không đăng nhập được cho đến khi được mở khóa.`
            : undefined
        }
        confirmLabel="Khóa tài khoản"
        tone="danger"
        requireReason
        reasonLabel="Lý do khóa"
        pending={lock.isPending}
        error={lock.error ?? undefined}
        onConfirm={(reason) => {
          if (pending) lock.mutate({ id: pending.account.id, reason }, { onSuccess: closeAction })
        }}
      />

      <ConfirmDialog
        open={pending?.action === 'unlock'}
        onClose={closeAction}
        title="Mở khóa tài khoản?"
        description={pending ? `${pending.account.email} sẽ đăng nhập được trở lại.` : undefined}
        confirmLabel="Mở khóa"
        pending={unlock.isPending}
        error={unlock.error ?? undefined}
        onConfirm={() => {
          if (pending) unlock.mutate(pending.account.id, { onSuccess: closeAction })
        }}
      />
    </div>
  )
}
