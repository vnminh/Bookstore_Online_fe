import { Link, Outlet, useNavigate } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { useAuth } from '@/shared/auth/useAuth'
import { CartNavLink } from '@/shared/cart/CartNavLink'
import { ThemeToggle } from '@/shared/components/layout/ThemeToggle'
import { Button } from '@/shared/components/ui/Button'
import { buttonClass } from '@/shared/components/ui/button-styles'
import { brand } from '@/shared/config/brand'

/** Khung trang cho khách: header có tìm kiếm, giỏ hàng, tài khoản. */
export function StoreLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <StoreHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <footer className="border-t border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-muted-foreground">
          {brand.name} · {brand.tagline}
        </div>
      </footer>
    </div>
  )
}

const navLink = buttonClass('ghost', 'sm')
const navLinkActive = { className: 'bg-surface-muted' }

function StoreHeader() {
  const { user, hasRole, signOut } = useAuth()
  const navigate = useNavigate()
  const [keyword, setKeyword] = useState('')

  function handleSearch(event: FormEvent) {
    event.preventDefault()
    const q = keyword.trim()
    void navigate({ to: '/books', search: q ? { q } : {} })
  }

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-surface/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3">
        <Link to="/" className="font-heading text-xl font-bold whitespace-nowrap text-primary">
          {brand.name}
        </Link>

        <form role="search" onSubmit={handleSearch} className="order-last w-full sm:order-none sm:w-auto sm:flex-1">
          <label htmlFor="header-search" className="sr-only">
            Tìm sách
          </label>
          <input
            id="header-search"
            type="search"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Tìm tên sách, tác giả, ISBN…"
            className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none"
          />
        </form>

        <nav className="ml-auto flex flex-wrap items-center justify-end gap-1 sm:ml-0">
          <Link to="/books" className={navLink} activeProps={navLinkActive}>
            Sách
          </Link>
          {hasRole('CUSTOMER') && (
            <>
              <CartNavLink className={navLink} activeClassName={navLinkActive.className} />
              <Link to="/account/orders" className={navLink} activeProps={navLinkActive}>
                Đơn hàng
              </Link>
            </>
          )}
          {hasRole('ADMIN') && (
            <Link to="/admin" className={navLink}>
              Trang quản lý
            </Link>
          )}
          {hasRole('SALES_STAFF') && (
            <Link to="/staff/orders" className={navLink}>
              Trang quản lý
            </Link>
          )}
          {hasRole('SHIPPER') && (
            <Link to="/shipper/deliveries" className={navLink}>
              Trang quản lý
            </Link>
          )}
          <ThemeToggle />
          {user ? (
            <>
              <Link to="/account/profile" className={buttonClass('ghost', 'sm', 'max-w-40 truncate')}>
                {user.fullName}
              </Link>
              <Button variant="outline" size="sm" onClick={() => void signOut()}>
                Đăng xuất
              </Button>
            </>
          ) : (
            <Link to="/login" className={buttonClass('primary', 'sm')}>
              Đăng nhập
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}
