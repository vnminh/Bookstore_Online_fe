import { useLocation, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { getErrorMessage } from '@/shared/api/types'
import { useAuth } from '@/shared/auth/useAuth'
import { Button } from '@/shared/components/ui/Button'
import { useAddToCart } from './useCart'

interface AddToCartButtonProps {
  bookId: string
  quantity?: number
  /** Sách hết hàng: nút bị khóa, chữ "Hết hàng". */
  outOfStock?: boolean
  className?: string
}

/**
 * Nút "Thêm vào giỏ" cho trang sách (Dev 2 dùng lại).
 * Khách chưa đăng nhập được chuyển tới /login rồi quay lại; tài khoản quản lý không thấy nút.
 */
export function AddToCartButton({ bookId, quantity = 1, outOfStock = false, className }: AddToCartButtonProps) {
  const { user, hasRole } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const add = useAddToCart()
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null)

  if (user && !hasRole('CUSTOMER')) return null

  function handleClick() {
    if (!user) {
      void navigate({ to: '/login', search: { redirect: location.href } })
      return
    }
    setMessage(null)
    add.mutate(
      { bookId, quantity },
      {
        onSuccess: () => setMessage({ ok: true, text: 'Đã thêm vào giỏ' }),
        onError: (error) => setMessage({ ok: false, text: getErrorMessage(error) }),
      },
    )
  }

  return (
    <div className="grid gap-1">
      <Button className={className} disabled={outOfStock} loading={add.isPending} onClick={handleClick}>
        {outOfStock ? 'Hết hàng' : 'Thêm vào giỏ'}
      </Button>
      {message && (
        <p role="status" className={message.ok ? 'text-xs text-success' : 'text-xs text-danger'}>
          {message.text}
        </p>
      )}
    </div>
  )
}
