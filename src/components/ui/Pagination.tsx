// =====================================================
// PAGINATION — компонент пагинации
// Использует URL searchParams для хранения текущей страницы
// =====================================================
import { useSearchParams } from 'react-router-dom'
import { buildSearchParams } from '@/utils/searchParams'

interface PaginationProps {
  totalPages: number
  currentPage: number
}

export function Pagination({ totalPages, currentPage }: PaginationProps) {
  const [searchParams, setSearchParams] = useSearchParams()

  if (totalPages <= 1) return null

  // Генерируем массив страниц с "..." для длинных списков
  function getPages(): (number | '...')[] {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1)
    const pages: (number | '...')[] = [1]
    if (currentPage > 3) pages.push('...')
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
      pages.push(i)
    }
    if (currentPage < totalPages - 2) pages.push('...')
    pages.push(totalPages)
    return pages
  }

  function goToPage(page: number) {
    setSearchParams(buildSearchParams(searchParams, { page }))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="flex items-center justify-center gap-1 mt-8">
      {/* Кнопка Previous */}
      <button
        onClick={() => goToPage(currentPage - 1)}
        disabled={currentPage === 1}
        style={{
          padding: '0.4rem 0.9rem',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--color-border)',
          fontSize: '0.85rem',
          cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
          opacity: currentPage === 1 ? 0.4 : 1,
          background: '#fff',
          color: 'var(--color-text)',
          transition: 'all 0.2s',
        }}
      >
        Previous
      </button>

      {/* Номера страниц */}
      {getPages().map((page, i) =>
        page === '...' ? (
          <span key={`dots-${i}`} style={{ padding: '0 0.25rem', color: 'var(--color-text-light)' }}>
            ...
          </span>
        ) : (
          <button
            key={page}
            onClick={() => goToPage(page as number)}
            style={{
              width: '2rem',
              height: '2rem',
              borderRadius: 'var(--radius-sm)',
              border: currentPage === page ? 'none' : '1px solid var(--color-border)',
              background: currentPage === page ? 'var(--color-primary)' : '#fff',
              color: currentPage === page ? '#fff' : 'var(--color-text)',
              fontWeight: currentPage === page ? '700' : '400',
              fontSize: '0.85rem',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            {page}
          </button>
        )
      )}

      {/* Кнопка Next */}
      <button
        onClick={() => goToPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        style={{
          padding: '0.4rem 0.9rem',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--color-border)',
          fontSize: '0.85rem',
          cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
          opacity: currentPage === totalPages ? 0.4 : 1,
          background: '#fff',
          color: 'var(--color-text)',
          transition: 'all 0.2s',
        }}
      >
        Next
      </button>
    </div>
  )
}
