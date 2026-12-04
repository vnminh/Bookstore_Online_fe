import { Link } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { accountFieldErrors } from '@/shared/auth/account-errors'
import { Button } from '@/shared/components/ui/Button'
import { Card } from '@/shared/components/ui/Card'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { Input } from '@/shared/components/ui/Input'
import { useRegister } from '../-hooks/useRegister'

export function RegisterForm() {
  const registration = useRegister()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const errors = accountFieldErrors(registration.error)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    registration.mutate({ fullName: fullName.trim(), email: email.trim(), password })
  }

  return (
    <Card className="w-full max-w-md">
      <form onSubmit={handleSubmit} className="grid gap-4">
        <Input
          id="register-name"
          label="Họ và tên"
          autoComplete="name"
          required
          maxLength={150}
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          error={errors.fullName}
        />
        <Input
          id="register-email"
          label="Email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={errors.email}
        />
        <Input
          id="register-password"
          label="Mật khẩu"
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
        {registration.isError && Object.keys(errors).length === 0 && <ErrorState error={registration.error} />}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <Button type="submit" loading={registration.isPending}>
            Tạo tài khoản
          </Button>
          <p className="text-sm text-muted-foreground">
            Đã có tài khoản?{' '}
            <Link to="/login" className="font-medium text-primary hover:underline">
              Đăng nhập
            </Link>
          </p>
        </div>
      </form>
    </Card>
  )
}
