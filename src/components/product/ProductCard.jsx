import { Link } from 'react-router-dom'
import { useCartStore } from '@/store/cartStore'
import { useUiStore } from '@/store/uiStore'
import { Rating } from '@/components/ui/Rating'
import { formatPrice } from '@/utils/searchParams'

export function ProductCard({ product, view = 'grid' }) {
  const addItem = useCartStore((s) => s.addItem)
  const { toggleWishlist, isInWishlist } = useUiStore()
  const inWishlist = isInWishlist(product.id)

  if (view === 'list') return <ProductListItem product={product} />

  return (
    <div className="product-card fade-in-up" style={{ position: 'relative' }}>

      <button onClick={() => toggleWishlist(product.id)}
        style={{
          position: 'absolute', top: '10px', right: '10px', zIndex: 2,
          background: inWishlist ? 'var(--color-primary)' : 'var(--color-card-bg)',
          border: '1px solid var(--color-border)', borderRadius: '50%',
          width: '32px', height: '32px', display: 'flex', alignItems: 'center',
          justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s',
        }}>
        <svg width="14" height="14" viewBox="0 0 24 24"
          fill={inWishlist ? '#fff' : 'none'}
          stroke={inWishlist ? '#fff' : 'var(--color-primary)'} strokeWidth="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </button>

      <Link to={`/products/${product.slug}`}>
        <div style={{ height: '190px', display: 'flex', alignItems: 'center',
          justifyContent: 'center', padding: 0, background: 'var(--color-img-bg)', overflow: 'hidden' }}>
          <img src={product.image_url || '/assets/images/hero-main.png'} alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
            loading="lazy" />
        </div>
      </Link>

      <div style={{ padding: '0.875rem 1rem 1rem' }}>
        <p style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)',
          textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>
          {product.category?.name ?? '—'}
        </p>
        <Rating value={product.rating} count={product.reviews_count} />
        <Link to={`/products/${product.slug}`}
          style={{ display: 'block', marginTop: '6px', marginBottom: '8px',
            fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-text)',
            textDecoration: 'none', lineHeight: 1.4 }}>
          {product.name}
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span className="price-current">{formatPrice(product.price)}</span>
            {product.old_price && <span className="price-old">{formatPrice(product.old_price)}</span>}
          </div>
          <button onClick={() => addItem(product)} className="btn-primary"
            style={{ padding: '0.4rem', borderRadius: 'var(--radius-sm)', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

function ProductListItem({ product }) {
  const addItem = useCartStore((s) => s.addItem)

  return (
    <div style={{ display: 'flex', gap: '1.25rem', padding: '1rem',
      border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)',
      background: 'var(--color-card-bg)', transition: 'box-shadow 0.2s' }}>
      <Link to={`/products/${product.slug}`} style={{ flexShrink: 0 }}>
        <div style={{ width: '120px', height: '120px', display: 'flex', alignItems: 'center',
          justifyContent: 'center', background: 'var(--color-img-bg)',
          borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
          <img src={product.image_url || '/assets/images/hero-main.png'} alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
        </div>
      </Link>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem' }}>
          <div>
            <p style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)',
              textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '3px' }}>
              {product.category?.name ?? '—'}
            </p>
            <Link to={`/products/${product.slug}`}
              style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--color-text)', textDecoration: 'none' }}>
              {product.name}
            </Link>
            <div style={{ marginTop: '4px' }}>
              <Rating value={product.rating} count={product.reviews_count} />
            </div>
            {product.description && (
              <p style={{ marginTop: '8px', fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.5 }}>
                {product.description}
              </p>
            )}
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{ marginBottom: '8px' }}>
              <span className="price-current" style={{ fontSize: '1.1rem' }}>{formatPrice(product.price)}</span>
              {product.old_price && <div><span className="price-old">{formatPrice(product.old_price)}</span></div>}
            </div>
            <button onClick={() => addItem(product)} className="btn-primary"
              style={{ padding: '0.45rem', borderRadius: 'var(--radius-sm)', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
