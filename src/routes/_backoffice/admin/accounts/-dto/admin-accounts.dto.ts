import type { Role } from '@/shared/auth/auth.dto'
import type { AccountStatus } from '@/shared/dto/status'

/** Khớp AccountView của backend. Họ tên nằm ở module profile nên danh sách này chỉ có email. */
export interface AccountSummary {
  id: string
  email: string
  role: Role
  status: AccountStatus
  createdAt: string
  updatedAt: string
}

export interface AccountListParams {
  q?: string
  role?: Role
  status?: AccountStatus
  page?: number
  size?: number
}

export interface CreateAccountRequest {
  email: string
  password: string
  fullName: string
  role: Role
}
