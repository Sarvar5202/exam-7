// =====================================================
// BLOG PAGE — список статей с сайдбаром
// =====================================================
import { useSearchParams, Link } from 'react-router-dom'
import { useBlogPosts, useRecentPosts } from '@/hooks/useCategories'
import { PageBanner } from '@/components/ui/PageBanner'
import { Pagination } from '@/components/ui/Pagination'
import { PageLoader, ErrorMessage } from '@/components/ui/Spinner'
import { formatDate, truncate } from '@/utils/searchParams'

const BLOG_CATEGORIES = [
  { label: 'Milks & Dairies', count: 14 },
  { label: 'Sea Food',        count: 14 },
  { label: 'Fresh Fruit',     count: 14 },
  { label: 'Pet Foods',       count: 41 },
  { label: 'Meat Food',       count: 45 },
]

const POPULAR_TAGS = ['Vegetables', 'Juice', 'Meet Food', 'Cabbbage', 'Organic Food', 'Juice']

export default function BlogPage() {
  const [searchParams] = useSearchParams()
  const currentPage = Number(searchParams.get('page')) || 1

  const { data, isLoading, isError, error } = useBlogPosts(currentPage, 5)
  const { data: recent = [] } = useRecentPosts(3)

  return (
    <div>
      <PageBanner title="Our Blog" breadcrumbs={[{ label: 'Blog' }]} />

      <div className="container-main" style={{ padding: '2rem 1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '2rem', alignItems: 'flex-start' }}>

          {/* ---- Основной контент ---- */}
          <div>
            {isLoading && <PageLoader />}
            {isError && <ErrorMessage message={error?.message} />}

            {data?.data.map((post) => (
              <article key={post.id} style={{
                marginBottom: '2.5rem',
                paddingBottom: '2.5rem',
                borderBottom: '1px solid var(--color-border)',
              }}>
                {/* Изображение */}
                {post.image_url && (
                  <Link to={`/blog/${post.slug}`}>
                    <img src={post.image_url} alt={post.title}
                      style={{ width: '100%', height: '260px', objectFit: 'cover',
                        borderRadius: 'var(--radius-md)', marginBottom: '1rem', display: 'block' }} />
                  </Link>
                )}

                {/* Мета */}
                <p style={{ fontSize: '0.78rem', color: 'var(--color-primary)', fontWeight: 600, marginBottom: '0.5rem' }}>
                  By {post.author}
                  <span style={{ color: 'var(--color-text-muted)', fontWeight: 400, marginLeft: '8px' }}>
                    / {post.comments_count} Comment
                  </span>
                  <span style={{ color: 'var(--color-text-muted)', fontWeight: 400, marginLeft: '8px' }}>
                    / Date — {formatDate(post.created_at)}
                  </span>
                </p>

                {/* Заголовок */}
                <Link to={`/blog/${post.slug}`} style={{ textDecoration: 'none' }}>
                  <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-text)',
                    marginBottom: '0.75rem', lineHeight: 1.4 }}
                    className="hover:text-red-500 transition-colors cursor-pointer">
                    {post.title}
                  </h2>
                </Link>

                {/* Контент */}
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '0.75rem' }}>
                  {truncate(post.excerpt ?? post.content, 280)}
                </p>

                {/* Тэги и социальные иконки */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {post.tags?.slice(0, 3).map((tag) => (
                      <span key={tag} style={{
                        padding: '3px 10px', border: '1px solid var(--color-border)',
                        borderRadius: 'var(--radius-sm)', fontSize: '0.75rem',
                        color: 'var(--color-text-muted)',
                      }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {['/assets/icons/facebook.svg', '/assets/icons/x.svg',
                      '/assets/icons/instagram.svg', '/assets/icons/linkedin-icon.svg'].map((src, i) => (
                      <a key={i} href="#" style={{ opacity: 0.5, transition: 'opacity 0.2s' }}
                        className="hover:opacity-100">
                        <img src={src} alt="" width={15} />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}

            {/* Пагинация */}
            <Pagination
              totalPages={data?.total_pages ?? 1}
              currentPage={currentPage}
            />
          </div>

          {/* ---- САЙДБАР ---- */}
          <aside style={{ position: 'sticky', top: '1.5rem' }}>
            {/* Поиск */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                <input type="text" placeholder="Search here..."
                  style={{ flex: 1, padding: '0.55rem 0.875rem', border: 'none',
                    outline: 'none', fontSize: '0.875rem' }} />
                <button style={{ padding: '0 0.875rem', background: 'var(--color-primary)',
                  border: 'none', cursor: 'pointer', color: '#fff' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* Категории */}
            <div style={{ marginBottom: '1.5rem', border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
              <h4 style={{ fontWeight: 700, marginBottom: '0.875rem', fontSize: '0.95rem' }}>Category</h4>
              {BLOG_CATEGORIES.map(({ label, count }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between',
                  padding: '0.45rem 0', borderBottom: '1px solid var(--color-border)',
                  fontSize: '0.85rem' }}>
                  <a href="#" style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }}
                    className="hover:text-red-500">{label}</a>
                  <span style={{ color: 'var(--color-text-light)' }}>({count})</span>
                </div>
              ))}
            </div>

            {/* Recent Posts */}
            <div style={{ marginBottom: '1.5rem', border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
              <h4 style={{ fontWeight: 700, marginBottom: '0.875rem', fontSize: '0.95rem' }}>Recent Post</h4>
              {recent.map((post) => (
                <Link key={post.id} to={`/blog/${post.slug}`} style={{ display: 'flex', gap: '10px',
                  marginBottom: '0.875rem', textDecoration: 'none' }}>
                  {post.image_url && (
                    <img src={post.image_url} alt={post.title}
                      style={{ width: '55px', height: '55px', objectFit: 'cover',
                        borderRadius: 'var(--radius-sm)', flexShrink: 0 }} />
                  )}
                  <div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '2px' }}>
                      {formatDate(post.created_at)}
                    </p>
                    <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-text)', lineHeight: 1.3 }}
                      className="line-clamp-2">
                      {post.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Latest Gallery */}
            <div style={{ marginBottom: '1.5rem', border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
              <h4 style={{ fontWeight: 700, marginBottom: '0.875rem', fontSize: '0.95rem' }}>Latest Gallery</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
                {[
                  '/assets/images/blog-main-image.png',
                  '/assets/images/blog-image2.png',
                  '/assets/images/blog-image3.png',
                  '/assets/images/DealsOfTheDay1.png',
                  '/assets/images/DealsOfTheDay2.png',
                  '/assets/images/DealsOfTheDay3.png',
                ].map((src, i) => (
                  <div key={i} style={{ height: '55px', borderRadius: '3px', overflow: 'hidden' }}>
                    <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                ))}
              </div>
            </div>

            {/* Popular Tags */}
            <div style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
              <h4 style={{ fontWeight: 700, marginBottom: '0.875rem', fontSize: '0.95rem' }}>Popular Tags</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {POPULAR_TAGS.map((tag, i) => (
                  <a key={i} href="#" style={{
                    padding: '4px 10px', border: '1px solid var(--color-border)',
                    borderRadius: '3px', fontSize: '0.78rem', color: 'var(--color-text-muted)',
                    textDecoration: 'none', transition: 'all 0.2s',
                  }}
                    className="hover:border-red-400 hover:text-red-500">
                    {tag}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
