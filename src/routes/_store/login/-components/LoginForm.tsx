import { Link } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { getFieldErrors } from '@/shared/api/types'
import { Button } from '@/shared/components/ui/Button'
import { Card } from '@/shared/components/ui/Card'
import { ErrorState } from '@/shared/components/ui/ErrorState'
import { Input } from '@/shared/components/ui/Input'
import { useLogin } from '../-hooks/useLogin'

export function LoginForm() {
  const login = useLogin()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const fieldErrors = getFieldErrors(login.error)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    login.mutate({ email, password })
  }

  return (
    <Card className="w-full max-w-md">
      <form onSubmit={handleSubmit} className="grid gap-4">
        <Input
          id="login-email"
          label="Email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={fieldErrors.email}
        />
        <Input
          id="login-password"
          label="Mật khẩu"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={fieldErrors.password}
        />
        {login.isError && Object.keys(fieldErrors).length === 0 && <ErrorState error={login.error} />}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <Button type="submit" loading={login.isPending}>
            Đăng nhập
          </Button>
          <p className="text-sm text-muted-foreground">
            Chưa có tài khoản?{' '}
            <Link to="/register" className="font-medium text-primary hover:underline">
              Đăng ký
            </Link>
          </p>
        </div>
      </form>
    </Card>
  )
}
