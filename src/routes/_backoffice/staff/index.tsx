import { createFileRoute, redirect } from '@tanstack/react-router'

/** /staff không có trang riêng: chuyển tới trang đầu tiên của nhánh. */
export const Route = createFileRoute('/_backoffice/staff/')({
  beforeLoad: () => {
    throw redirect({ to: '/staff/orders' })
  },
})
