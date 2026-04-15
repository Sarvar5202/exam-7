// =====================================================
// CART ITEM — строка товара в таблице корзины
// =====================================================
import { Link } from 'react-router-dom'
import { useCartStore } from '@/store/cartStore'
import { formatPrice } from '@/utils/searchParams'
import type { CartItem as CartItemType } from '@/types'

interface CartItemProps {
  item: CartItemType
}

export function CartItemRow({ item }: CartItemProps) {
  const { removeItem, updateQuantity } = useCartStore()
  const { product, quantity } = item

  return (
    <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
      {/* Товар */}
      <td style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <img
          src={product.image_url || '/assets/images/hero-main.png'}
          alt={product.name}
          style={{ width: '48px', height: '48px', objectFit: 'contain', flexShrink: 0 }}
        />
        <Link
          to={`/products/${product.slug}`}
          style={{ color: 'var(--color-text)', textDecoration: 'none',
            fontWeight: 500, fontSize: '0.9rem' }}
          className="hover:text-red-500 transition-colors"
        >
          {product.name}
        </Link>
      </td>

      {/* Цена */}
      <td style={{ padding: '1rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
        {formatPrice(product.price)}
      </td>

      {/* Количество */}
      <td style={{ padding: '1rem' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center',
          border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)',
          overflow: 'hidden',
        }}>
          <button
            onClick={() => updateQuantity(product.id, quantity - 1)}
            style={{ width: '28px', height: '28px', border: 'none', background: '#f5f5f5',
              cursor: 'pointer', fontSize: '1rem', display: 'flex',
              alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}
          >
            −
          </button>
          <span style={{ padding: '0 0.75rem', fontSize: '0.875rem',
            minWidth: '32px', textAlign: 'center', fontWeight: 600 }}>
            {quantity}
          </span>
          <button
            onClick={() => updateQuantity(product.id, quantity + 1)}
            style={{ width: '28px', height: '28px', border: 'none', background: '#f5f5f5',
              cursor: 'pointer', fontSize: '1rem', display: 'flex',
              alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}
          >
            +
          </button>
        </div>
      </td>

      {/* Итого */}
      <td style={{ padding: '1rem', fontSize: '0.9rem', fontWeight: 600,
        color: 'var(--color-text)' }}>
        {formatPrice(product.price * quantity)}
      </td>

      {/* Удалить */}
      <td style={{ padding: '1rem' }}>
        <button
          onClick={() => removeItem(product.id)}
          title="Удалить из корзины"
          style={{ background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--color-text-muted)', padding: '4px',
            transition: 'color 0.2s' }}
          className="hover:text-red-500"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6l-1 14H6L5 6"/>
            <path d="M10 11v6M14 11v6"/>
            <path d="M9 6V4h6v2"/>
          </svg>
        </button>
      </td>
    </tr>
  )
}
