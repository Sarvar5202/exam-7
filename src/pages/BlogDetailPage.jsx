// =====================================================
// BLOG DETAIL PAGE — один пост блога с сайдбаром
// =====================================================
import { useParams, Link } from 'react-router-dom'
import { useBlogPost, useRecentPosts } from '@/hooks/useCategories'
import { PageBanner } from '@/components/ui/PageBanner'
import { PageLoader, ErrorMessage } from '@/components/ui/Spinner'
import { formatDate } from '@/utils/searchParams'

const POPULAR_TAGS = ['Cabbage', 'Appetizer', 'Meat Food']

export default function BlogDetailPage() {
  const { slug = '' } = useParams()
  const { data: post, isLoading, isError, error } = useBlogPost(slug)
  const { data: recent = [] } = useRecentPosts(3)

  if (isLoading) return <><PageBanner title="Blog" breadcrumbs={[{ label: 'Blog' }]} /><PageLoader /></>
  if (isError || !post) return (
    <><PageBanner title="Blog" breadcrumbs={[{ label: 'Blog' }]} />
      <div className="container-main" style={{ padding: '2rem' }}>
        <ErrorMessage message={error?.message ?? 'Пост не найден'} />
      </div>
    </>
  )

  return (
    <div>
      <PageBanner title="Blog Detail" breadcrumbs={[{ label: 'Blog', to: '/blog' }, { label: post.title }]} />

      <div className="container-main" style={{ padding: '2rem 1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '2rem', alignItems: 'flex-start' }}>

          {/* ---- Статья ---- */}
          <article>
            {/* Главное изображение */}
            {post.image_url && (
              <img src={post.image_url} alt={post.title}
                style={{ width: '100%', height: '320px', objectFit: 'cover',
                  borderRadius: 'var(--radius-md)', marginBottom: '1.25rem', display: 'block' }} />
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
            <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-text)',
              marginBottom: '1rem', lineHeight: 1.4 }}>
              {post.title}
            </h1>

            {/* Первый параграф (excerpt) */}
            {post.excerpt && (
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: 1.8, marginBottom: '1rem' }}>
                {post.excerpt}
              </p>
            )}

            {/* Двойной блок изображений (как в макете) */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <img src="/assets/images/blog-image2.png" alt=""
                  style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} />
                <p style={{ marginTop: '8px', display: 'flex', gap: '6px', fontSize: '0.82rem',
                  color: 'var(--color-text-muted)' }}>
                  <span style={{ color: 'var(--color-primary)' }}>●</span>
                  Lorem ipsum dolor consectetur adipiscing elit. Molestias, dalerum!
                </p>
              </div>
              <div>
                <img src="/assets/images/blog-image3.png" alt=""
                  style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} />
                <p style={{ marginTop: '8px', display: 'flex', gap: '6px', fontSize: '0.82rem',
                  color: 'var(--color-text-muted)' }}>
                  <span style={{ color: 'var(--color-primary)' }}>●</span>
                  Lorem ipsum dolor consectetur adipiscing elit. Molestias, dalerum!
                </p>
              </div>
            </div>

            {/* Основной контент */}
            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
              {post.content}
            </div>

            {/* Автор */}
            <p style={{ color: 'var(--color-primary)', fontWeight: 700, marginBottom: '1.5rem', fontSize: '0.9rem' }}>
              {post.author}
            </p>

            {/* Разделитель */}
            <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', marginBottom: '1.5rem' }} />

            {/* Тэги + соцсети */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div style={{ display: 'flex', gap: '6px' }}>
                {POPULAR_TAGS.map((tag) => (
                  <span key={tag} style={{ padding: '4px 12px', border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-sm)', fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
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

            {/* Пагинация предыдущий/следующий */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '2rem' }}>
              <Link to="/blog" className="btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.82rem' }}>
                ← Previous
              </Link>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <button style={{ width: '28px', height: '28px', borderRadius: 'var(--radius-sm)',
                  background: 'var(--color-primary)', color: '#fff', border: 'none',
                  cursor: 'pointer', fontWeight: 700, fontSize: '0.82rem' }}>1</button>
                <button style={{ width: '28px', height: '28px', borderRadius: 'var(--radius-sm)',
                  background: '#fff', color: 'var(--color-text)', border: '1px solid var(--color-border)',
                  cursor: 'pointer', fontSize: '0.82rem' }}>2</button>
                <button style={{ width: '28px', height: '28px', borderRadius: 'var(--radius-sm)',
                  background: '#fff', color: 'var(--color-text)', border: '1px solid var(--color-border)',
                  cursor: 'pointer', fontSize: '0.82rem' }}>3</button>
              </span>
              <Link to="/blog" className="btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.82rem' }}>
                Next →
              </Link>
            </div>
          </article>

          {/* ---- САЙДБАР (такой же как в BlogPage) ---- */}
          <aside style={{ position: 'sticky', top: '1.5rem' }}>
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

            <div style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.25rem', marginBottom: '1.5rem' }}>
              <h4 style={{ fontWeight: 700, marginBottom: '0.875rem', fontSize: '0.95rem' }}>Recent Post</h4>
              {recent.map((p) => (
                <Link key={p.id} to={`/blog/${p.slug}`} style={{ display: 'flex', gap: '10px',
                  marginBottom: '0.875rem', textDecoration: 'none' }}>
                  {p.image_url && (
                    <img src={p.image_url} alt={p.title}
                      style={{ width: '55px', height: '55px', objectFit: 'cover',
                        borderRadius: 'var(--radius-sm)', flexShrink: 0 }} />
                  )}
                  <div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '2px' }}>
                      {formatDate(p.created_at)}
                    </p>
                    <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-text)', lineHeight: 1.3 }}
                      className="line-clamp-2">{p.title}</p>
                  </div>
                </Link>
              ))}
            </div>

            <div style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
              <h4 style={{ fontWeight: 700, marginBottom: '0.875rem', fontSize: '0.95rem' }}>Popular Tags</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {POPULAR_TAGS.map((tag) => (
                  <a key={tag} href="#" style={{ padding: '4px 10px', border: '1px solid var(--color-border)',
                    borderRadius: '3px', fontSize: '0.78rem', color: 'var(--color-text-muted)',
                    textDecoration: 'none', transition: 'all 0.2s' }}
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
