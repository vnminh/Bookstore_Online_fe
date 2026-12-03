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

  useEffect(() => tokenStorage.subscribe(() => setHasSession(hasStoredSession())), [])

  const me = useQuery({
    queryKey: authKeys.me,
    queryFn: getMe,
    enabled: hasSession,
    staleTime: 5 * 60_000,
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
