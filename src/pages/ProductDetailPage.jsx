// =====================================================
// PRODUCT DETAIL PAGE — страница одного товара
// Галерея / характеристики / размер / добавить в корзину
// Табы: Description, Information, Review
// =====================================================
import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useProduct, useFeaturedProducts } from '@/hooks/useProducts'
import { useCartStore } from '@/store/cartStore'
import { useUiStore } from '@/store/uiStore'
import { ProductFilters } from '@/components/product/ProductFilters'
import { ProductCard } from '@/components/product/ProductCard'
import { Rating } from '@/components/ui/Rating'
import { PageBanner } from '@/components/ui/PageBanner'
import { PageLoader, ErrorMessage } from '@/components/ui/Spinner'
import { formatPrice } from '@/utils/searchParams'


const SIZE_OPTIONS = ['10kg', '30kg', '100kg', '200kg']

export default function ProductDetailPage() {
  const { slug = '' } = useParams()
  const { data: product, isLoading, isError, error } = useProduct(slug)
  const { data: related = [] } = useFeaturedProducts(4)

  const addItem = useCartStore((s) => s.addItem)
  const { toggleWishlist, isInWishlist } = useUiStore()

  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('Description')
  const [selectedSize, setSelectedSize] = useState(SIZE_OPTIONS[0])
  const [activeImg, setActiveImg] = useState(0)

  if (isLoading) return <><PageBanner title="Product" breadcrumbs={[{ label: 'Product' }]} /><PageLoader /></>
  if (isError || !product) return (
    <><PageBanner title="Product" breadcrumbs={[{ label: 'Product' }]} />
      <div className="container-main" style={{ padding: '2rem' }}>
        <ErrorMessage message={error?.message ?? 'Товар не найден'} />
      </div>
    </>
  )

  const images = product.images?.length
    ? product.images
    : [product.image_url ?? '/assets/images/hero-main.png']

  const inWishlist = isInWishlist(product.id)

  return (
    <div>
      <PageBanner title="Product" breadcrumbs={[{ label: product.name }]} />

      <div className="container-main" style={{ padding: '2rem 1.5rem', display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>

        {/* ---- Сайдбар ---- */}
        <ProductFilters />

        {/* ---- Основной контент ---- */}
        <div style={{ flex: 1, minWidth: 0 }}>

          {/* Блок товара */}
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            gap: '2.5rem', marginBottom: '2.5rem',
            padding: '1.5rem', border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)', background: '#fff',
          }}>

            {/* ---- ГАЛЕРЕЯ ---- */}
            <div>
              {/* Главное изображение */}
              <div style={{
                border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)',
                overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
                height: '320px', background: '#fafafa', marginBottom: '1rem', padding: 0
              }}>
                <img
                  src={images[activeImg]}
                  alt={product.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover',
                    transition: 'opacity 0.2s' }}
                />
              </div>

              {/* Миниатюры */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(i)}
                    style={{
                      width: '60px', height: '60px', borderRadius: 'var(--radius-sm)',
                      border: activeImg === i ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                      overflow: 'hidden', cursor: 'pointer', background: '#fafafa', padding: 0,
                      transition: 'border-color 0.2s',
                    }}>
                    <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            </div>

            {/* ---- ИНФОРМАЦИЯ ---- */}
            <div>
              <h1 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.5rem', lineHeight: 1.3 }}>
                {product.name}
              </h1>
              {product.description && (
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)',
                  lineHeight: 1.6, marginBottom: '0.75rem' }}>
                  {product.description}
                </p>
              )}

              <Rating value={product.rating} count={product.reviews_count} size="md" />

              {/* Характеристики */}
              <div style={{ margin: '1rem 0', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {[
                  { label: 'Brand',      value: product.brand },
                  { label: 'Flavour',    value: product.flavour },
                  { label: 'Diet Type',  value: product.diet_type },
                  { label: 'Weight',     value: product.weight },
                  { label: 'Speciality', value: product.specialty },
                  { label: 'Items',      value: '1' },
                ].filter(r => r.value).map(({ label, value }) => (
                  <div key={label} style={{ display: 'flex', gap: '8px', fontSize: '0.875rem' }}>
                    <span style={{ color: 'var(--color-text-muted)', minWidth: '80px' }}>{label}</span>
                    <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>: {value}</span>
                  </div>
                ))}
              </div>

              {/* Цена */}
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', margin: '1rem 0' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-primary)' }}>
                  {formatPrice(product.price)}
                </span>
                {product.old_price && (
                  <span className="price-old" style={{ fontSize: '1rem' }}>
                    {formatPrice(product.old_price)}
                  </span>
                )}
              </div>

              {/* Размер / вес */}
              <div style={{ marginBottom: '1rem' }}>
                <p style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
                  Size/Weight:
                </p>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {SIZE_OPTIONS.map((s) => (
                    <button key={s} onClick={() => setSelectedSize(s)}
                      style={{
                        padding: '4px 14px', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem',
                        border: '1.5px solid',
                        borderColor: selectedSize === s ? 'var(--color-primary)' : 'var(--color-border)',
                        background: selectedSize === s ? 'var(--color-primary)' : '#fff',
                        color: selectedSize === s ? '#fff' : 'var(--color-text-muted)',
                        cursor: 'pointer', transition: 'all 0.2s', fontWeight: 500,
                      }}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Количество + Добавить в корзину */}
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '1rem' }}>
                {/* Счётчик */}
                <div style={{
                  display: 'flex', alignItems: 'center',
                  border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', overflow: 'hidden',
                }}>
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    style={{ width: '32px', height: '36px', border: 'none', background: '#f5f5f5',
                      cursor: 'pointer', fontSize: '1.1rem', fontWeight: 600 }}>
                    −
                  </button>
                  <span style={{ padding: '0 1rem', fontWeight: 600, minWidth: '40px', textAlign: 'center' }}>
                    {quantity}
                  </span>
                  <button onClick={() => setQuantity(quantity + 1)}
                    style={{ width: '32px', height: '36px', border: 'none', background: '#f5f5f5',
                      cursor: 'pointer', fontSize: '1.1rem', fontWeight: 600 }}>
                    +
                  </button>
                </div>

                <button
                  onClick={() => addItem(product, quantity)}
                  className="btn-primary"
                  style={{ flex: 1, padding: '0.6rem' }}
                >
                  Add To Cart
                </button>

                {/* Вишлист */}
                <button onClick={() => toggleWishlist(product.id)}
                  title={inWishlist ? 'Убрать из вишлиста' : 'В вишлист'}
                  style={{
                    width: '38px', height: '38px', borderRadius: 'var(--radius-sm)',
                    border: '1.5px solid var(--color-border)', background: '#fff',
                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.2s',
                    color: inWishlist ? 'var(--color-primary)' : 'var(--color-text-muted)',
                  }}>
                  <svg width="16" height="16" viewBox="0 0 24 24"
                    fill={inWishlist ? 'currentColor' : 'none'}
                    stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                  </svg>
                </button>

                {/* Сравнение */}
                <button style={{
                  width: '38px', height: '38px', borderRadius: 'var(--radius-sm)',
                  border: '1.5px solid var(--color-border)', background: '#fff',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--color-text-muted)',
                }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* ---- ТАБЫ ---- */}
          <div style={{ marginBottom: '2.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
            {/* Таб-заголовки */}
            <div style={{ display: 'flex', borderBottom: '1px solid var(--color-border)' }}>
              {(['Description', 'Information', 'Review']).map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  style={{
                    padding: '0.875rem 1.5rem', border: 'none', background: 'none',
                    cursor: 'pointer', fontSize: '0.9rem', fontWeight: activeTab === tab ? 700 : 500,
                    color: activeTab === tab ? 'var(--color-primary)' : 'var(--color-text-muted)',
                    borderBottom: activeTab === tab ? '2px solid var(--color-primary)' : '2px solid transparent',
                    transition: 'all 0.2s', marginBottom: '-1px',
                  }}>
                  {tab}
                </button>
              ))}
            </div>

            {/* Таб-контент */}
            <div style={{ padding: '1.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.8 }}>
              {activeTab === 'Description' && (
                <div>
                  <p style={{ marginBottom: '1rem' }}>
                    {product.description || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Error in vero sapiente odio, sint dolore vero temporibus consequuntur, nobis veniam odit laborum dignissimos consectetur quae vero in perferendis provident quis.'}
                  </p>
                  <h4 style={{ color: 'var(--color-text)', fontWeight: 700, marginBottom: '0.5rem' }}>
                    Packaging & Delivery
                  </h4>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quia vel consequuntur repellat distinctio rem. Corrupti ratione alias odio, error dolore temporibus consequuntur, nobis veniam odit laborum dignissimos consectetur quae vero in perferendis consectetur quis.
                  </p>
                </div>
              )}
              {activeTab === 'Information' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                  {[
                    { label: 'Brand',      value: product.brand ?? '—' },
                    { label: 'Weight',     value: product.weight ?? '—' },
                    { label: 'Diet Type',  value: product.diet_type ?? '—' },
                    { label: 'Speciality', value: product.specialty ?? '—' },
                    { label: 'Flavour',    value: product.flavour ?? '—' },
                    { label: 'Stock',      value: String(product.stock) },
                  ].map(({ label, value }) => (
                    <div key={label} style={{ display: 'flex', gap: '8px', padding: '0.4rem 0',
                      borderBottom: '1px solid var(--color-border)' }}>
                      <span style={{ fontWeight: 600, color: 'var(--color-text)', minWidth: '100px' }}>{label}:</span>
                      <span>{value}</span>
                    </div>
                  ))}
                </div>
              )}
              {activeTab === 'Review' && (
                <p>Отзывов пока нет. Будьте первым!</p>
              )}
            </div>
          </div>

          {/* ---- ПОХОЖИЕ ТОВАРЫ ---- */}
          <div>
            <h2 className="section-title" style={{ marginBottom: '1.25rem' }}>Related Products</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem' }}>
              {related.filter((p) => p.id !== product.id).slice(0, 4).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
