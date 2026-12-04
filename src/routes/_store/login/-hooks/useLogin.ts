import { useMutation } from '@tanstack/react-query'
import { login } from '@/shared/auth/auth.api'
import { useAuth } from '@/shared/auth/useAuth'

interface LoginInput {
  email: string
  password: string
}

/**
 * Đăng nhập rồi lưu token. Việc chuyển trang do `beforeLoad` của route /login đảm nhiệm:
 * khi có người dùng thì nó chuyển tới `redirect` hoặc trang chủ theo role.
 */
export function useLogin() {
  const { signIn } = useAuth()
  return useMutation({
    mutationFn: async ({ email, password }: LoginInput) => {
      const session = await login(email.trim(), password)
      await signIn({ accessToken: session.accessToken, refreshToken: session.refreshToken })
    },
  })
}
