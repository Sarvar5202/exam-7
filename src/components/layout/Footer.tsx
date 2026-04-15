// =====================================================
// FOOTER — подвал сайта
// =====================================================
import { Link } from 'react-router-dom'
import { useState } from 'react'

// Ссылки компании
const COMPANY_LINKS = [
  { label: 'About Us',             to: '/about' },
  { label: 'Delivery Information', to: '/delivery' },
  { label: 'Privacy Policy',       to: '/privacy' },
  { label: 'Terms & Conditions',   to: '/terms' },
  { label: 'Contact Us',           to: '/contact' },
  { label: 'Support Center',       to: '/support' },
]

// Ссылки категорий
const CATEGORY_LINKS = [
  { label: 'Dairy & Bakary',    to: '/shop?category=dairy-bakery' },
  { label: 'Fruits & Vegetable',to: '/shop?category=fruits-vegetables' },
  { label: 'Snack & Spice',     to: '/shop?category=snack-spice' },
  { label: 'Juice & Drinks',    to: '/shop?category=juice-drinks' },
  { label: 'Chicken & Meat',    to: '/shop?category=chicken-meat' },
  { label: 'Fast Food',         to: '/shop?category=fast-food' },
]

// Изображения для галереи в футере
const GALLERY_IMGS = [
  '/assets/icons/footer-image1.svg',
  '/assets/icons/footer-image2.svg',
  '/assets/icons/footer-image3.svg',
  '/assets/icons/footer-image4.svg',
  '/assets/icons/footer-image5.svg',
]

export function Footer() {
  const [email, setEmail] = useState('')

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault()
    // TODO: подключить к API рассылки
    setEmail('')
    alert('Вы подписались на рассылку!')
  }

  const linkStyle: React.CSSProperties = {
    color: 'var(--color-text-muted)',
    textDecoration: 'none',
    fontSize: '0.875rem',
    lineHeight: '2',
    transition: 'color 0.2s',
  }

  const headingStyle: React.CSSProperties = {
    fontSize: '1rem',
    fontWeight: 700,
    color: 'var(--color-text)',
    marginBottom: '1rem',
  }

  return (
    <footer style={{ background: '#f8f8f8', marginTop: '3rem' }}>
      {/* Основной контент */}
      <div className="container-main" style={{ padding: '3rem 1.5rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1.4fr', gap: '2.5rem' }}>

          {/* Колонка 1 — О магазине */}
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px',
              textDecoration: 'none', marginBottom: '0.75rem' }}>
              <img src="/assets/icons/logo-icon.svg" alt="Foodzy" width={36} />
              <div>
                <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--color-text)' }}>Foodzy</div>
                <div style={{ fontSize: '0.6rem', color: 'var(--color-text-muted)' }}>A Treasure of Tastes</div>
              </div>
            </Link>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '1rem' }}>
              FoodTrove is the biggest market of grocery products. Get your daily needs from our store.
            </p>

            {/* Контакты */}
            {[
              { icon: '/assets/icons/footer-location-icon.svg', text: '51 Green St Huntington ohalo beach ontario, NY 11746 KY 4783, USA.' },
              { icon: '/assets/icons/footer-text-icon.svg',     text: 'example@email.com' },
              { icon: '/assets/icons/footer-phone-icon.svg',    text: '+91 123 4567890' },
            ].map(({ icon, text }) => (
              <div key={text} style={{ display: 'flex', gap: '8px', marginBottom: '8px', alignItems: 'flex-start' }}>
                <img src={icon} alt="" width={16} style={{ marginTop: '2px', flexShrink: 0 }} />
                <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', lineHeight: 1.5 }}>{text}</span>
              </div>
            ))}
          </div>

          {/* Колонка 2 — Компания */}
          <div>
            <p style={headingStyle}>Company</p>
            <nav style={{ display: 'flex', flexDirection: 'column' }}>
              {COMPANY_LINKS.map((link) => (
                <Link key={link.to} to={link.to} style={linkStyle} className="hover:text-red-500">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Колонка 3 — Категории */}
          <div>
            <p style={headingStyle}>Category</p>
            <nav style={{ display: 'flex', flexDirection: 'column' }}>
              {CATEGORY_LINKS.map((link) => (
                <Link key={link.to} to={link.to} style={linkStyle} className="hover:text-red-500">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Колонка 4 — Подписка и соц. сети */}
          <div>
            <p style={headingStyle}>Subscribe Our Newsletter</p>
            <form onSubmit={handleSubscribe}
              style={{ display: 'flex', border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-sm)', overflow: 'hidden', marginBottom: '1rem' }}>
              <input
                type="email"
                placeholder="Search here..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ flex: 1, padding: '0.5rem 0.75rem', border: 'none', outline: 'none',
                  fontSize: '0.82rem', background: '#fff' }}
              />
              <button type="submit"
                style={{ padding: '0.5rem 0.75rem', background: 'none', border: 'none',
                  cursor: 'pointer', color: 'var(--color-primary)' }}>
                ➤
              </button>
            </form>

            {/* Социальные сети */}
            <div style={{ display: 'flex', gap: '10px', marginBottom: '1rem' }}>
              {[
                { src: '/assets/icons/facebook.svg',     href: '#', alt: 'Facebook' },
                { src: '/assets/icons/x.svg',            href: '#', alt: 'X' },
                { src: '/assets/icons/instagram.svg',    href: '#', alt: 'Instagram' },
                { src: '/assets/icons/linkedin-icon.svg',href: '#', alt: 'LinkedIn' },
              ].map(({ src, href, alt }) => (
                <a key={alt} href={href}
                  style={{ width: '32px', height: '32px', border: '1px solid var(--color-border)',
                    borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'border-color 0.2s' }}
                  className="hover:border-red-400">
                  <img src={src} alt={alt} width={14} />
                </a>
              ))}
            </div>

            {/* Галерея */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '4px' }}>
              {GALLERY_IMGS.map((img, i) => (
                <div key={i} style={{ height: '50px', borderRadius: '3px', overflow: 'hidden' }}>
                  <img src={img} alt={`Gallery ${i + 1}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div style={{ borderTop: '1px solid var(--color-border)', padding: '1rem 0',
        textAlign: 'center', fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
        © 2025{' '}
        <Link to="/" style={{ color: 'var(--color-primary)', textDecoration: 'none', fontWeight: 600 }}>
          Foodzy
        </Link>
        . All rights reserved.
      </div>
    </footer>
  )
}
