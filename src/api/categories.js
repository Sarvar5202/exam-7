import apiClient from './client'

export async function fetchCategories() {
  const response = await apiClient.get('/categories', {
    params: { select: '*', order: 'name.asc' },
  })
  return response.data
}

export async function fetchCategoryBySlug(slug) {
  const response = await apiClient.get('/categories', {
    params: { select: '*', slug: `eq.${slug}`, limit: 1 },
  })
  if (!response.data.length) throw new Error(`Категория "${slug}" не найдена`)
  return response.data[0]
}
