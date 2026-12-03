import { createFileRoute, Outlet } from '@tanstack/react-router'
import { requireRole } from '@/shared/auth/guards'

/** /admin/*: Chỉ admin. */
export const Route = createFileRoute('/_backoffice/admin')({
  beforeLoad: ({ context, location }) => requireRole(context.auth, location, ['ADMIN']),
  component: Outlet,
})
