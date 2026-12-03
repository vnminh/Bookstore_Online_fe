import { createFileRoute, Outlet } from '@tanstack/react-router'
import { requireRole } from '@/shared/auth/guards'

/** /shipper/*: Chỉ shipper. */
export const Route = createFileRoute('/_backoffice/shipper')({
  beforeLoad: ({ context, location }) => requireRole(context.auth, location, ['SHIPPER']),
  component: Outlet,
})
