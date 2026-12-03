import { createFileRoute, redirect } from '@tanstack/react-router'

/** /shipper không có trang riêng: chuyển tới trang đầu tiên của nhánh. */
export const Route = createFileRoute('/_backoffice/shipper/')({
  beforeLoad: () => {
    throw redirect({ to: '/shipper/deliveries' })
  },
})
