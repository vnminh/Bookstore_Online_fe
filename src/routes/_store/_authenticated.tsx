import { createFileRoute, Outlet } from '@tanstack/react-router'
import { requireRole } from '@/shared/auth/guards'

/** Mọi role đã đăng nhập. */
export const Route = createFileRoute('/_store/_authenticated')({
  beforeLoad: ({ context, location }) => requireRole(context.auth, location),
  component: Outlet,
})
