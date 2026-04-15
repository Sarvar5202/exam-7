export function parseSearchParams(searchParams) {
  return {
    page:      Number(searchParams.get('page'))      || 1,
    limit:     Number(searchParams.get('limit'))     || 12,
    category:  searchParams.get('category')          || undefined,
    min_price: Number(searchParams.get('min_price')) || undefined,
    max_price: Number(searchParams.get('max_price')) || undefined,
    sort:      searchParams.get('sort')              || 'featured',
    search:    searchParams.get('search')            || undefined,
    view:      searchParams.get('view')              || 'grid',
  }
}

export function buildSearchParams(current, updates) {
  const next = new URLSearchParams(current)
  Object.entries(updates).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') next.delete(key)
    else next.set(key, String(value))
  })
  if (!('page' in updates)) next.set('page', '1')
  return next
}

export function formatPrice(price) {
  return `$${price.toFixed(2)}`
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: '2-digit',
  })
}

export function getStars(rating) {
  const stars = []
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) stars.push('full')
    else if (rating >= i - 0.5) stars.push('half')
    else stars.push('empty')
  }
  return stars
}

export function truncate(text, maxLen) {
  if (text.length <= maxLen) return text
  return text.slice(0, maxLen).trimEnd() + '…'
}
