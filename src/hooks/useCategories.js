import { useQuery } from '@tanstack/react-query'
import { fetchCategories } from '@/api/categories'
import { fetchBlogPosts, fetchBlogPostBySlug, fetchRecentPosts } from '@/api/blog'
import { fetchFaqItems } from '@/api/faq'

export function useCategories() {
  return useQuery({ queryKey: ['categories'], queryFn: fetchCategories, staleTime: 1000 * 60 * 10 })
}

export function useBlogPosts(page = 1, limit = 6) {
  return useQuery({
    queryKey: ['blog', 'list', page, limit],
    queryFn: () => fetchBlogPosts(page, limit),
    placeholderData: (prev) => prev,
    staleTime: 1000 * 60 * 5,
  })
}

export function useBlogPost(slug) {
  return useQuery({
    queryKey: ['blog', 'detail', slug],
    queryFn: () => fetchBlogPostBySlug(slug),
    enabled: Boolean(slug),
    staleTime: 1000 * 60 * 5,
  })
}

export function useRecentPosts(limit = 3) {
  return useQuery({
    queryKey: ['blog', 'recent', limit],
    queryFn: () => fetchRecentPosts(limit),
    staleTime: 1000 * 60 * 10,
  })
}

export function useFaqItems() {
  return useQuery({ queryKey: ['faq'], queryFn: fetchFaqItems, staleTime: 1000 * 60 * 30 })
}
