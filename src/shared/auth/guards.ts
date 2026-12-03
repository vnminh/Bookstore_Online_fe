import { redirect, type ParsedLocation } from '@tanstack/react-router'
import type { AuthContextValue } from './auth-context'
import type { Role } from './auth.dto'

/**
 * Gọi trong beforeLoad của route layout để chặn theo role.
 * Chưa đăng nhập -> /login?redirect=...; sai role -> /403.
 * roles bỏ trống = chỉ cần đăng nhập.
 */
export function requireRole(auth: AuthContextValue, location: ParsedLocation, roles?: Role[]) {
  if (!auth.user) {
    throw redirect({ to: '/login', search: { redirect: location.href } })
  }
  if (roles && !roles.includes(auth.user.role)) {
    throw redirect({ to: '/403' })
  }
}
