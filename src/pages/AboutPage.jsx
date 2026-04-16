import { PageBanner } from '@/components/ui/PageBanner'

export default function AboutPage() {
  const STATS = [{ value: '0.1k', label: 'Vendors' }, { value: '23k', label: 'Customers' }, { value: '2k', label: 'Products' }]
  const FEATURES = [
    { title: 'Product Packing', desc: 'We carefully pack every order to ensure freshness and safe delivery.' },
    { title: '24X7 Support', desc: 'Our support team is available around the clock to help you.' },
    { title: 'Delivery in 5 Days', desc: 'Fast, reliable delivery to your doorstep within 5 business days.' },
    { title: 'Payment Secure', desc: 'Your payment information is always safe and encrypted.' },
  ]
  return (
    <div>
      <PageBanner title="About Us" breadcrumbs={[{ label: 'About Us' }]} />
      <div className="container-main" style={{ padding: '3rem 1.5rem' }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '1rem' }}>About The Carrot</h2>
        <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.8, marginBottom: '1rem', maxWidth: '700px' }}>
          We are the biggest market of grocery products. Get your daily needs from our store and enjoy fresh, organic products delivered straight to your door.
        </p>
        <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.8, marginBottom: '2rem', maxWidth: '700px' }}>
          Our mission is to bring you the finest selection of organic vegetables, fresh fruits, and quality groceries at competitive prices. We believe everyone deserves access to healthy, nutritious food.
        </p>
        <div style={{ display: 'flex', gap: '2rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
          {STATS.map(({ value, label }) => (
            <div key={label} style={{ textAlign: 'center', padding: '1.5rem 2.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--color-primary)' }}>{value}</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>{label}</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.5rem' }}>
          {FEATURES.map(({ title, desc }) => (
            <div key={title} style={{ padding: '1.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
              <h4 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>{title}</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
