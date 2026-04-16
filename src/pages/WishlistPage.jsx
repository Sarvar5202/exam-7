import { Link } from 'react-router-dom'
import { useUiStore } from '@/store/uiStore'
import { useFeaturedProducts } from '@/hooks/useProducts'
import { useCartStore } from '@/store/cartStore'
import { PageBanner } from '@/components/ui/PageBanner'
import { formatPrice } from '@/utils/searchParams'
import { Rating } from '@/components/ui/Rating'

export default function WishlistPage() {
  const { wishlist, toggleWishlist } = useUiStore()
  const { data: allProducts = [] } = useFeaturedProducts(50)
  const addItem = useCartStore((s) => s.addItem)

  const wishlistProducts = allProducts.filter((p) => wishlist.includes(p.id))

  return (
    <div>
      <PageBanner title="Wishlist" breadcrumbs={[{ label: 'Wishlist' }]} />
      <div className="container-main" style={{ padding: '2rem 1.5rem' }}>
        {wishlistProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>♡</div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem' }}>Your wishlist is empty</h2>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>Save items you love to your wishlist.</p>
            <Link to="/shop" className="btn-primary">Go To Shop</Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.25rem' }}>
            {wishlistProducts.map((product) => (
              <div key={product.id} className="product-card" style={{ position: 'relative' }}>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  title="Remove from wishlist"
                  style={{
                    position: 'absolute', top: '10px', right: '10px', zIndex: 2,
                    background: 'var(--color-primary)', border: 'none', borderRadius: '50%',
                    width: '32px', height: '32px', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', cursor: 'pointer',
                  }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#fff" stroke="#fff" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                  </svg>
                </button>
                <Link to={`/products/${product.slug}`}>
                  <div style={{ height: '190px', background: 'var(--color-img-bg)', overflow: 'hidden' }}>
                    <img src={product.image_url || '/assets/images/hero-main.png'} alt={product.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                </Link>
                <div style={{ padding: '0.875rem 1rem 1rem' }}>
                  <p style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
                    {product.category?.name ?? '—'}
                  </p>
                  <Rating value={product.rating} count={product.reviews_count} />
                  <Link to={`/products/${product.slug}`}
                    style={{ display: 'block', marginTop: '6px', marginBottom: '8px', fontWeight: 600,
                      fontSize: '0.9rem', color: 'var(--color-text)', textDecoration: 'none', lineHeight: 1.4 }}>
                    {product.name}
                  </Link>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span className="price-current">{formatPrice(product.price)}</span>
                      {product.old_price && <span className="price-old">{formatPrice(product.old_price)}</span>}
                    </div>
                    <button onClick={() => addItem(product)} className="btn-primary"
                      style={{ padding: '0.4rem', borderRadius: 'var(--radius-sm)', width: '32px', height: '32px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
