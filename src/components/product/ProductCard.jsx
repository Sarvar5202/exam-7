import { Link } from 'react-router-dom'
import { useCartStore } from '@/store/cartStore'
import { useUiStore } from '@/store/uiStore'
import { Rating } from '@/components/ui/Rating'
import { formatPrice } from '@/utils/searchParams'

const BADGE_TYPES = [
  { key: 'is_hot',        label: 'Hot',  style: { background: '#f13a2f', color: '#fff' } },
  { key: 'is_sale',       label: 'Sale', style: { background: '#3bc9db', color: '#fff' } },
  { key: 'is_new',        label: 'New',  style: { background: '#2db224', color: '#fff' } },
  { key: 'discount',      label: null,   style: { background: '#f59f00', color: '#fff' } },
]

function ProductBadge({ product }) {
  for (const { key, label, style } of BADGE_TYPES) {
    if (key === 'discount' && product.discount) {
      return (
        <span style={{ position: 'absolute', top: '10px', left: '10px', zIndex: 2, padding: '3px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 700, ...style }}>
          -{product.discount}%
        </span>
      )
    }
    if (product[key]) {
      return (
        <span style={{ position: 'absolute', top: '10px', left: '10px', zIndex: 2, padding: '3px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 700, ...style }}>
          {label}
        </span>
      )
    }
  }
  return null
}

export function ProductCard({ product, view = 'grid' }) {
  const addItem = useCartStore((s) => s.addItem)
  const { toggleWishlist, isInWishlist } = useUiStore()
  const inWishlist = isInWishlist(product.id)

  if (view === 'list') return <ProductListItem product={product} />

  return (
    <div className="product-card fade-in-up" style={{ position: 'relative' }}>
      
      <ProductBadge product={product} />

      {/* Wishlist button */}
      <button
        onClick={() => toggleWishlist(product.id)}
        style={{
          position: 'absolute', top: '10px', right: '10px', zIndex: 2,
          background: inWishlist ? 'var(--color-primary)' : 'rgba(255,255,255,0.9)',
          border: '1px solid var(--color-border)', borderRadius: '50%',
          width: '30px', height: '30px', display: 'flex', alignItems: 'center',
          justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s',
        }}>
        <svg width="13" height="13" viewBox="0 0 24 24"
          fill={inWishlist ? '#fff' : 'none'}
          stroke={inWishlist ? '#fff' : 'var(--color-primary)'} strokeWidth="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </button>

      {/* Image */}
      <Link to={`/products/${product.slug}`}>
        <div style={{ height: '190px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8f8f8', overflow: 'hidden' }}>
          <img
            src={product.image_url || '/assets/images/hero-main.png'}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
            loading="lazy"
          />
        </div>
      </Link>

      {/* Info */}
      <div style={{ padding: '0.875rem 1rem 1rem' }}>
        <p style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', textTransform: 'capitalize', marginBottom: '4px' }}>
          {product.category?.name ?? '—'}
        </p>
        <Link to={`/products/${product.slug}`}
          style={{ display: 'block', marginBottom: '6px', fontWeight: 700, fontSize: '0.9rem', color: 'var(--color-text)', textDecoration: 'none', lineHeight: 1.4 }}>
          {product.name}
        </Link>
        <Rating value={product.rating} count={product.reviews_count} />
        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '4px', marginBottom: '8px' }}>
          By <span style={{ color: 'var(--color-secondary)', fontWeight: 600 }}>{product.brand ?? 'NestFood'}</span>
        </p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span className="price-current">{formatPrice(product.price)}</span>
            {product.old_price && <span className="price-old">{formatPrice(product.old_price)}</span>}
          </div>
          <button
            onClick={() => addItem(product)}
            className="btn-primary"
            style={{ padding: '0.35rem 0.85rem', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '5px', borderRadius: 'var(--radius-sm)' }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            Add
          </button>
        </div>
      </div>
    </div>
  )
}

function ProductListItem({ product }) {
  const addItem = useCartStore((s) => s.addItem)
  const { toggleWishlist, isInWishlist } = useUiStore()
  const inWishlist = isInWishlist(product.id)

  return (
    <div style={{ display: 'flex', gap: '1.25rem', padding: '1rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', background: '#fff', transition: 'box-shadow 0.2s' }}>
      <Link to={`/products/${product.slug}`} style={{ flexShrink: 0 }}>
        <div style={{ width: '120px', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8f8f8', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
          <img src={product.image_url || '/assets/images/hero-main.png'} alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
        </div>
      </Link>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem' }}>
          <div>
            <p style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', marginBottom: '3px' }}>
              {product.category?.name ?? '—'}
            </p>
            <Link to={`/products/${product.slug}`}
              style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--color-text)', textDecoration: 'none' }}>
              {product.name}
            </Link>
            <div style={{ marginTop: '4px' }}><Rating value={product.rating} count={product.reviews_count} /></div>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '3px' }}>
              By <span style={{ color: 'var(--color-secondary)', fontWeight: 600 }}>{product.brand ?? 'NestFood'}</span>
            </p>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end' }}>
            <div>
              <span className="price-current" style={{ fontSize: '1.1rem' }}>{formatPrice(product.price)}</span>
              {product.old_price && <div><span className="price-old">{formatPrice(product.old_price)}</span></div>}
            </div>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button onClick={() => toggleWishlist(product.id)}
                style={{ width: '34px', height: '34px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', background: inWishlist ? 'var(--color-primary)' : '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill={inWishlist ? '#fff' : 'none'} stroke={inWishlist ? '#fff' : 'var(--color-primary)'} strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
              <button onClick={() => addItem(product)} className="btn-primary"
                style={{ padding: '0.4rem 0.875rem', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
                Add
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
