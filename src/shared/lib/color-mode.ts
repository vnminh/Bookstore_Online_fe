export type ColorMode = 'light' | 'dark'

const STORAGE_KEY = 'bookstore.colorMode'

export function getColorMode(): ColorMode {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

export function setColorMode(mode: ColorMode) {
  document.documentElement.classList.toggle('dark', mode === 'dark')
  try {
    localStorage.setItem(STORAGE_KEY, mode)
  } catch {
    // trình duyệt chặn localStorage: vẫn đổi màu cho phiên hiện tại
  }
}
