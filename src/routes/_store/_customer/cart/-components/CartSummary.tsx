import { Link } from '@tanstack/react-router'
import { OrderTotals } from '@/shared/components/order/OrderTotals'
import { buttonClass } from '@/shared/components/ui/button-styles'
import { Card } from '@/shared/components/ui/Card'
import type { Cart } from '@/shared/cart/cart.dto'

export function CartSummary({ cart }: { cart: Cart }) {
  const blocked = cart.issues.length > 0
  return (
    <Card className="grid content-start gap-4">
      <h2 className="text-xl">Tóm tắt</h2>
      <OrderTotals
        subtotal={cart.subtotal}
        shippingFee={cart.shippingFee}
        total={cart.total}
        freeShippingThreshold={cart.freeShippingThreshold}
      />
      {blocked ? (
        <span aria-disabled className={buttonClass('accent', 'lg', 'pointer-events-none opacity-50')}>
          Tiến hành đặt hàng
        </span>
      ) : (
        <Link to="/checkout" className={buttonClass('accent', 'lg')}>
          Tiến hành đặt hàng
        </Link>
      )}
      <p className="text-[13px] text-muted-foreground">
        Mỗi đầu sách mua tối đa {cart.maxQuantityPerBook} cuốn. Thanh toán bằng tiền mặt khi nhận hàng.
      </p>
    </Card>
  )
}
