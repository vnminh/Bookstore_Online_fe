import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { authKeys, getMe, logout } from './auth.api'
import { AuthContext, type AuthContextValue } from './auth-context'
import type { Role, TokenPair } from './auth.dto'
import { tokenStorage } from './token-storage'

const hasStoredSession = () => tokenStorage.getRefreshToken() !== null

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient()
  const [hasSession, setHasSession] = useState(hasStoredSession)

  useEffect(
    () =>
      tokenStorage.subscribe(() => {
        const stored = hasStoredSession()
        // Phiên bị xóa (đăng xuất, hoặc bị khóa/đổi vai trò nên refresh thất bại): bỏ luôn thông tin người dùng cũ
        // để lần đăng nhập sau không thoáng thấy vai trò cũ.
        if (!stored) queryClient.removeQueries({ queryKey: authKeys.me })
        setHasSession(stored)
      }),
    [queryClient],
  )

  const me = useQuery({
    queryKey: authKeys.me,
    queryFn: getMe,
    enabled: hasSession,
    staleTime: 5 * 60_000,
    // Hỏi lại server định kỳ và khi quay lại tab: tài khoản bị khóa hoặc đổi vai trò thì 401, refresh token đã
    // bị thu hồi nên http.ts xóa phiên và router đưa về /login ngay, không phải đợi người dùng bấm gì đó.
    refetchInterval: 30_000,
    refetchOnWindowFocus: 'always',
    retry: false,
  })

  const user = hasSession ? (me.data ?? null) : null
  const status: AuthContextValue['status'] = !hasSession
    ? 'guest'
    : me.isPending
      ? 'loading'
      : user
        ? 'authenticated'
        : 'guest'

  const signIn = useCallback(
    async (tokens: TokenPair) => {
      tokenStorage.save(tokens)
      await queryClient.invalidateQueries({ queryKey: authKeys.me })
    },
    [queryClient],
  )

  const signOut = useCallback(async () => {
    const refreshToken = tokenStorage.getRefreshToken()
    if (refreshToken) await logout(refreshToken).catch(() => undefined)
    tokenStorage.clear()
    queryClient.clear()
  }, [queryClient])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      status,
      signIn,
      signOut,
      hasRole: (...roles: Role[]) => user !== null && roles.includes(user.role),
    }),
    [user, status, signIn, signOut],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
