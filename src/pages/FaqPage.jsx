import { useState } from 'react'
import { useFaqItems } from '@/hooks/useCategories'
import { PageBanner } from '@/components/ui/PageBanner'
import { PageLoader, ErrorMessage } from '@/components/ui/Spinner'

export default function FaqPage() {
  const { data: faqs = [], isLoading, isError, error } = useFaqItems()
  const [openId, setOpenId] = useState(null)

  function toggleItem(id) {
    setOpenId((prev) => (prev === id ? null : id))
  }

  const DEFAULT_FAQS = [
    { id: 1, question: "How to place an order?", answer: "To place an order, browse our shop, add items to your cart, and proceed to checkout by following the on-screen instructions." },
    { id: 2, question: "What is the return policy?", answer: "We accept returns within 30 days of purchase for unused products in their original packaging. Please contact our support team for details." },
    { id: 3, question: "How long does shipping take?", answer: "Shipping usually takes 3-5 business days depending on your location. We offer expedited shipping for an additional fee." },
    { id: 4, question: "Can I cancel my subscription?", answer: "Yes, you can cancel your newsletter subscription at any time by clicking the unsubscribe link in our emails." },
    { id: 5, question: "Do you offer international shipping?", answer: "Currently, we ship to most major countries. You can check the shipping availability during the checkout process." },
  ]

  const displayFaqs = faqs.length > 0 ? faqs : DEFAULT_FAQS

  return (
    <div>
      <PageBanner title="FAQ" breadcrumbs={[{ label: "FAQ" }]} />

      {/* About section */}
      <section style={{ padding: '3rem 0', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container-main" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--color-text)' }}>
              About Our Store
            </h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.8, marginBottom: '0.875rem' }}>
              We provide the best quality products for our customers. Our store has been serving the community for over 10 years, offering a wide range of organic and fresh goods.
            </p>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.8, marginBottom: '0.875rem' }}>
              Our mission is to bring fresh, healthy food to every household. We work directly with local farmers to ensure the highest standards of quality and sustainability.
            </p>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
              Thank you for choosing us for your daily needs. We are committed to providing you with the best shopping experience possible.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem',
              padding: '1.25rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
              {[
                { value: '0.1k', label: 'Vendors' },
                { value: '23k',  label: 'Customers' },
                { value: '2k',   label: 'Products' },
              ].map(({ value, label }) => (
                <div key={label} style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-primary)', marginBottom: '2px' }}>{value}</p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <img src="/assets/images/aboutUs-image.png" alt="About"
              style={{ width: '100%', borderRadius: 'var(--radius-lg)', objectFit: 'cover', maxHeight: '400px' }} />
          </div>
        </div>

        <div className="container-main" style={{ marginTop: '2rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem' }}>
            {[
              { icon: '📦', title: 'Curated Packing' },
              { icon: '🎧', title: '24/7 Support' },
              { icon: '🚚', title: 'Fast Delivery' },
              { icon: '🔒', title: 'Secure Payment' },
            ].map(({ icon, title }) => (
              <div key={title} style={{ padding: '1.5rem 1rem', border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)', textAlign: 'center', background: 'var(--color-card-bg)' }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{icon}</div>
                <p style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '4px', color: 'var(--color-text)' }}>{title}</p>
                <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>We ensure the highest quality for our customers.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ accordion */}
      <section style={{ padding: '3rem 0' }}>
        <div className="container-main" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'flex-start' }}>
          <div style={{ position: 'sticky', top: '6rem' }}>
            <img src="/assets/images/Faq-image.png" alt="FAQ"
              style={{ width: '100%', borderRadius: 'var(--radius-lg)', objectFit: 'cover', maxHeight: '420px',
                outline: '3px solid var(--color-secondary)', outlineOffset: '4px' }} />
          </div>

          <div>
            {isLoading && <PageLoader />}
            {isError && <ErrorMessage message={error?.message} />}

            {displayFaqs.map((faq) => {
              const isOpen = openId === faq.id
              return (
                <div key={faq.id} style={{ border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)', marginBottom: '8px', overflow: 'hidden',
                  boxShadow: isOpen ? 'var(--shadow-card)' : 'none' }}>
                  <button onClick={() => toggleItem(faq.id)}
                    style={{ width: '100%', padding: '1rem 1.25rem', display: 'flex',
                      justifyContent: 'space-between', alignItems: 'center',
                      background: 'var(--color-card-bg)', border: 'none', cursor: 'pointer',
                      fontSize: '0.9rem', fontWeight: 600, textAlign: 'left',
                      color: isOpen ? 'var(--color-primary)' : 'var(--color-text)' }}>
                    {faq.question}
                    <span style={{ fontSize: '1.1rem', transition: 'transform 0.25s',
                      transform: isOpen ? 'rotate(45deg)' : 'none', flexShrink: 0, marginLeft: '0.5rem',
                      color: isOpen ? 'var(--color-primary)' : 'var(--color-text-light)' }}>+</span>
                  </button>
                  {isOpen && (
                    <div style={{ padding: '0 1.25rem 1rem', fontSize: '0.875rem',
                      color: 'var(--color-text-muted)', lineHeight: 1.8,
                      background: 'var(--color-card-bg)' }}>
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
