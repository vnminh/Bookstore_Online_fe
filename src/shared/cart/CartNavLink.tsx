import { Link } from '@tanstack/react-router'
import { useCart } from './useCart'

/** Link "Giỏ hàng" trên header kèm số cuốn trong giỏ. */
export function CartNavLink({ className, activeClassName }: { className: string; activeClassName: string }) {
  const { data } = useCart()
  const count = data?.totalQuantity ?? 0
  return (
    <Link to="/cart" className={className} activeProps={{ className: activeClassName }}>
      Giỏ hàng
      {count > 0 && (
        <span
          aria-label={`${count} cuốn trong giỏ`}
          className="rounded-full bg-accent px-1.5 text-xs font-bold text-accent-foreground tabular-nums"
        >
          {count > 99 ? '99+' : count}
        </span>
      )}
    </Link>
  )
}
