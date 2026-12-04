import { getFieldErrors, getProblem } from '@/shared/api/types'

/**
 * Gom lỗi theo từng ô của form tạo tài khoản: lỗi validation (400, `errors`) và một số lỗi nghiệp vụ (422)
 * mà backend báo bằng `code`. Dùng cho form đăng ký và form Admin tạo tài khoản.
 */
export function accountFieldErrors(error: unknown): Record<string, string> {
  const problem = getProblem(error)
  const errors = { ...getFieldErrors(error) }
  if (problem?.code === 'ACCOUNT_EMAIL_TAKEN') errors.email = 'Email này đã được đăng ký.'
  if (problem?.code === 'ACCOUNT_EMAIL_INVALID') errors.email = 'Email không hợp lệ.'
  if (problem?.code === 'PASSWORD_WEAK') errors.password = problem.detail ?? 'Mật khẩu chưa đủ mạnh.'
  if (problem?.code === 'ACCOUNT_FULL_NAME_INVALID') errors.fullName = problem.detail ?? 'Họ tên không hợp lệ.'
  return errors
}
