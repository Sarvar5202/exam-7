import { Link } from 'react-router-dom'
import { useState } from 'react'

export function Footer() {
  const [email, setEmail] = useState('')

  const COMPANY_LINKS = [
    { label: 'About Us',             to: '/about' },
    { label: 'Delivery Information', to: '/faq' },
    { label: 'Privacy Policy',       to: '/about' },
    { label: 'Terms & Conditions',   to: '/about' },
    { label: 'Contact Us',           to: '/faq' },
    { label: 'Support Center',       to: '/faq' },
  ]

  const CATEGORY_LINKS = [
    { label: 'Dairy & Bakery',      to: '/shop?category=dairy-bakery' },
    { label: 'Fruits & Vegetable',  to: '/shop?category=fruits-vegetables' },
    { label: 'Snack & Spice',       to: '/shop?category=snack-spice' },
    { label: 'Juice & Drinks',      to: '/shop?category=juice-drinks' },
    { label: 'Chicken & Meat',      to: '/shop?category=chicken-meat' },
    { label: 'Fast Food',           to: '/shop?category=fast-food' },
  ]

  const GALLERY_IMGS = [
    '/assets/icons/footer-image1.svg','/assets/icons/footer-image2.svg',
    '/assets/icons/footer-image3.svg','/assets/icons/footer-image4.svg',
    '/assets/icons/footer-image5.svg',
  ]

  function handleSubscribe(e) {
    e.preventDefault()
    setEmail('')
  }

  const linkStyle = { color: 'var(--color-text-muted)', textDecoration: 'none', fontSize: '0.875rem', lineHeight: '2', transition: 'color 0.2s', display: 'block' }
  const headingStyle = { fontSize: '1rem', fontWeight: 700, color: 'var(--color-text)', marginBottom: '1rem' }

  return (
    <footer style={{ background: 'var(--color-footer-bg)', marginTop: '3rem' }}>
      <div className="container-main" style={{ padding: '3rem 1.5rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1.4fr', gap: '2.5rem' }}>

          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', marginBottom: '0.75rem' }}>
              <img src="/assets/icons/logo-icon.svg" alt="Foodzy" width={36} />
              <div>
                <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--color-text)' }}>Foodzy</div>
                <div style={{ fontSize: '0.6rem', color: 'var(--color-text-muted)' }}>A Treasure of Tastes</div>
              </div>
            </Link>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '1rem' }}>
              FoodTrove is the biggest market of grocery products. Get your daily needs from our store.
            </p>
            {[
              { icon: '📍', text: '51 Green St Huntington ohalo beach ontario, NY 11746 KY 4783, USA.' },
              { icon: '✉️', text: 'example@email.com' },
              { icon: '📞', text: '+91 123 4567890' },
            ].map(({ icon, text }) => (
              <div key={text} style={{ display: 'flex', gap: '8px', marginBottom: '8px', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '0.85rem', flexShrink: 0 }}>{icon}</span>
                <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', lineHeight: 1.5 }}>{text}</span>
              </div>
            ))}
          </div>

          <div>
            <p style={headingStyle}>Company</p>
            <nav style={{ display: 'flex', flexDirection: 'column' }}>
              {COMPANY_LINKS.map((link) => (
                <Link key={link.label} to={link.to} style={linkStyle}
                  onMouseEnter={(e) => e.target.style.color = 'var(--color-primary)'}
                  onMouseLeave={(e) => e.target.style.color = 'var(--color-text-muted)'}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p style={headingStyle}>Category</p>
            <nav style={{ display: 'flex', flexDirection: 'column' }}>
              {CATEGORY_LINKS.map((link) => (
                <Link key={link.label} to={link.to} style={linkStyle}
                  onMouseEnter={(e) => e.target.style.color = 'var(--color-primary)'}
                  onMouseLeave={(e) => e.target.style.color = 'var(--color-text-muted)'}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p style={headingStyle}>Subscribe Our Newsletter</p>
            <form onSubmit={handleSubscribe} style={{ display: 'flex', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', overflow: 'hidden', marginBottom: '1rem' }}>
              <input type="email" placeholder="Search here..." value={email}
                onChange={(e) => setEmail(e.target.value)} required
                style={{ flex: 1, padding: '0.5rem 0.75rem', border: 'none', outline: 'none', fontSize: '0.82rem', background: 'var(--color-input-bg)', color: 'var(--color-text)' }} />
              <button type="submit" style={{ padding: '0.5rem 0.75rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-primary)' }}>➤</button>
            </form>

            <div style={{ display: 'flex', gap: '10px', marginBottom: '1rem' }}>
              {[
                { label: 'f', href: '#' }, { label: '𝕏', href: '#' },
                { label: '◉', href: '#' }, { label: 'in', href: '#' },
              ].map(({ label, href }) => (
                <a key={label} href={href} style={{ width: '32px', height: '32px', border: '1px solid var(--color-border)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.78rem', color: 'var(--color-text-muted)', textDecoration: 'none', transition: 'all 0.2s' }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.color = 'var(--color-primary)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.color = 'var(--color-text-muted)' }}>
                  {label}
                </a>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '4px' }}>
              {GALLERY_IMGS.map((img, i) => (
                <div key={i} style={{ height: '50px', borderRadius: '3px', overflow: 'hidden' }}>
                  <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ borderTop: '1px solid var(--color-border)', padding: '1rem 0', textAlign: 'center', fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
        © 2025{' '}
        <Link to="/" style={{ color: 'var(--color-primary)', textDecoration: 'none', fontWeight: 600 }}>Foodzy</Link>
        . All rights reserved.
      </div>
    </footer>
  )
}
