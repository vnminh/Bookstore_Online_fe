import { ROLE_LABEL } from '@/shared/auth/auth.dto'
import { Button } from '@/shared/components/ui/Button'
import { Badge, StatusBadge } from '@/shared/components/ui/Badge'
import { ACCOUNT_STATUS } from '@/shared/dto/status'
import { cn } from '@/shared/lib/cn'
import { formatDateTime } from '@/shared/lib/format'
import type { AccountSummary } from '../-dto/admin-accounts.dto'

export type AccountAction = 'lock' | 'unlock' | 'role'

interface AccountsTableProps {
  accounts: AccountSummary[]
  currentUserId?: string
  onAction: (action: AccountAction, account: AccountSummary) => void
}

const headerCell = 'px-4 py-3 text-left text-xs font-semibold tracking-wide text-muted-foreground uppercase whitespace-nowrap'

export function AccountsTable({ accounts, currentUserId, onAction }: AccountsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-sm">
        <thead className="border-y border-border bg-surface-muted">
          <tr>
            <th scope="col" className={headerCell}>Email</th>
            <th scope="col" className={headerCell}>Vai trò</th>
            <th scope="col" className={headerCell}>Trạng thái</th>
            <th scope="col" className={headerCell}>Ngày tạo</th>
            <th scope="col" className={`${headerCell} text-right`}>Thao tác</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {accounts.map((account) => {
            const isSelf = account.id === currentUserId
            return (
              <tr key={account.id} className="hover:bg-surface-muted">
                <td className={cn('px-4 py-3 font-medium break-all', account.status !== 'ACTIVE' && 'text-muted-foreground')}>{account.email}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <Badge tone="neutral">{ROLE_LABEL[account.role]}</Badge>
                </td>
                <td className="px-4 py-3">
                  <StatusBadge meta={ACCOUNT_STATUS[account.status]} />
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-muted-foreground tabular-nums">
                  {formatDateTime(account.createdAt)}
                </td>
                <td className="px-4 py-3">
                  {isSelf ? (
                    <p className="text-right text-xs text-muted-foreground">Tài khoản của bạn</p>
                  ) : (
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => onAction('role', account)}>
                        Đổi vai trò
                      </Button>
                      {account.status === 'ACTIVE' ? (
                        <Button variant="danger" size="sm" onClick={() => onAction('lock', account)}>
                          Khóa
                        </Button>
                      ) : (
                        <Button variant="outline" size="sm" onClick={() => onAction('unlock', account)}>
                          Mở khóa
                        </Button>
                      )}
                    </div>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
