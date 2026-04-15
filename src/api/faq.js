import apiClient from './client'

export async function fetchFaqItems() {
  const response = await apiClient.get('/faq_items', {
    params: { select: '*', order: 'order.asc' },
  })
  return response.data
}
