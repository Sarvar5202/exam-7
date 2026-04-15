import { getStars } from '@/utils/searchParams'

export function Rating({ value, count, size = 'sm' }) {
  const stars = getStars(value)
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
      <div className="stars" style={{ fontSize: size === 'sm' ? '0.75rem' : '0.875rem' }}>
        {stars.map((type, i) => (
          <span key={i}>
            {type === 'full' && '★'}
            {type === 'half' && '⯨'}
            {type === 'empty' && '☆'}
          </span>
        ))}
      </div>
      {count !== undefined && (
        <span style={{ color: 'var(--color-text-light)', fontSize: '0.75rem' }}>({count})</span>
      )}
    </div>
  )
}
