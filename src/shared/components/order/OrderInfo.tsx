import type { OrderDetail } from '@/shared/dto/order'
import { formatDateTime } from '@/shared/lib/format'

/** Người nhận, địa chỉ, thanh toán, ghi chú, lý do (nếu đơn bị hủy/từ chối/trả/thất bại). */
export function OrderInfo({ order }: { order: OrderDetail }) {
  return (
    <dl className="grid gap-3 text-sm sm:grid-cols-[max-content_1fr] sm:gap-x-6">
      <dt className="text-muted-foreground">Người nhận</dt>
      <dd>
        {order.receiverName} · {order.receiverPhone}
      </dd>
      <dt className="text-muted-foreground">Địa chỉ</dt>
      <dd>{order.shippingAddress}</dd>
      <dt className="text-muted-foreground">Thanh toán</dt>
      <dd>Tiền mặt khi nhận hàng (COD)</dd>
      <dt className="text-muted-foreground">Đặt lúc</dt>
      <dd className="tabular-nums">{formatDateTime(order.placedAt)}</dd>
      {order.deliveredAt && (
        <>
          <dt className="text-muted-foreground">Giao lúc</dt>
          <dd className="tabular-nums">{formatDateTime(order.deliveredAt)}</dd>
        </>
      )}
      {order.note && (
        <>
          <dt className="text-muted-foreground">Ghi chú</dt>
          <dd className="whitespace-pre-line">{order.note}</dd>
        </>
      )}
      {order.reason && (
        <>
          <dt className="text-muted-foreground">Lý do</dt>
          <dd className="text-danger">{order.reason}</dd>
        </>
      )}
    </dl>
  )
}
