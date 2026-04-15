import apiClient from './client'

function parseTotalCount(contentRange) {
  if (!contentRange) return 0
  const match = contentRange.match(/\/(\d+)/)
  return match ? parseInt(match[1], 10) : 0
}

export async function fetchBlogPosts(page = 1, limit = 6) {
  const offset = (page - 1) * limit
  const response = await apiClient.get('/blog_posts', {
    params: { select: '*', order: 'created_at.desc', offset: String(offset), limit: String(limit) },
    headers: { Range: `${offset}-${offset + limit - 1}` },
  })
  const total = parseTotalCount(response.headers['content-range'])
  return { data: response.data, total, page, limit, total_pages: Math.ceil(total / limit) }
}

export async function fetchBlogPostBySlug(slug) {
  const response = await apiClient.get('/blog_posts', {
    params: { select: '*', slug: `eq.${slug}`, limit: 1 },
  })
  if (!response.data.length) throw new Error(`Пост "${slug}" не найден`)
  return response.data[0]
}

export async function fetchRecentPosts(limit = 3) {
  const response = await apiClient.get('/blog_posts', {
    params: { select: 'id,title,slug,image_url,created_at', order: 'created_at.desc', limit: String(limit) },
  })
  return response.data
}
