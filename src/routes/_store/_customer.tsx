import { createFileRoute, Outlet } from '@tanstack/react-router'
import { requireRole } from '@/shared/auth/guards'

/** Chỉ CUSTOMER: giỏ hàng, thanh toán, đơn của tôi. */
export const Route = createFileRoute('/_store/_customer')({
  beforeLoad: ({ context, location }) => requireRole(context.auth, location, ['CUSTOMER']),
  component: Outlet,
})
