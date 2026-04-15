import { useQuery } from '@tanstack/react-query'
import { fetchProducts, fetchProductBySlug, fetchFeaturedProducts, fetchDailyDeals, fetchBestSells } from '@/api/products'

export const productKeys = {
  all:       ['products'],
  list:      (params) => ['products', 'list', params],
  detail:    (slug) => ['products', 'detail', slug],
  featured:  ['products', 'featured'],
  deals:     ['products', 'deals'],
  bestSells: ['products', 'best-sells'],
}

export function useProducts(params) {
  return useQuery({
    queryKey: productKeys.list(params),
    queryFn: () => fetchProducts(params),
    placeholderData: (prev) => prev,
    staleTime: 1000 * 60 * 2,
  })
}

export function useProduct(slug) {
  return useQuery({
    queryKey: productKeys.detail(slug),
    queryFn: () => fetchProductBySlug(slug),
    enabled: Boolean(slug),
    staleTime: 1000 * 60 * 5,
  })
}

export function useFeaturedProducts(limit = 8) {
  return useQuery({
    queryKey: [...productKeys.featured, limit],
    queryFn: () => fetchFeaturedProducts(limit),
    staleTime: 1000 * 60 * 5,
  })
}

export function useDailyDeals(limit = 4) {
  return useQuery({
    queryKey: [...productKeys.deals, limit],
    queryFn: () => fetchDailyDeals(limit),
    staleTime: 1000 * 60 * 5,
  })
}

export function useBestSells(limit = 4) {
  return useQuery({
    queryKey: [...productKeys.bestSells, limit],
    queryFn: () => fetchBestSells(limit),
    staleTime: 1000 * 60 * 5,
  })
}
