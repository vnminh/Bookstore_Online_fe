import { createFileRoute } from '@tanstack/react-router'
import { BackofficeLayout } from '@/app/layouts/BackofficeLayout'
import { requireRole } from '@/shared/auth/guards'

/** Layout trang quản lý (menu trái). Nhánh con tự kiểm tra role cụ thể. */
export const Route = createFileRoute('/_backoffice')({
  beforeLoad: ({ context, location }) =>
    requireRole(context.auth, location, ['ADMIN', 'SALES_STAFF', 'SHIPPER']),
  component: BackofficeLayout,
})
