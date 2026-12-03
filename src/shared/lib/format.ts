const vnd = new Intl.NumberFormat('vi-VN', {
  style: 'currency',
  currency: 'VND',
  maximumFractionDigits: 0,
})

const dateTime = new Intl.DateTimeFormat('vi-VN', {
  dateStyle: 'short',
  timeStyle: 'short',
  timeZone: 'Asia/Ho_Chi_Minh',
})

const date = new Intl.DateTimeFormat('vi-VN', {
  dateStyle: 'short',
  timeZone: 'Asia/Ho_Chi_Minh',
})

const number = new Intl.NumberFormat('vi-VN')

/** 88000 -> "88.000 ₫". Tiền từ API luôn là số nguyên VND. */
export const formatVnd = (amount: number) => vnd.format(amount)

/** ISO string từ API (UTC) -> giờ Việt Nam. */
export const formatDateTime = (iso: string) => dateTime.format(new Date(iso))
export const formatDate = (iso: string) => date.format(new Date(iso))
export const formatNumber = (value: number) => number.format(value)
