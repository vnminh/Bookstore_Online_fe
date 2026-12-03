export const ROLES = ['ADMIN', 'SALES_STAFF', 'CUSTOMER', 'SHIPPER'] as const
export type Role = (typeof ROLES)[number]

export const ROLE_LABEL: Record<Role, string> = {
  ADMIN: 'Quản trị viên',
  SALES_STAFF: 'Nhân viên bán hàng',
  CUSTOMER: 'Khách hàng',
  SHIPPER: 'Shipper',
}

export interface TokenPair {
  accessToken: string
  refreshToken: string
}

/** GET /auth/me */
export interface CurrentUser {
  id: string
  email: string
  fullName: string
  role: Role
}
