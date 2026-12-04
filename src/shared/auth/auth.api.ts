import { http } from '@/shared/api/http'
import type { CurrentUser, Role, TokenPair } from './auth.dto'

export const authKeys = {
  me: ['auth', 'me'] as const,
}

/** GET /auth/me của backend: chỉ có thông tin tài khoản, không có họ tên. */
interface AccountResponse {
  id: string
  email: string
  role: Role
}

/**
 * Người dùng hiện tại. Họ tên nằm ở module profile (identity không biết), nên ghép thêm GET /profile.
 * Vừa đăng ký xong hồ sơ có thể chưa kịp tạo (sự kiện chạy bất đồng bộ): tạm dùng phần đầu email.
 */
export async function getMe(): Promise<CurrentUser> {
  const { data: account } = await http.get<AccountResponse>('/auth/me')
  const fullName = await http
    .get<{ fullName: string }>('/profile')
    .then((response) => response.data.fullName)
    .catch(() => account.email.split('@')[0])
  return { id: account.id, email: account.email, fullName, role: account.role }
}

export interface LoginResponse extends TokenPair {
  account: { id: string; email: string; role: Role }
}

export async function login(email: string, password: string): Promise<LoginResponse> {
  const { data } = await http.post<LoginResponse>('/auth/login', { email, password })
  return data
}

export interface RegisterRequest {
  email: string
  password: string
  fullName: string
}

/** Tạo tài khoản khách hàng. Chưa đăng nhập: gọi login() ngay sau đó nếu muốn vào luôn. */
export async function register(request: RegisterRequest): Promise<void> {
  await http.post('/auth/register', request)
}

export async function logout(refreshToken: string): Promise<void> {
  await http.post('/auth/logout', { refreshToken })
}
