import { createContext } from 'react'
import type { CurrentUser, Role, TokenPair } from './auth.dto'

export interface AuthContextValue {
  user: CurrentUser | null
  status: 'loading' | 'authenticated' | 'guest'
  /** Gọi sau khi đăng nhập thành công. */
  signIn: (tokens: TokenPair) => Promise<void>
  signOut: () => Promise<void>
  hasRole: (...roles: Role[]) => boolean
}

export const AuthContext = createContext<AuthContextValue | null>(null)
