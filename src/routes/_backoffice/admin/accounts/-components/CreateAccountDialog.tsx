import { useState, type FormEvent } from 'react'
import { accountFieldErrors } from '@/shared/auth/account-errors'
import { ROLES, ROLE_LABEL, type Role } from '@/shared/auth/auth.dto'
import { Button } from '@/shared/components/ui/Button'
import { Dialog } from '@/shared/components/ui/Dialog'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { Input } from '@/shared/components/ui/Input'
import { Select } from '@/shared/components/ui/Select'
import { useCreateAccount } from '../-hooks/useAdminAccounts'

export function CreateAccountDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Tạo tài khoản"
      description="Dùng để tạo tài khoản nhân viên bán hàng, shipper hoặc quản trị viên. Khách hàng tự đăng ký."
    >
      <CreateAccountForm onDone={onClose} />
    </Dialog>
  )
}

function CreateAccountForm({ onDone }: { onDone: () => void }) {
  const create = useCreateAccount()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<Role>('SALES_STAFF')
  const errors = accountFieldErrors(create.error)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    create.mutate({ fullName: fullName.trim(), email: email.trim(), password, role }, { onSuccess: onDone })
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <Input
        id="create-name"
        label="Họ và tên"
        required
        maxLength={150}
        value={fullName}
        onChange={(event) => setFullName(event.target.value)}
        error={errors.fullName}
      />
      <Input
        id="create-email"
        label="Email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        error={errors.email}
      />
      <Input
        id="create-password"
        label="Mật khẩu tạm"
        type="password"
        autoComplete="new-password"
        required
        minLength={8}
        maxLength={72}
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        hint="Từ 8 ký tự, gồm cả chữ và số."
        error={errors.password}
      />
      <Select
        id="create-role"
        label="Vai trò"
        value={role}
        onChange={(event) => setRole(event.target.value as Role)}
        error={errors.role}
      >
        {ROLES.map((value) => (
          <option key={value} value={value}>
            {ROLE_LABEL[value]}
          </option>
        ))}
      </Select>
      {create.isError && Object.keys(errors).length === 0 && <ErrorState error={create.error} />}
      <div className="flex flex-wrap justify-end gap-2">
        <Button variant="outline" onClick={onDone} disabled={create.isPending}>
          Hủy bỏ
        </Button>
        <Button type="submit" loading={create.isPending}>
          Tạo tài khoản
        </Button>
      </div>
    </form>
  )
}
