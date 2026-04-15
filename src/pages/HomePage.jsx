import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useFeaturedProducts, useDailyDeals, useBestSells } from '@/hooks/useProducts'
import { useCategories } from '@/hooks/useCategories'
import { ProductCard } from '@/components/product/ProductCard'
import { ProductCardSkeleton } from '@/components/ui/Spinner'
import { Rating } from '@/components/ui/Rating'
import { formatPrice } from '@/utils/searchParams'

const TOP_ITEM_NAMES = [
  'Nestle Original Coffee-Mate Coffee Creamer',
  'Seeds of Change Organic Quinoa, Brown, & Red Rice',
  'Naturally Flavored Cinnamon Vanilla Light Roast Coffee',
]

const TOP_SECTIONS_KEYS = ['top_selling','trending_products','recently_added','top_rated']

const TOP_IMGS = [
  ['/assets/images/TopSellingGrid-col1-1.png','/assets/images/TopSellingGrid-col1-2.png','/assets/images/TopSellingGrid-col1-3.png'],
  ['/assets/images/TopSellingGrid-col2-1.png','/assets/images/TopSellingGrid-col2-2.png','/assets/images/TopSellingGrid-col2-3.png'],
  ['/assets/images/TopSellingGrid-col3-1.png','/assets/images/TopSellingGrid-col3-2.png','/assets/images/TopSellingGrid-col3-3.png'],
  ['/assets/images/TopSellingGrid-col4-1.png','/assets/images/TopSellingGrid-col4-2.png','/assets/images/TopSellingGrid-col4-3.png'],
]

