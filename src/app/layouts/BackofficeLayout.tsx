import { Link, Outlet } from '@tanstack/react-router'
import { ROLE_LABEL, type Role } from '@/shared/auth/auth.dto'
import { useAuth } from '@/shared/auth/useAuth'
import { ThemeToggle } from '@/shared/components/layout/ThemeToggle'
import { Button } from '@/shared/components/ui/Button'
import { brand } from '@/shared/config/brand'

const MENU = [
  { to: '/admin', label: 'Tổng quan', roles: ['ADMIN'] },
  { to: '/staff/orders', label: 'Đơn hàng', roles: ['ADMIN', 'SALES_STAFF'] },
  { to: '/staff/books', label: 'Sách', roles: ['ADMIN', 'SALES_STAFF'] },
  { to: '/staff/inventory', label: 'Kho', roles: ['ADMIN', 'SALES_STAFF'] },
  { to: '/staff/payments', label: 'Tiền COD', roles: ['ADMIN', 'SALES_STAFF'] },
  { to: '/staff/reviews', label: 'Đánh giá', roles: ['ADMIN', 'SALES_STAFF'] },
  { to: '/admin/accounts', label: 'Tài khoản', roles: ['ADMIN'] },
  { to: '/shipper/deliveries', label: 'Đơn được giao', roles: ['SHIPPER'] },
] as const satisfies ReadonlyArray<{ to: string; label: string; roles: readonly Role[] }>

const itemClass = 'rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap'

/** Khung trang cho nhân viên bán hàng, shipper, admin. */
export function BackofficeLayout() {
  const { user, signOut } = useAuth()
  const items = MENU.filter((item) => user && (item.roles as readonly Role[]).includes(user.role))

  return (
    <div className="grid min-h-dvh grid-cols-[minmax(0,1fr)] md:grid-cols-[220px_minmax(0,1fr)]">
      <aside className="border-b border-border bg-surface md:border-r md:border-b-0">
        <div className="flex items-center justify-between px-4 py-4">
          <Link to="/" className="font-heading text-lg font-bold text-primary">
            {brand.name}
          </Link>
          <ThemeToggle />
        </div>
        <nav className="flex gap-1 overflow-x-auto px-2 pb-3 md:grid md:overflow-visible">
          {items.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === '/admin' }}
              className={itemClass}
              activeProps={{ className: 'bg-primary text-primary-foreground' }}
              inactiveProps={{ className: 'text-foreground hover:bg-surface-muted' }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="flex flex-wrap items-center justify-end gap-x-3 gap-y-2 border-b border-border bg-surface px-4 py-3">
          {user && (
            <p className="text-sm">
              <span className="font-semibold">{user.fullName}</span>{' '}
              <span className="text-muted-foreground">· {ROLE_LABEL[user.role]}</span>
            </p>
          )}
          <Button variant="outline" size="sm" onClick={() => void signOut()}>
            Đăng xuất
          </Button>
        </header>
        <main className="flex-1 px-4 py-6 md:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
