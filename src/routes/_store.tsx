import { createFileRoute } from '@tanstack/react-router'
import { StoreLayout } from '@/app/layouts/StoreLayout'

/** Layout cửa hàng (header, footer). Dấu _ : không thêm gì vào URL. */
export const Route = createFileRoute('/_store')({
  component: StoreLayout,
})
