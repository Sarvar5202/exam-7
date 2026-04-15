// =====================================================
// HEADER — шапка сайта
// Топ-бар с телефоном + основная навигация
// =====================================================
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCartStore } from '@/store/cartStore'
import { useUiStore } from '@/store/uiStore'
import { useCategories } from '@/hooks/useCategories'

// Основные пункты меню
const NAV_ITEMS = [
  { label: 'Home',     to: '/' },
  { label: 'Category', to: '/shop', hasDropdown: true },
  { label: 'Products', to: '/shop', hasDropdown: true },
  { label: 'Pages',    to: '/faq',  hasDropdown: true },
  { label: 'Blog',     to: '/blog', hasDropdown: true },
  { label: 'Elements', to: '/',     hasDropdown: true },
]

export function Header() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [isCatOpen, setIsCatOpen] = useState(false)

  const totalItems = useCartStore((s) => s.getTotalItems())
  const { isMobileMenuOpen, setMobileMenuOpen } = useUiStore()
  const { data: categories = [] } = useCategories()

  // Отправить поиск
  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (search.trim()) {
      navigate(`/shop?search=${encodeURIComponent(search.trim())}`)
    }
  }

  return (
    <header style={{ background: 'var(--color-header-bg)', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
      {/* ---- Топ-бар ---- */}
      <div style={{ background: '#1a1a1a', color: '#ccc', padding: '0.4rem 0', fontSize: '0.8rem' }}>
        <div className="container-main" style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <a href="tel:+12345677890"
            style={{ display: 'flex', alignItems: 'center', gap: '6px',
              color: '#ccc', textDecoration: 'none' }}>
            <img src="/assets/icons/phone.svg" alt="" width={14} height={14} />
            +123 (456) (7890)
          </a>
        </div>
      </div>

      {/* ---- Основной хедер ---- */}
      <div className="container-main" style={{
        display: 'flex', alignItems: 'center', gap: '1.5rem',
        padding: '0.75rem 1.5rem', flexWrap: 'wrap',
      }}>
        {/* Бургер (мобильный) */}
        <button
          onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
          style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
          className="md:hidden"
          aria-label="Меню"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        {/* Логотип */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', flexShrink: 0 }}>
          <img src="/assets/icons/logo-icon.svg" alt="Foodzy" width={40} height={40} />
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--color-text)', letterSpacing: '-0.02em' }}>
              Foodzy
            </div>
            <div style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)' }}>A Treasure of Tastes</div>
          </div>
        </Link>

        {/* Поиск */}
        <form onSubmit={handleSearch} style={{
          flex: 1, display: 'flex', minWidth: '240px',
          border: '1.5px solid var(--color-border)', borderRadius: 'var(--radius-sm)', overflow: 'hidden',
        }}>
          <input
            type="text"
            placeholder="Search for items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: 1, padding: '0.5rem 0.875rem', border: 'none', outline: 'none',
              fontSize: '0.875rem', color: 'var(--color-text)',
            }}
          />

          {/* Выпадающий список категорий */}
          <div style={{ position: 'relative', borderLeft: '1px solid var(--color-border)' }}>
            <button
              type="button"
              onClick={() => setIsCatOpen(!isCatOpen)}
              style={{
                padding: '0.5rem 0.75rem', background: '#f5f5f5', border: 'none',
                cursor: 'pointer', fontSize: '0.78rem', color: 'var(--color-text-muted)',
                display: 'flex', alignItems: 'center', gap: '4px', height: '100%',
                whiteSpace: 'nowrap',
              }}
            >
              {selectedCategory}
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>
            {isCatOpen && (
              <div style={{
                position: 'absolute', top: '100%', right: 0, zIndex: 100,
                background: '#fff', border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-sm)', minWidth: '160px',
                boxShadow: 'var(--shadow-card)',
              }}>
                <button
                  type="button"
                  onClick={() => { setSelectedCategory('All Categories'); setIsCatOpen(false) }}
                  style={{ display: 'block', width: '100%', padding: '0.5rem 1rem',
                    textAlign: 'left', border: 'none', background: 'none',
                    fontSize: '0.82rem', cursor: 'pointer', color: 'var(--color-text)' }}
                  className="hover:bg-gray-50"
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => { setSelectedCategory(cat.name); setIsCatOpen(false) }}
                    style={{ display: 'block', width: '100%', padding: '0.5rem 1rem',
                      textAlign: 'left', border: 'none', background: 'none',
                      fontSize: '0.82rem', cursor: 'pointer', color: 'var(--color-text)' }}
                    className="hover:bg-gray-50"
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Кнопка поиска */}
          <button type="submit"
            style={{ padding: '0 1rem', background: 'var(--color-primary)', border: 'none',
              cursor: 'pointer', color: '#fff', display: 'flex', alignItems: 'center' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
            </svg>
          </button>
        </form>

        {/* Правые иконки */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexShrink: 0 }}>
          {/* Аккаунт */}
          <button style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'none',
            border: 'none', cursor: 'pointer', fontSize: '0.82rem', color: 'var(--color-text)' }}>
            <img src="/assets/icons/user.svg" alt="" width={18} />
            Account
          </button>

          {/* Вишлист */}
          <Link to="/wishlist" style={{ display: 'flex', alignItems: 'center', gap: '5px',
            textDecoration: 'none', fontSize: '0.82rem', color: 'var(--color-text)' }}>
            <img src="/assets/icons/wishlist-icon.svg" alt="" width={18} />
            Wishlist
          </Link>

          {/* Корзина */}
          <Link to="/cart" style={{ display: 'flex', alignItems: 'center', gap: '5px',
            textDecoration: 'none', fontSize: '0.82rem', color: 'var(--color-text)',
            position: 'relative' }}>
            <div style={{ position: 'relative' }}>
              <img src="/assets/icons/cart.svg" alt="" width={20} />
              {/* Счётчик товаров */}
              {totalItems > 0 && (
                <span style={{
                  position: 'absolute', top: '-7px', right: '-8px',
                  background: 'var(--color-primary)', color: '#fff',
                  borderRadius: '50%', width: '16px', height: '16px',
                  fontSize: '0.65rem', fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </div>
            Cart
          </Link>
        </div>
      </div>

      {/* ---- Навигация ---- */}
      <nav style={{ borderTop: '1px solid var(--color-border)' }}>
        <div className="container-main" style={{
          display: 'flex', alignItems: 'center', gap: '0.25rem', padding: '0 1.5rem',
        }}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              style={{
                padding: '0.7rem 0.875rem', fontSize: '0.875rem', fontWeight: 500,
                color: 'var(--color-text)', textDecoration: 'none',
                display: 'flex', alignItems: 'center', gap: '3px',
                transition: 'color 0.2s', whiteSpace: 'nowrap',
              }}
              className="hover:text-red-500"
            >
              {item.label}
              {item.hasDropdown && (
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              )}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}
