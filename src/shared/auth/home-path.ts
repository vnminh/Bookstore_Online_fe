import type { Role } from './auth.dto'

/** Trang đích sau khi đăng nhập, theo role. */
export function homePathFor(role: Role): '/' | '/admin' | '/staff/orders' | '/shipper/deliveries' {
  switch (role) {
    case 'ADMIN':
      return '/admin'
    case 'SALES_STAFF':
      return '/staff/orders'
    case 'SHIPPER':
      return '/shipper/deliveries'
    case 'CUSTOMER':
      return '/'
  }
}

/** Khu vực chỉ một số role được vào (khớp với các route chặn quyền trong src/routes). */
const RESTRICTED_AREAS: { pattern: RegExp; roles: Role[] }[] = [
  { pattern: /^\/admin(\/|\?|$)/, roles: ['ADMIN'] },
  { pattern: /^\/staff(\/|\?|$)/, roles: ['ADMIN', 'SALES_STAFF'] },
  { pattern: /^\/shipper(\/|\?|$)/, roles: ['SHIPPER'] },
  { pattern: /^\/(cart|checkout|account\/orders)(\/|\?|$)/, roles: ['CUSTOMER'] },
]

/**
 * Chỉ chấp nhận đường dẫn nội bộ (bắt đầu bằng một dấu "/"), tránh chuyển hướng ra trang ngoài
 * qua tham số redirect. Trả undefined nếu không hợp lệ, trỏ lại trang đăng nhập/đăng ký, hoặc trỏ vào
 * khu vực mà role vừa đăng nhập không được vào (vd bị đổi vai trò rồi đăng nhập lại): khi đó về trang chủ theo role.
 */
export function safeRedirect(target: string | undefined, role: Role): string | undefined {
  if (!target || !target.startsWith('/') || target.startsWith('//') || target.includes('\\')) return undefined
  if (/^\/(login|register)(\/|\?|$)/.test(target)) return undefined
  const area = RESTRICTED_AREAS.find((item) => item.pattern.test(target))
  if (area && !area.roles.includes(role)) return undefined
  return target
}
