export function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null
  return (
    <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginTop: '2rem' }}>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button key={page} onClick={() => onPageChange(page)}
          style={{
            width: '36px', height: '36px', borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--color-border)', background: page === currentPage ? 'var(--color-primary)' : 'var(--color-card-bg)',
            color: page === currentPage ? '#fff' : 'var(--color-text)', cursor: 'pointer', fontWeight: 600,
          }}>
          {page}
        </button>
      ))}
    </div>
  )
}
