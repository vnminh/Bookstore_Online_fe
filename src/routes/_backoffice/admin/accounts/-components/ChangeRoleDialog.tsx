import { useState, type FormEvent } from 'react'
import { ROLES, ROLE_LABEL, type Role } from '@/shared/auth/auth.dto'
import { Button } from '@/shared/components/ui/Button'
import { Dialog } from '@/shared/components/ui/Dialog'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { Select } from '@/shared/components/ui/Select'
import type { AccountSummary } from '../-dto/admin-accounts.dto'
import { useChangeRole } from '../-hooks/useAdminAccounts'

interface ChangeRoleDialogProps {
  account?: AccountSummary
  onClose: () => void
}

export function ChangeRoleDialog({ account, onClose }: ChangeRoleDialogProps) {
  return (
    <Dialog
      open={account !== undefined}
      onClose={onClose}
      title="Đổi vai trò"
      description={account ? `Tài khoản ${account.email}` : undefined}
    >
      {account && <ChangeRoleForm account={account} onDone={onClose} />}
    </Dialog>
  )
}

function ChangeRoleForm({ account, onDone }: { account: AccountSummary; onDone: () => void }) {
  const change = useChangeRole()
  const options = ROLES.filter((role) => role !== account.role)
  const [role, setRole] = useState<Role>(options[0])

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    change.mutate({ id: account.id, role }, { onSuccess: onDone })
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <p className="text-sm text-muted-foreground">
        Hiện là <span className="font-medium text-foreground">{ROLE_LABEL[account.role]}</span>. Người dùng sẽ bị đăng xuất khỏi
        mọi thiết bị và cần đăng nhập lại để nhận quyền mới.
      </p>
      <Select id="change-role" label="Vai trò mới" value={role} onChange={(event) => setRole(event.target.value as Role)}>
        {options.map((value) => (
          <option key={value} value={value}>
            {ROLE_LABEL[value]}
          </option>
        ))}
      </Select>
      {change.isError && <ErrorState error={change.error} />}
      <div className="flex flex-wrap justify-end gap-2">
        <Button variant="outline" onClick={onDone} disabled={change.isPending}>
          Hủy bỏ
        </Button>
        <Button type="submit" loading={change.isPending}>
          Đổi vai trò
        </Button>
      </div>
    </form>
  )
}
