import { useSearchParams, Link } from 'react-router-dom'
import { useBlogPosts, useRecentPosts } from '@/hooks/useCategories'
import { PageBanner } from '@/components/ui/PageBanner'
import { Pagination } from '@/components/ui/Pagination'
import { formatDate, truncate } from '@/utils/searchParams'

const BLOG_CATEGORIES = [
  { label: 'Milks & Dairies', count: 14 },
  { label: 'Sea Food', count: 14 },
  { label: 'Fresh Fruit', count: 14 },
  { label: 'Pet Foods', count: 41 },
  { label: 'Meat Food', count: 45 },
]

const POPULAR_TAGS = ['Vegetables', 'Juice', 'Meat Food', 'Cabbage', 'Organic Food', 'Juice']

const MOCK_POSTS = [
  {
    id: 1, slug: 'health-benefits-raw-food', title: 'Health Benefits of a Raw Food Diet',
    author: 'Admin', comments_count: 7, created_at: '2024-09-09',
    image_url: '/assets/images/blog-main-image.png', tags: ['Cabbage', 'Appetizer', 'Meat Food'],
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Unde molestiae nihil sunt reprehenderit natus, soluta officia iure enim repudiandae sit! Beatae distinctio doloribus ratione nostrum repellendunt dolore placeat saepe odio.',
  },
  {
    id: 2, slug: 'top-10-organic-fruits', title: '10 Tasty Organic Fruits to Choose This Season',
    author: 'Admin', comments_count: 3, created_at: '2024-09-03',
    image_url: '/assets/images/blog-image2.png', tags: ['Fruits', 'Organic', 'Health'],
    excerpt: 'Sed doloremque quasi odio nihil rerum laudantium magni veritatis sint! Assumenda non veniam corrupti quaerat, quos vel aliquid at nostrum repellendunt dolore placeat saepe odio.',
  },
  {
    id: 3, slug: 'fresh-vegetables-guide', title: 'Complete Guide to Buying Fresh Vegetables',
    author: 'Admin', comments_count: 5, created_at: '2024-08-20',
    image_url: '/assets/images/blog-image3.png', tags: ['Vegetables', 'Guide', 'Organic Food'],
    excerpt: 'Piaceat repellat rerum architecto odit salute quos odio distinctio nisi bilanditiis possimus quae. Iusto doloribus, est aliquam delectus qui velit ipsum tem exercitationem.',
  },
]

const MOCK_RECENT = [
  { id: 1, slug: 'health-benefits-raw-food', title: '10 Tasty Organic Fruits choose', image_url: '/assets/images/blog-main-image.png', created_at: '2024-09-03' },
]

