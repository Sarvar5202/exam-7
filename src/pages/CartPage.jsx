import { Link } from 'react-router-dom'
import { useCartStore } from '@/store/cartStore'
import { CartItemRow } from '@/components/cart/CartItem'
import { PageBanner } from '@/components/ui/PageBanner'
import { ProductCard } from '@/components/product/ProductCard'
import { useFeaturedProducts } from '@/hooks/useProducts'
import { formatPrice } from '@/utils/searchParams'

export default function CartPage() {
  const { items, clearCart, getTotalPrice } = useCartStore()
  const { data: popular = [] } = useFeaturedProducts(4)
  const total = getTotalPrice()

  return (
    <div>
      <PageBanner title="Cart" breadcrumbs={[{ label: 'Cart' }]} />
      <div className="container-main" style={{ padding: '2rem 1.5rem' }}>
        {items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🛒</div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem' }}>Your Cart is Empty</h2>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>Add some products to your cart and they will show up here.</p>
            <Link to="/shop" className="btn-primary">Go To Shop</Link>
          </div>
        ) : (
          <>
            <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                <thead>
                  <tr style={{ background: 'var(--color-bg-soft)', borderBottom: '1px solid var(--color-border)' }}>
                    {['Product', 'Price', 'Quantity', 'Subtotal', ''].map((h) => (
                      <th key={h} style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => <CartItemRow key={item.product.id} item={item} />)}
                </tbody>
              </table>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
              <Link to="/shop" className="btn-outline">
                ← Continue Shopping
              </Link>

              <div style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.5rem', minWidth: '280px', background: '#fff' }}>
                <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '1rem' }}>Cart Totals</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '0.875rem' }}>
                  <span style={{ color: 'var(--color-text-muted)' }}>Subtotal</span>
                  <span style={{ fontWeight: 600 }}>{formatPrice(total)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.875rem' }}>
                  <span style={{ color: 'var(--color-text-muted)' }}>Shipping</span>
                  <span style={{ color: 'var(--color-secondary)', fontWeight: 600 }}>Free</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid var(--color-border)', fontWeight: 700, fontSize: '1rem', marginBottom: '1rem' }}>
                  <span>Total</span>
                  <span className="price-current">{formatPrice(total)}</span>
                </div>
                <Link to="/checkout" className="btn-primary" style={{ width: '100%', textAlign: 'center', display: 'block' }}>
                  Proceed To Checkout
                </Link>
              </div>
            </div>
          </>
        )}

        {popular.length > 0 && (
          <section style={{ marginTop: '3rem' }}>
            <h2 className="section-title" style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Popular Products</h2>
            <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
              Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna accumsan locus vel facilisis.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.25rem' }}>
              {popular.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
