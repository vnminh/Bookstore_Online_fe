import type { TokenPair } from './auth.dto'

/**
 * Access token chỉ giữ trong bộ nhớ (mất khi tải lại trang, sẽ tự refresh).
 * Refresh token giữ trong localStorage để đăng nhập được lâu (7 ngày).
 */
const REFRESH_KEY = 'bookstore.refreshToken'

let accessToken: string | null = null
const listeners = new Set<() => void>()

function notify() {
  listeners.forEach((listener) => listener())
}

export const tokenStorage = {
  getAccessToken: () => accessToken,

  getRefreshToken(): string | null {
    try {
      return localStorage.getItem(REFRESH_KEY)
    } catch {
      return null
    }
  },

  save(pair: TokenPair) {
    accessToken = pair.accessToken
    try {
      localStorage.setItem(REFRESH_KEY, pair.refreshToken)
    } catch {
      // bỏ qua: phiên chỉ sống tới khi tải lại trang
    }
    notify()
  },

  clear() {
    accessToken = null
    try {
      localStorage.removeItem(REFRESH_KEY)
    } catch {
      // bỏ qua
    }
    notify()
  },

  subscribe(listener: () => void): () => void {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
}