export default function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const currentPage = Number(searchParams.get('page')) || 1

  const { data, isError } = useBlogPosts(currentPage, 5)
  const { data: recentRaw = [] } = useRecentPosts(3)

  // Use real data if available, otherwise use mocks
  const posts = (!isError && data?.data?.length) ? data.data : MOCK_POSTS
  const recent = recentRaw.length > 0 ? recentRaw : MOCK_RECENT
  const totalPages = data?.total_pages ?? 1

  function handlePageChange(page) {
    setSearchParams({ page: String(page) })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div>
      <PageBanner title="Our Blog" breadcrumbs={[{ label: 'Blog' }]} />

      <div className="container-main" style={{ padding: '2rem 1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '2rem', alignItems: 'flex-start' }}>

          <div>
            {posts.map((post) => (
              <article key={post.id} style={{ marginBottom: '2.5rem', paddingBottom: '2.5rem', borderBottom: '1px solid var(--color-border)' }}>
                {post.image_url && (
                  <Link to={`/blog/${post.slug}`}>
                    <img src={post.image_url} alt={post.title}
                      style={{ width: '100%', height: '260px', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: '1rem', display: 'block', transition: 'opacity 0.2s' }} />
                  </Link>
                )}
                <p style={{ fontSize: '0.78rem', color: 'var(--color-primary)', fontWeight: 600, marginBottom: '0.5rem' }}>
                  By {post.author}
                  <span style={{ color: 'var(--color-text-muted)', fontWeight: 400, marginLeft: '8px' }}>
                    / {post.comments_count} Comment
                  </span>
                  <span style={{ color: 'var(--color-text-muted)', fontWeight: 400, marginLeft: '8px' }}>
                    / Date — {formatDate(post.created_at)}
                  </span>
                </p>
                <Link to={`/blog/${post.slug}`} style={{ textDecoration: 'none' }}>
                  <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-text)', marginBottom: '0.75rem', lineHeight: 1.4, cursor: 'pointer', transition: 'color 0.2s' }}
                    onMouseEnter={(e) => e.target.style.color = 'var(--color-primary)'}
                    onMouseLeave={(e) => e.target.style.color = 'var(--color-text)'}>
                    {post.title}
                  </h2>
                </Link>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '0.75rem' }}>
                  {truncate(post.excerpt ?? post.content ?? '', 280)}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {post.tags?.slice(0, 3).map((tag) => (
                      <span key={tag} style={{ padding: '3px 10px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
            <Pagination totalPages={totalPages} currentPage={currentPage} onPageChange={handlePageChange} />
          </div>

          <aside style={{ position: 'sticky', top: '1.5rem' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                <input type="text" placeholder="Search here..."
                  style={{ flex: 1, padding: '0.55rem 0.875rem', border: 'none', outline: 'none', fontSize: '0.875rem' }} />
                <button style={{ padding: '0 0.875rem', background: 'var(--color-primary)', border: 'none', cursor: 'pointer', color: '#fff' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
                  </svg>
                </button>
              </div>
            </div>

            <div style={{ marginBottom: '1.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
              <h4 style={{ fontWeight: 700, marginBottom: '0.875rem', fontSize: '0.95rem' }}>Category</h4>
              {BLOG_CATEGORIES.map(({ label, count }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.45rem 0', borderBottom: '1px solid var(--color-border)', fontSize: '0.85rem' }}>
                  <a href="#" style={{ color: 'var(--color-text-muted)', textDecoration: 'none', transition: 'color 0.15s' }}
                    onMouseEnter={(e) => e.target.style.color = 'var(--color-primary)'}
                    onMouseLeave={(e) => e.target.style.color = 'var(--color-text-muted)'}>
                    {label}
                  </a>
                  <span style={{ color: 'var(--color-text-light)' }}>({count})</span>
                </div>
              ))}
            </div>

            <div style={{ marginBottom: '1.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
              <h4 style={{ fontWeight: 700, marginBottom: '0.875rem', fontSize: '0.95rem' }}>Recent Post</h4>
              {recent.map((post) => (
                <Link key={post.id} to={`/blog/${post.slug}`} style={{ display: 'flex', gap: '10px', marginBottom: '0.875rem', textDecoration: 'none' }}>
                  {post.image_url && (
                    <img src={post.image_url} alt={post.title}
                      style={{ width: '55px', height: '55px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', flexShrink: 0 }} />
                  )}
                  <div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '2px' }}>
                      {formatDate(post.created_at)}
                    </p>
                    <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-text)', lineHeight: 1.3 }}>
                      {post.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <div style={{ marginBottom: '1.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
              <h4 style={{ fontWeight: 700, marginBottom: '0.875rem', fontSize: '0.95rem' }}>Latest Gallery</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
                {['/assets/images/blog-main-image.png','/assets/images/blog-image2.png','/assets/images/blog-image3.png',
                  '/assets/images/DealsOfTheDay1.png','/assets/images/DealsOfTheDay2.png','/assets/images/DealsOfTheDay3.png',
                ].map((src, i) => (
                  <div key={i} style={{ height: '55px', borderRadius: '3px', overflow: 'hidden' }}>
                    <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                ))}
              </div>
            </div>

            <div style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
              <h4 style={{ fontWeight: 700, marginBottom: '0.875rem', fontSize: '0.95rem' }}>Popular Tags</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {POPULAR_TAGS.map((tag, i) => (
                  <a key={i} href="#" style={{ padding: '4px 10px', border: '1px solid var(--color-border)', borderRadius: '3px', fontSize: '0.78rem', color: 'var(--color-text-muted)', textDecoration: 'none', transition: 'all 0.2s' }}
                    onMouseEnter={(e) => { e.target.style.borderColor = 'var(--color-primary)'; e.target.style.color = 'var(--color-primary)' }}
                    onMouseLeave={(e) => { e.target.style.borderColor = 'var(--color-border)'; e.target.style.color = 'var(--color-text-muted)' }}>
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
