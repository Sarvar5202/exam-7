// =====================================================
// SPINNER & SKELETON — компоненты загрузки
// =====================================================

// Спиннер для кнопок и оверлеев
export function Spinner({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      style={{ animation: 'spin 0.7s linear infinite' }}
    >
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  )
}

// Скелетон для карточки товара
export function ProductCardSkeleton() {
  return (
    <div style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
      <div className="skeleton" style={{ height: '200px' }} />
      <div style={{ padding: '1rem' }}>
        <div className="skeleton" style={{ height: '12px', width: '60%', marginBottom: '8px' }} />
        <div className="skeleton" style={{ height: '16px', width: '90%', marginBottom: '6px' }} />
        <div className="skeleton" style={{ height: '14px', width: '70%', marginBottom: '12px' }} />
        <div className="skeleton" style={{ height: '14px', width: '40%' }} />
      </div>
    </div>
  )
}

// Скелетон для строки товара в корзине
export function CartRowSkeleton() {
  return (
    <tr>
      {[140, 80, 100, 80, 40].map((w, i) => (
        <td key={i} style={{ padding: '1rem' }}>
          <div className="skeleton" style={{ height: '16px', width: `${w}px` }} />
        </td>
      ))}
    </tr>
  )
}

// Полностраничный loader
export function PageLoader() {
  return (
    <div
      style={{
        minHeight: '50vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--color-primary)',
      }}
    >
      <Spinner size={40} />
    </div>
  )
}

// Сообщение об ошибке
export function ErrorMessage({ message }: { message: string }) {
  return (
    <div
      style={{
        padding: '2rem',
        textAlign: 'center',
        color: 'var(--color-primary)',
        border: '1px solid #fddcda',
        borderRadius: 'var(--radius-md)',
        background: '#fff5f5',
        margin: '2rem 0',
      }}
    >
      <p style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Что-то пошло не так</p>
      <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>{message}</p>
    </div>
  )
}
