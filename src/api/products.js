import apiClient from './client'

function parseTotalCount(contentRange) {
  if (!contentRange) return 0
  const match = contentRange.match(/\/(\d+)/)
  return match ? parseInt(match[1], 10) : 0
}

function buildOrderParam(sort) {
  switch (sort) {
    case 'price_asc':  return 'price.asc'
    case 'price_desc': return 'price.desc'
    case 'newest':     return 'created_at.desc'
    case 'rating':     return 'rating.desc'
    default:           return 'is_featured.desc,created_at.desc'
  }
}

export async function fetchProducts(params = {}) {
  const { page = 1, limit = 12, category, min_price, max_price, sort = 'featured', search } = params
  const offset = (page - 1) * limit
  const queryParams = {
    select: '*,category:categories(id,name,slug)',
    order: buildOrderParam(sort),
    offset: String(offset),
    limit: String(limit),
  }
  if (category) queryParams['category.slug'] = `eq.${category}`
  if (min_price !== undefined) queryParams['price'] = `gte.${min_price}`
  if (max_price !== undefined) {
    queryParams['price'] = queryParams['price']
      ? `${queryParams['price']},lte.${max_price}`
      : `lte.${max_price}`
  }
  if (search) queryParams['name'] = `ilike.*${search}*`

  const response = await apiClient.get('/products', {
    params: queryParams,
    headers: { Range: `${offset}-${offset + limit - 1}` },
  })
  const total = parseTotalCount(response.headers['content-range'])
  return { data: response.data, total, page, limit, total_pages: Math.ceil(total / limit) }
}

export async function fetchProductBySlug(slug) {
  const response = await apiClient.get('/products', {
    params: { select: '*,category:categories(id,name,slug)', slug: `eq.${slug}`, limit: 1 },
  })
  if (!response.data.length) throw new Error(`Товар "${slug}" не найден`)
  return response.data[0]
}

export async function fetchFeaturedProducts(limit = 8) {
  const response = await apiClient.get('/products', {
    params: { select: '*,category:categories(id,name,slug)', is_featured: 'eq.true', order: 'created_at.desc', limit: String(limit) },
  })
  return response.data
}

export async function fetchDailyDeals(limit = 4) {
  const response = await apiClient.get('/products', {
    params: { select: '*,category:categories(id,name,slug)', is_daily_deal: 'eq.true', limit: String(limit) },
  })
  return response.data
}

export async function fetchBestSells(limit = 4) {
  const response = await apiClient.get('/products', {
    params: { select: '*,category:categories(id,name,slug)', order: 'sold.desc', limit: String(limit) },
  })
  return response.data
}


