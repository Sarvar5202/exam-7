import { useSearchParams } from 'react-router-dom'
import { useProducts } from '@/hooks/useProducts'
import { ProductGrid } from '@/components/product/ProductGrid'
import { ProductFilters } from '@/components/product/ProductFilters'
import { Pagination } from '@/components/ui/Pagination'
import { PageBanner } from '@/components/ui/PageBanner'
import { ErrorMessage } from '@/components/ui/Spinner'
import { parseSearchParams, buildSearchParams } from '@/utils/searchParams'

const SORT_OPTIONS = [
  { value: 'featured',   label: 'Featured' },
  { value: 'newest',     label: 'Newest' },
  { value: 'price_asc',  label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Top Rated' },
]

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const params = parseSearchParams(searchParams)
  const currentView = searchParams.get('view') || 'grid'
  const { data, isLoading, isError, error } = useProducts(params)

  function handleSortChange(e) {
    setSearchParams(buildSearchParams(searchParams, { sort: e.target.value }))
  }

  function toggleView(view) {
    setSearchParams(buildSearchParams(searchParams, { view }))
  }

  function handlePageChange(page) {
    setSearchParams(buildSearchParams(searchParams, { page }))
  }

  const total = data?.total ?? 0
  const totalPages = data?.total_pages ?? 1
  const currentPage = params.page ?? 1

  return (
    <div>
      <PageBanner title="Shop" breadcrumbs={[{ label: "Shop" }]} />

      <div className="container-main" style={{ padding: '2rem 1.5rem' }}>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
          <ProductFilters />

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              marginBottom: '1.25rem', padding: '0.6rem 1rem',
              border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)',
              background: 'var(--color-bg-soft)', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                <button onClick={() => toggleView('grid')}
                  style={{ background: currentView === 'grid' ? 'var(--color-primary)' : 'var(--color-card-bg)',
                    border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)',
                    padding: '5px 7px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                  <img src="/assets/icons/product-list-menu1.svg" alt="Grid" width={16}
                    style={{ filter: currentView === 'grid' ? 'brightness(10)' : 'none' }} />
                </button>
                <button onClick={() => toggleView('list')}
                  style={{ background: currentView === 'list' ? 'var(--color-primary)' : 'var(--color-card-bg)',
                    border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)',
                    padding: '5px 7px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                  <img src="/assets/icons/product-list-menu2.svg" alt="List" width={16}
                    style={{ filter: currentView === 'list' ? 'brightness(10)' : 'none' }} />
                </button>
                {!isLoading && (
                  <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginLeft: '8px' }}>
                    <strong style={{ color: 'var(--color-text)' }}>{total}</strong> items found
                  </span>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>Sort By:</span>
                <select value={params.sort ?? 'featured'} onChange={handleSortChange}
                  style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)',
                    padding: '4px 8px', fontSize: '0.82rem', outline: 'none',
                    color: 'var(--color-text)', cursor: 'pointer', background: 'var(--color-input-bg)' }}>
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {isError && <ErrorMessage message={error?.message} />}

            <ProductGrid products={data?.data ?? []} view={currentView}
              isLoading={isLoading} skeletonCount={params.limit ?? 12} />

            <Pagination totalPages={totalPages} currentPage={currentPage} onPageChange={handlePageChange} />
          </div>
        </div>
      </div>
    </div>
  )
}