export default function HomePage() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('tab_featured')
  const [heroSearch, setHeroSearch] = useState('')

  const { data: featured, isLoading: loadingFeatured } = useFeaturedProducts(10)
  const { data: deals } = useDailyDeals(4)
  const { data: bestSells } = useBestSells(4)
  const { data: categories = [] } = useCategories()

  const BEST_SELLS_TABS = ['tab_featured', 'tab_popular', 'tab_new_added']

  const HOME_BANNERS = [
    { img: '/assets/images/HomeCategory1.png', title: 'Everyday Fresh &\nClean with Our Products', bg: 'var(--banner1-bg)' },
    { img: '/assets/images/HomeCategory2.png', title: 'Make your Breakfast\nHealthy and Easy', bg: 'var(--banner2-bg)' },
    { img: '/assets/images/HomeCategory3.png', title: 'The best Organic\nProducts Online', bg: 'var(--banner3-bg)' },
  ]

  const FEATURES = [
    { icon: '/assets/icons/features1.svg', title: 'Best prices & offers', sub: 'Orders $50 or more' },
    { icon: '/assets/icons/features2.svg', title: 'Free delivery', sub: '24/7 amazing services' },
    { icon: '/assets/icons/features3.svg', title: 'Great daily deal', sub: 'When you sign up' },
    { icon: '/assets/icons/features4.svg', title: 'Wide assortment', sub: 'Mega Discounts' },
    { icon: '/assets/icons/features5.svg', title: 'Easy returns', sub: 'Within 30 days' },
  ]

  const TAG_KEYS = ['Shopping','Recipes','Kitchen','News','Food']

  function handleHeroSearch(e) {
    e.preventDefault()
    if (heroSearch.trim()) navigate(`/shop?search=${encodeURIComponent(heroSearch.trim())}`)
  }

  return (
    <div className="fade-in-up">

      {/* HERO */}
      <section style={{ background: 'var(--color-bg-soft)', padding: '3rem 0', position: 'relative', overflow: 'hidden', minHeight: '320px' }}>
        <div className="container-main" style={{ display: 'flex', alignItems: 'center', gap: '2rem', position: 'relative' }}>
          <div style={{ flex: 1, maxWidth: '520px' }}>
            <p style={{ color: 'var(--color-primary)', fontWeight: 700, fontSize: '0.9rem', marginBottom: '6px' }}>
              <u>100% Organic Vegetables</u>
            </p>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 900,
              color: 'var(--color-text)', lineHeight: 1.15, marginBottom: '1rem', whiteSpace: 'pre-line' }}>
              The best way to stuff your wallet.
            </h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>
              Fresh organic products delivered straight to your door. Shop smarter, eat healthier.
            </p>

            <form onSubmit={handleHeroSearch} style={{ display: 'flex', border: '1.5px solid var(--color-border)',
              borderRadius: '25px', overflow: 'hidden', background: 'var(--color-input-bg)', maxWidth: '400px' }}>
              <span style={{ padding: '0 1rem', display: 'flex', alignItems: 'center', color: 'var(--color-text-light)' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
                </svg>
              </span>
              <input type="text" placeholder="Your email address" value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                style={{ flex: 1, border: 'none', outline: 'none', fontSize: '0.875rem',
                  background: 'transparent', color: 'var(--color-text)' }} />
              <button type="submit" className="btn-secondary" style={{ borderRadius: '25px', margin: '4px' }}>
                ➤
              </button>
            </form>

            <div style={{ display: 'flex', gap: '8px', marginTop: '1.25rem', flexWrap: 'wrap' }}>
              {TAG_KEYS.map((tag) => (
                <Link key={tag} to={`/shop?search=${tag}`}
                  style={{ padding: '5px 16px', border: '1.5px solid var(--color-border)',
                    borderRadius: '20px', fontSize: '0.8rem', textDecoration: 'none',
                    color: 'var(--color-text-muted)', background: 'var(--color-card-bg)', transition: 'all 0.2s' }}>
                  {tag}
                </Link>
              ))}
            </div>
          </div>

          <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
            <img src="/assets/images/hero-main.png" alt="Fresh vegetables"
              style={{ maxHeight: '340px', maxWidth: '100%', objectFit: 'contain',
                filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.12))' }} />
          </div>
        </div>
      </section>

      {/* 3 BANNERS */}
      <section style={{ padding: '2.5rem 0' }}>
        <div className="container-main" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem' }}>
          {HOME_BANNERS.map(({ img, title, bg }) => (
            <div key={title} style={{ background: bg, borderRadius: 'var(--radius-lg)', padding: '1.5rem',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              overflow: 'hidden', position: 'relative', minHeight: '130px' }}>
              <div>
                <p style={{ fontWeight: 700, fontSize: '0.95rem', lineHeight: 1.4,
                  whiteSpace: 'pre-line', marginBottom: '0.75rem', maxWidth: '150px', color: 'var(--color-text)' }}>
                  {title}
                </p>
                <button className="btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.78rem' }}>
                  Shop Now
                </button>
              </div>
              <img src={img} alt="" style={{ height: '100px', objectFit: 'contain', flexShrink: 0 }} />
            </div>
          ))}
        </div>
      </section>

      {/* POPULAR PRODUCTS */}
      <section style={{ padding: '1rem 0 2.5rem' }}>
        <div className="container-main">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 className="section-title" style={{ marginBottom: 0 }}>Popular Products</h2>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <Link to="/shop" style={{ padding: '4px 14px', borderRadius: '20px', fontSize: '0.8rem',
                background: 'var(--color-primary)', color: '#fff', textDecoration: 'none', fontWeight: 600 }}>
                All
              </Link>
              {categories.slice(0, 6).map((cat) => (
                <Link key={cat.id} to={`/shop?category=${cat.slug}`}
                  style={{ padding: '4px 14px', borderRadius: '20px', fontSize: '0.8rem',
                    border: '1px solid var(--color-border)', color: 'var(--color-text-muted)',
                    textDecoration: 'none', transition: 'all 0.2s', background: 'var(--color-card-bg)' }}>
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          {loadingFeatured ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.25rem' }}>
              {Array.from({ length: 10 }).map((_, i) => <ProductCardSkeleton key={i} />)}
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.25rem' }}>
              {(featured ?? []).map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* DAILY BEST SELLS */}
      <section style={{ padding: '2rem 0', background: 'var(--color-bg-soft)' }}>
        <div className="container-main">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <h2 className="section-title" style={{ marginBottom: 0 }}>Daily Best Sells</h2>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {BEST_SELLS_TABS.map((tab) => {
                const labels = { tab_featured: 'Featured', tab_popular: 'Popular', tab_new_added: 'New added' }
                return (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer',
                    fontSize: '0.875rem', fontWeight: activeTab === tab ? 700 : 400,
                    color: activeTab === tab ? 'var(--color-primary)' : 'var(--color-text-muted)',
                    borderBottom: activeTab === tab ? '2px solid var(--color-primary)' : '2px solid transparent',
                    paddingBottom: '2px', transition: 'all 0.2s' }}>
                  {labels[tab]}
                </button>
              )})}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '1.5rem' }}>
            <div style={{ background: '#1a1a2e', borderRadius: 'var(--radius-lg)',
              overflow: 'hidden', position: 'relative', minHeight: '280px',
              display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '1.5rem' }}>
              <img src="/assets/images/DailyBestSells-img.png" alt=""
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }} />
              <div style={{ position: 'relative', zIndex: 1 }}>
                <h3 style={{ color: '#fff', fontSize: '1.3rem', fontWeight: 800, lineHeight: 1.3, marginBottom: '1rem' }}>
                  Bring nature into your home
                </h3>
                <button className="btn-primary" style={{ fontSize: '0.8rem' }}>Shop Now →</button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: '1rem' }}>
              {(bestSells ?? []).map((p) => (
                <div key={p.id} className="product-card" style={{ padding: 0 }}>
                  <img src={p.image_url || '/assets/images/hero-main.png'} alt={p.name}
                    style={{ height: '150px', width: '100%', objectFit: 'cover' }} />
                  
                  <div style={{ padding: '1rem' }}>
                    <p style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', marginBottom: '2px' }}>Hnala Foods</p>
                    <p style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '6px', lineHeight: 1.3,
                      overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', color: 'var(--color-text)' }}>
                      {p.name}
                    </p>
                    <Rating value={p.rating} />
                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center', margin: '6px 0' }}>
                      <span className="price-current">{formatPrice(p.price)}</span>
                      {p.old_price && <span className="price-old">{formatPrice(p.old_price)}</span>}
                    </div>
                    {p.sold && (
                      <p style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', marginBottom: '8px' }}>
                        Sold: {p.sold}/120
                      </p>
                    )}
                    <button className="btn-primary" style={{ padding: '0.4rem', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DEALS OF THE DAY */}
      <section style={{ padding: '2.5rem 0' }}>
        <div className="container-main">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <h2 className="section-title" style={{ marginBottom: 0 }}>Deals Of The Day</h2>
            <Link to="/shop" style={{ fontSize: '0.85rem', color: 'var(--color-primary)', textDecoration: 'none', fontWeight: 600 }}>
              All Deals →
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem' }}>
            {(deals ?? []).map((p, i) => {
              const dealImgs = [
                '/assets/images/DealsOfTheDay1.png','/assets/images/DealsOfTheDay2.png',
                '/assets/images/DealsOfTheDay3.png','/assets/images/DealsOfTheDay4.png',
              ]
              return (
                <div key={p.id} style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', position: 'relative', cursor: 'pointer' }}>
                  <img src={dealImgs[i] || p.image_url || ''} alt={p.name}
                    style={{ width: '100%', height: '200px', objectFit: 'cover', display: 'block' }} />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0,
                    background: 'var(--deal-overlay-bg)', padding: '0.75rem 1rem',
                    borderTop: '1px solid var(--color-border)' }}>
                    <p style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '2px',
                      overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical',
                      color: 'var(--color-text)' }}>
                      {p.name}
                    </p>
                    <p style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', marginBottom: '4px' }}>
                      By {p.brand ?? 'NestFood'}
                    </p>
                    <Rating value={p.rating} />
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '6px' }}>
                      <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                        <span className="price-current">{formatPrice(p.price)}</span>
                        {p.old_price && <span className="price-old">{formatPrice(p.old_price)}</span>}
                      </div>
                      <button className="btn-primary" style={{ padding: '0.4rem', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* TOP SELLING / TRENDING etc. */}
      <section style={{ padding: '2rem 0', background: 'var(--color-bg-soft)' }}>
        <div className="container-main">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem' }}>
            {TOP_SECTIONS_KEYS.map((key, si) => {
              const labels = { top_selling: 'Top Selling', trending_products: 'Trending Products', recently_added: 'Recently added', top_rated: 'Top Rated' }
              return (
              <div key={key}>
                <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '1rem',
                  paddingBottom: '0.5rem', borderBottom: '2px solid var(--color-border)', color: 'var(--color-text)' }}>
                  {labels[key]}
                </h3>
                {TOP_ITEM_NAMES.map((name, j) => (
                  <div key={j} style={{ display: 'flex', gap: '10px', alignItems: 'center',
                    padding: '0.6rem 0', borderBottom: j < 2 ? '1px solid var(--color-border)' : 'none' }}>
                    <img src={TOP_IMGS[si][j]} alt={name}
                      style={{ width: '52px', height: '52px', objectFit: 'contain',
                        borderRadius: 'var(--radius-sm)', background: 'var(--color-card-bg)', flexShrink: 0 }} />
                    <div>
                      <p style={{ fontSize: '0.8rem', fontWeight: 600, lineHeight: 1.3, marginBottom: '2px', color: 'var(--color-text)',
                        overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                        {name}
                      </p>
                      <Rating value={4} />
                      <p style={{ marginTop: '3px' }}>
                        <span className="price-current" style={{ fontSize: '0.85rem' }}>$32.85</span>
                        <span className="price-old" style={{ marginLeft: '5px' }}>$55.8</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )})}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section style={{ padding: '2.5rem 0' }}>
        <div className="container-main">
          <div style={{ background: 'var(--newsletter-bg)', borderRadius: 'var(--radius-xl)',
            padding: '2.5rem 3rem', display: 'flex', alignItems: 'center',
            justifyContent: 'space-between', gap: '2rem', overflow: 'hidden', position: 'relative' }}>
            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 800, lineHeight: 1.3, marginBottom: '0.5rem',
                color: 'var(--color-text)', whiteSpace: 'pre-line' }}>
                Stay home & get your daily
                needs from our shop
              </h2>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: '1.25rem' }}>
                Start Your Daily Shopping with{' '}
                <span style={{ color: 'var(--color-secondary)', fontWeight: 600 }}>Nest Mart</span>
              </p>
              <form style={{ display: 'flex', maxWidth: '340px', border: '1px solid var(--color-border)',
                borderRadius: '25px', overflow: 'hidden', background: 'var(--color-input-bg)' }}>
                <span style={{ padding: '0 0.875rem', display: 'flex', alignItems: 'center', color: 'var(--color-text-light)' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </span>
                <input type="email" placeholder="Your email address"
                  style={{ flex: 1, border: 'none', outline: 'none', fontSize: '0.82rem',
                    background: 'transparent', color: 'var(--color-text)' }} />
                <button type="submit" className="btn-primary" style={{ borderRadius: '25px', margin: '4px', fontSize: '0.8rem' }}>
                  ➤
                </button>
              </form>
            </div>
            <img src="/assets/images/NewsLetterBanner-img.png" alt="Delivery"
              style={{ height: '200px', objectFit: 'contain', flexShrink: 0 }} />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section style={{ padding: '1.5rem 0', borderTop: '1px solid var(--color-border)' }}>
        <div className="container-main">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem' }}>
            {FEATURES.map(({ icon, title, sub }) => (
              <div key={title} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img src={icon} alt="" width={40} height={40} style={{ flexShrink: 0 }} />
                <div>
                  <p style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--color-text)' }}>{title}</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
