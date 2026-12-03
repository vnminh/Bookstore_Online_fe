import { createFileRoute, Outlet } from '@tanstack/react-router'
import { requireRole } from '@/shared/auth/guards'

/** /staff/*: Nhân viên bán hàng và admin. */
export const Route = createFileRoute('/_backoffice/staff')({
  beforeLoad: ({ context, location }) => requireRole(context.auth, location, ['ADMIN', 'SALES_STAFF']),
  component: Outlet,
})
