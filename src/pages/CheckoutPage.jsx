// =====================================================
// CHECKOUT PAGE — страница оформления заказа
// =====================================================
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCartStore } from '@/store/cartStore'
import { PageBanner } from '@/components/ui/PageBanner'
import { Rating } from '@/components/ui/Rating'
import { formatPrice } from '@/utils/searchParams'

const DELIVERY_OPTIONS = [
  { value: 'free',      label: 'Free Shipping', rate: 'Rate: $0.00' },
  { value: 'flat_rate', label: 'Flat Rate',     rate: 'Rate: $5.00' },
]

const PAYMENT_OPTIONS = [
  { value: 'cash',  label: 'Cash On Delivery' },
  { value: 'upi',   label: 'UPI' },
  { value: 'bank',  label: 'Bank Transfer' },
]

const BILLING_CHECKOUT = [
  { value: 'existing', label: 'I want to use an existing address' },
  { value: 'new',      label: 'I want to use new address' },
]

export default function CheckoutPage() {
  const navigate = useNavigate()
  const { items, getTotalPrice, clearCart } = useCartStore()
  const subtotal = getTotalPrice()

  const [form, setForm] = useState({
    delivery_method: 'free',
    payment_method: 'cash',
    order_comment: '',
    first_name: '', last_name: '', address: '', city: '',
    post_code: '', country: '', region: '', email: '', phone: '',
  })

  const [billingOption, setBillingOption] = useState('new')
  const [customerType, setCustomerType] = useState('register')
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPass, setLoginPass]   = useState('')

  const deliveryCost = form.delivery_method === 'flat_rate' ? 5 : 0
  const totalAmount  = subtotal + deliveryCost

  function updateForm(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handlePlaceOrder(e) {
    e.preventDefault()
    // TODO: отправить заказ в Supabase
    clearCart()
    navigate('/')
    alert('Заказ успешно оформлен! Спасибо за покупку.')
  }

  const inputStyle = {
    width: '100%', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)',
    padding: '0.55rem 0.875rem', fontSize: '0.875rem', outline: 'none',
    color: 'var(--color-text)', background: '#fff', transition: 'border-color 0.2s',
  }

  const sectionStyle = {
    border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)',
    padding: '1.5rem', marginBottom: '1.25rem', background: '#fff',
  }

  const labelStyle = {
    fontSize: '0.78rem', fontWeight: 600, color: 'var(--color-text-muted)',
    display: 'block', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.04em',
  }

  return (
    <div>
      <PageBanner title="Checkout" breadcrumbs={[{ label: 'Checkout' }]} />

      <div className="container-main" style={{ padding: '2rem 1.5rem' }}>
        <form onSubmit={handlePlaceOrder}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '1.5rem', alignItems: 'flex-start' }}>

            {/* ============ ЛЕВАЯ КОЛОНКА ============ */}
            <div>

              {/* Summary */}
              <div style={sectionStyle}>
                <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '1rem' }}>Summary</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '4px' }}>
                  <span style={{ color: 'var(--color-text-muted)' }}>Sub-Total</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '0.75rem' }}>
                  <span style={{ color: 'var(--color-text-muted)' }}>Delivery Charges</span>
                  <span>{formatPrice(deliveryCost)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700,
                  fontSize: '0.95rem', borderTop: '1px solid var(--color-border)', paddingTop: '0.75rem' }}>
                  <span>Total Amount</span>
                  <span style={{ color: 'var(--color-primary)' }}>{formatPrice(totalAmount)}</span>
                </div>

                {/* Товары в итоге */}
                <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {items.map(({ product, quantity }) => (
                    <div key={product.id} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                      <img src={product.image_url || '/assets/images/hero-main.png'} alt={product.name}
                        style={{ width: '44px', height: '44px', objectFit: 'contain', flexShrink: 0 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '2px' }}
                          className="line-clamp-1">{product.name}</p>
                        <Rating value={product.rating} />
                        <p>
                          <span className="price-current" style={{ fontSize: '0.82rem' }}>
                            {formatPrice(product.price * quantity)}
                          </span>
                          {product.old_price && (
                            <span className="price-old" style={{ marginLeft: '5px' }}>
                              {formatPrice(product.old_price * quantity)}
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Method */}
              <div style={sectionStyle}>
                <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.5rem' }}>Delivery Method</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginBottom: '0.75rem' }}>
                  Please select the preferred shipping method to use on this order.
                </p>
                {DELIVERY_OPTIONS.map(({ value, label, rate }) => (
                  <label key={value} style={{ display: 'flex', alignItems: 'center', gap: '8px',
                    marginBottom: '6px', cursor: 'pointer', fontSize: '0.875rem' }}>
                    <input type="radio" name="delivery" value={value}
                      checked={form.delivery_method === value}
                      onChange={() => updateForm('delivery_method', value)}
                      style={{ accentColor: 'var(--color-primary)' }} />
                    {label}
                    <span style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>— {rate}</span>
                  </label>
                ))}

                {/* Комментарий к заказу */}
                <div style={{ marginTop: '0.75rem' }}>
                  <label style={labelStyle}>Add Comments About Your Order</label>
                  <textarea
                    value={form.order_comment}
                    onChange={(e) => updateForm('order_comment', e.target.value)}
                    rows={3}
                    style={{ ...inputStyle, resize: 'vertical' }}
                    placeholder="Optional comment..."
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div style={sectionStyle}>
                <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.5rem' }}>Payment Method</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginBottom: '0.75rem' }}>
                  Please select the preferred payment method to use on this order.
                </p>
                {PAYMENT_OPTIONS.map(({ value, label }) => (
                  <label key={value} style={{ display: 'flex', alignItems: 'center', gap: '8px',
                    marginBottom: '6px', cursor: 'pointer', fontSize: '0.875rem' }}>
                    <input type="radio" name="payment" value={value}
                      checked={form.payment_method === value}
                      onChange={() => updateForm('payment_method', value)}
                      style={{ accentColor: 'var(--color-primary)' }} />
                    {label}
                  </label>
                ))}

                {/* Иконки платёжных систем */}
                <div style={{ marginTop: '0.75rem' }}>
                  <img src="/assets/icons/payment.png.svg" alt="Способы оплаты" style={{ maxWidth: '200px' }} />
                </div>
              </div>
            </div>

            {/* ============ ПРАВАЯ КОЛОНКА ============ */}
            <div>

              {/* New Customer */}
              <div style={sectionStyle}>
                <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.25rem' }}>New Customer</h3>
                <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginBottom: '0.75rem' }}>
                  Checkout Options
                </p>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.75rem' }}>
                  {(['register', 'guest']).map((type) => (
                    <label key={type} style={{ display: 'flex', alignItems: 'center', gap: '6px',
                      cursor: 'pointer', fontSize: '0.875rem' }}>
                      <input type="radio" checked={customerType === type}
                        onChange={() => setCustomerType(type)}
                        style={{ accentColor: 'var(--color-primary)' }} />
                      {type === 'register' ? 'Register Account' : 'Guest Account'}
                    </label>
                  ))}
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '1rem', lineHeight: 1.6 }}>
                  By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.
                </p>
                <button type="button" className="btn-primary" style={{ fontSize: '0.85rem' }}>
                  Continue
                </button>
              </div>

              {/* Returning Customer */}
              <div style={sectionStyle}>
                <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '1rem' }}>Returning Customer</h3>
                <div style={{ marginBottom: '0.75rem' }}>
                  <label style={labelStyle}>Email Address</label>
                  <input type="email" placeholder="Enter your email address"
                    value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)}
                    style={inputStyle} />
                </div>
                <div style={{ marginBottom: '0.75rem' }}>
                  <label style={labelStyle}>Password</label>
                  <input type="password" placeholder="Enter your password"
                    value={loginPass} onChange={(e) => setLoginPass(e.target.value)}
                    style={inputStyle} />
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <button type="button" className="btn-primary" style={{ fontSize: '0.85rem' }}>Login</button>
                  <button type="button" style={{ background: 'none', border: 'none', cursor: 'pointer',
                    fontSize: '0.82rem', color: 'var(--color-primary)', textDecoration: 'underline' }}>
                    Forgot Password?
                  </button>
                </div>
              </div>

              {/* Billing Details */}
              <div style={sectionStyle}>
                <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.25rem' }}>Billing Details</h3>
                <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginBottom: '0.75rem' }}>
                  Checkout Options
                </p>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                  {BILLING_CHECKOUT.map(({ value, label }) => (
                    <label key={value} style={{ display: 'flex', alignItems: 'center', gap: '6px',
                      cursor: 'pointer', fontSize: '0.8rem' }}>
                      <input type="radio" checked={billingOption === value}
                        onChange={() => setBillingOption(value)}
                        style={{ accentColor: 'var(--color-primary)' }} />
                      {label}
                    </label>
                  ))}
                </div>

                {/* Поля формы */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  {/* First Name */}
                  <div>
                    <label style={labelStyle}>First Name *</label>
                    <input required style={inputStyle} placeholder="Enter your first name"
                      value={form.first_name} onChange={(e) => updateForm('first_name', e.target.value)} />
                  </div>
                  {/* Last Name */}
                  <div>
                    <label style={labelStyle}>Last Name *</label>
                    <input required style={inputStyle} placeholder="Enter your last name"
                      value={form.last_name} onChange={(e) => updateForm('last_name', e.target.value)} />
                  </div>
                </div>

                {/* Address */}
                <div style={{ marginTop: '0.75rem' }}>
                  <label style={labelStyle}>Address</label>
                  <input style={inputStyle} placeholder="Address Line 1"
                    value={form.address} onChange={(e) => updateForm('address', e.target.value)} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '0.75rem' }}>
                  <div>
                    <label style={labelStyle}>City *</label>
                    <input required style={inputStyle} placeholder="City"
                      value={form.city} onChange={(e) => updateForm('city', e.target.value)} />
                  </div>
                  <div>
                    <label style={labelStyle}>Post Code</label>
                    <input style={inputStyle} placeholder="Post Code"
                      value={form.post_code} onChange={(e) => updateForm('post_code', e.target.value)} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '0.75rem' }}>
                  <div>
                    <label style={labelStyle}>Country *</label>
                    <select required style={inputStyle} value={form.country}
                      onChange={(e) => updateForm('country', e.target.value)}>
                      <option value="">Country</option>
                      {['United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'Uzbekistan'].map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>Region/State</label>
                    <select style={inputStyle} value={form.region}
                      onChange={(e) => updateForm('region', e.target.value)}>
                      <option value="">Region/State</option>
                      {['California', 'New York', 'Texas', 'Florida', 'Tashkent'].map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Place Order button */}
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button type="submit" className="btn-primary"
                  style={{ padding: '0.75rem 2.5rem', fontSize: '1rem', fontWeight: 700 }}>
                  Place Order
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
