import { useMutation } from '@tanstack/react-query'
import { login, register, type RegisterRequest } from '@/shared/auth/auth.api'
import { useAuth } from '@/shared/auth/useAuth'

/** Đăng ký tài khoản khách hàng rồi đăng nhập luôn. Việc chuyển trang do `beforeLoad` của route /register. */
export function useRegister() {
  const { signIn } = useAuth()
  return useMutation({
    mutationFn: async (request: RegisterRequest) => {
      await register(request)
      const session = await login(request.email, request.password)
      await signIn({ accessToken: session.accessToken, refreshToken: session.refreshToken })
    },
  })
}
