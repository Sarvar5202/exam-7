// =====================================================
// RATING — компонент звёздного рейтинга
// =====================================================
import { getStars } from '@/utils/searchParams'

interface RatingProps {
  value: number          // 1-5, может быть дробным
  count?: number         // количество отзывов
  size?: 'sm' | 'md'
}

export function Rating({ value, count, size = 'sm' }: RatingProps) {
  const stars = getStars(value)
  const fontSize = size === 'sm' ? 'text-xs' : 'text-sm'

  return (
    <div className="flex items-center gap-1">
      <div className={`stars ${fontSize}`}>
        {stars.map((type, i) => (
          <span key={i}>
            {type === 'full'  && '★'}
            {type === 'half'  && '⯨'}
            {type === 'empty' && '☆'}
          </span>
        ))}
      </div>
      {count !== undefined && (
        <span style={{ color: 'var(--color-text-light)', fontSize: '0.75rem' }}>
          ({count})
        </span>
      )}
    </div>
  )
}
