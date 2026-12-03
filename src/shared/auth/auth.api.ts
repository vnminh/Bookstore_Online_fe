import { http } from '@/shared/api/http'
import type { CurrentUser } from './auth.dto'

export const authKeys = {
  me: ['auth', 'me'] as const,
}

export async function getMe(): Promise<CurrentUser> {
  const { data } = await http.get<CurrentUser>('/auth/me')
  return data
}

export async function logout(refreshToken: string): Promise<void> {
  await http.post('/auth/logout', { refreshToken })
}
