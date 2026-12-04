import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import type { TokenPair } from '@/shared/auth/auth.dto'
import { tokenStorage } from '@/shared/auth/token-storage'
import { env } from '@/shared/config/env'

/** Client HTTP duy nhất của app. Mọi file api/ đều dùng biến này. */
export const http = axios.create({
  baseURL: env.apiUrl,
  headers: { 'Content-Type': 'application/json' },
})

http.interceptors.request.use((config) => {
  const token = tokenStorage.getAccessToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Nhiều request cùng gặp 401 thì chỉ refresh một lần
let refreshing: Promise<string | null> | null = null

async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = tokenStorage.getRefreshToken()
  if (!refreshToken) return null
  try {
    // Dùng axios gốc để không đi lại vào interceptor bên dưới
    const { data } = await axios.post<TokenPair>(`${env.apiUrl}/auth/refresh`, { refreshToken })
    tokenStorage.save(data)
    return data.accessToken
  } catch {
    tokenStorage.clear() // refresh token hết hạn hoặc bị thu hồi: đăng xuất
    return null
  }
}

type RetriableConfig = InternalAxiosRequestConfig & { _retried?: boolean }

// 401 ở các lệnh này là "sai thông tin" / "token hỏng", không phải access token hết hạn: không thử refresh.
// (/auth/me thì khác: tải lại trang mất access token trong bộ nhớ nên phải refresh.)
const NO_REFRESH_URL = /^\/auth\/(login|register|refresh|logout)/

http.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as RetriableConfig | undefined
    if (
      error.response?.status !== 401 ||
      !original ||
      original._retried ||
      NO_REFRESH_URL.test(original.url ?? '')
    ) {
      throw error
    }
    original._retried = true
    refreshing ??= refreshAccessToken().finally(() => {
      refreshing = null
    })
    const token = await refreshing
    if (!token) throw error
    original.headers.Authorization = `Bearer ${token}`
    return http(original)
  },
)
