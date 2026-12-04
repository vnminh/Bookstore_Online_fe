import { isAxiosError } from 'axios'

/** Trang dữ liệu theo định dạng PagedModel của Spring Data (VIA_DTO). */
export interface PageResponse<T> {
  content: T[]
  page: {
    number: number // bắt đầu từ 0
    size: number
    totalElements: number
    totalPages: number
  }
}

export interface PageParams {
  page?: number
  size?: number
  sort?: string // vd "createdAt,desc"
}

/** Lỗi theo chuẩn ProblemDetail (RFC 9457) mà GlobalExceptionHandler trả về. */
export interface ProblemDetail {
  type?: string
  title?: string
  status: number
  detail?: string
  code?: string // mã lỗi nghiệp vụ, vd AUTH_ACCOUNT_LOCKED, ACCOUNT_EMAIL_TAKEN
  errors?: Record<string, string> // lỗi theo từng trường của form
}

export function getProblem(error: unknown): ProblemDetail | null {
  if (isAxiosError<ProblemDetail>(error) && error.response?.data) {
    return error.response.data
  }
  return null
}

/** Lỗi theo từng trường (400 VALIDATION_FAILED) để gắn vào đúng ô nhập; rỗng nếu không có. */
export function getFieldErrors(error: unknown): Record<string, string> {
  return getProblem(error)?.errors ?? {}
}

/** Câu thông báo lỗi để hiện cho người dùng. */
export function getErrorMessage(error: unknown): string {
  const problem = getProblem(error)
  if (problem?.detail) return problem.detail
  if (problem?.title) return problem.title
  if (isAxiosError(error) && !error.response) {
    return 'Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.'
  }
  return 'Có lỗi xảy ra. Vui lòng thử lại.'
}
