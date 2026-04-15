// =====================================================
// PAGE BANNER — красная полоска с названием страницы и breadcrumb
// Используется на: Cart, Checkout, Shop, Product, Blog, FAQ
// =====================================================
import { Link } from 'react-router-dom'

interface PageBannerProps {
  title: string
  breadcrumbs?: { label: string; to?: string }[]
}

export function PageBanner({ title, breadcrumbs = [] }: PageBannerProps) {
  return (
    <div className="page-banner">
      <div className="container-main" style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <h1 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>{title}</h1>

        {/* Breadcrumb */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '6px',
          fontSize: '0.82rem', color: 'rgba(255,255,255,0.8)' }}>
          <Link to="/" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}
            className="hover:text-white">
            Home
          </Link>
          {breadcrumbs.map((crumb, i) => (
            <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>/</span>
              {crumb.to ? (
                <Link to={crumb.to} style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}
                  className="hover:text-white">
                  {crumb.label}
                </Link>
              ) : (
                <span style={{ color: '#fff', fontWeight: 600 }}>{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </div>
  )
}
