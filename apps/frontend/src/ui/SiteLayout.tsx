import { Outlet, NavLink } from 'react-router-dom'
import { CartProvider } from '../state/cart'
import { useCartCount } from './useCartCount'

export default function SiteLayout() {
  return (
    <CartProvider>
      <div className="appShell">
        <header className="topbar">
          <div className="topbarInner container">
            <NavLink to="/" className="brand">
              Capstone Catalog
            </NavLink>

            <nav className="nav">
              <NavLink
                to="/"
                className={({ isActive }) => (isActive ? 'navLink active' : 'navLink')}
              >
                Catalog
              </NavLink>
              <NavLink
                to="/cart"
                className={({ isActive }) => (isActive ? 'navLink active' : 'navLink')}
              >
                Cart
                <span className="badge" aria-label="Cart count">
                  <CartCountBadge />
                </span>
              </NavLink>
            </nav>
          </div>
        </header>

        <main className="main">
          <Outlet />
        </main>

        <footer className="footer">
          <div className="container">Built for deployment · React Router · Express API</div>
        </footer>
      </div>
    </CartProvider>
  )
}

function CartCountBadge() {
  const { count } = useCartCount()
  return count > 99 ? '99+' : String(count)
}


