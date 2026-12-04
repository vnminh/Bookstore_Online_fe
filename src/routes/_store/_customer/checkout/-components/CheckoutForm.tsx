import { Link, useNavigate } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { getErrorMessage, getFieldErrors, getProblem } from '@/shared/api/types'
import type { CheckoutIssue } from '@/shared/cart/cart.dto'
import { CartIssueList } from '@/shared/cart/CartIssueList'
import { OrderTotals } from '@/shared/components/order/OrderTotals'
import { Button } from '@/shared/components/ui/Button'
import { buttonClass } from '@/shared/components/ui/button-styles'
import { Card } from '@/shared/components/ui/Card'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { Textarea } from '@/shared/components/ui/Textarea'
import { formatVnd } from '@/shared/lib/format'
import type { CheckoutAddress, CheckoutPreview, CheckoutRejectedProblem, PriceChangedProblem } from '../-dto/checkout.dto'
import { usePlaceOrder } from '../-hooks/useCheckout'
import { AddressPicker } from './AddressPicker'
import { CheckoutLines } from './CheckoutLines'

const NOTE_MAX = 500

interface CheckoutFormProps {
  preview: CheckoutPreview
  /** Sổ địa chỉ của profile, mặc định đứng đầu. */
  addresses: CheckoutAddress[]
  /** Tải lại giá, tồn kho sau khi backend báo đổi giá hoặc có sách lỗi. */
  onStale: () => void
}

export function CheckoutForm({ preview, addresses, onStale }: CheckoutFormProps) {
  const navigate = useNavigate()
  const place = usePlaceOrder()
  const { cart } = preview
  const [addressId, setAddressId] = useState<string | null>(
    () => (addresses.find((a) => a.isDefault) ?? addresses[0])?.id ?? null,
  )
  const [note, setNote] = useState('')
  const [priceNotice, setPriceNotice] = useState<string | null>(null)
  const [rejected, setRejected] = useState<CheckoutIssue[]>([])
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  const issues = rejected.length > 0 ? rejected : cart.issues

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!addressId) return
    setPriceNotice(null)
    setRejected([])
    setError(null)
    setFieldErrors({})
    place.mutate(
      { addressId, note: note.trim() || undefined, expectedTotal: cart.total },
      {
        onSuccess: (order) =>
          void navigate({ to: '/account/orders/$orderId', params: { orderId: order.id }, search: { placed: true } }),
        onError: (e) => {
          const problem = getProblem(e)
          const errors = getFieldErrors(e)
          if (problem?.code === 'ORDER_PRICE_CHANGED') {
            const total = (problem as PriceChangedProblem).newTotal
            setPriceNotice(`Giá sách vừa thay đổi, tổng tiền mới là ${formatVnd(total)}. Vui lòng kiểm tra lại rồi bấm Đặt hàng.`)
            onStale()
          } else if (problem?.code === 'CHECKOUT_REJECTED') {
            setRejected((problem as CheckoutRejectedProblem).issues)
            onStale()
          } else if (Object.keys(errors).length > 0) {
            setFieldErrors(errors)
          } else {
            setError(getErrorMessage(e))
          }
        },
      },
    )
  }

  if (addresses.length === 0) {
    return (
      <EmptyState
        title="Bạn chưa có địa chỉ giao hàng"
        description="Thêm địa chỉ trong trang tài khoản rồi quay lại để đặt hàng."
        action={
          <Link to="/account/profile" className={buttonClass('primary')}>
            Thêm địa chỉ
          </Link>
        }
      />
    )
  }

  return (
    <form onSubmit={handleSubmit} className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]" noValidate>
      <div className="grid gap-6">
        {issues.length > 0 && (
          <div className="grid gap-2">
            <CartIssueList issues={issues} title="Chưa thể đặt hàng" />
            <Link to="/cart" className={buttonClass('outline', 'sm', 'justify-self-start')}>
              Sửa giỏ hàng
            </Link>
          </div>
        )}
        <Card className="grid gap-4">
          <h2 className="text-xl">Giao đến</h2>
          <AddressPicker addresses={addresses} value={addressId} onChange={setAddressId} />
          {fieldErrors.addressId && <p className="text-[13px] text-danger">{fieldErrors.addressId}</p>}
          <Textarea
            id="note"
            label="Ghi chú cho đơn (không bắt buộc)"
            placeholder="Ví dụ: gọi trước khi giao, giao giờ hành chính"
            value={note}
            maxLength={NOTE_MAX}
            onChange={(e) => setNote(e.target.value)}
            error={fieldErrors.note}
            hint={`${note.length}/${NOTE_MAX} ký tự`}
          />
        </Card>
        <Card className="grid gap-2">
          <h2 className="text-xl">Thanh toán</h2>
          <p className="text-sm">Tiền mặt khi nhận hàng (COD). Bạn trả cho shipper đúng số tiền tổng cộng.</p>
        </Card>
      </div>

      <Card className="grid gap-4">
        <h2 className="text-xl">Đơn hàng ({cart.totalQuantity} cuốn)</h2>
        <CheckoutLines lines={cart.lines} />
        <OrderTotals subtotal={cart.subtotal} shippingFee={cart.shippingFee} total={cart.total} />
        {priceNotice && (
          <p role="alert" className="rounded-lg bg-warning-bg px-3 py-2 text-sm text-warning">
            {priceNotice}
          </p>
        )}
        {error && (
          <p role="alert" className="rounded-lg bg-danger-bg px-3 py-2 text-sm text-danger">
            {error}
          </p>
        )}
        <Button type="submit" variant="accent" size="lg" loading={place.isPending} disabled={!addressId || issues.length > 0}>
          Đặt hàng
        </Button>
      </Card>
    </form>
  )
}
