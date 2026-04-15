import { create } from 'zustand'
import { persist } from 'zustand/middleware'

function sanitize(items) {
  return items.filter(
    (i) => i != null && i.product != null &&
      typeof i.product.id === 'number' && typeof i.product.price === 'number'
  )
}

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, quantity = 1) => {
        set((state) => {
          const items = sanitize(state.items)
          const existing = items.find((i) => i.product.id === product.id)
          if (existing) {
            return { items: items.map((i) => i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i) }
          }
          return { items: [...items, { product, quantity }] }
        })
      },
      removeItem: (productId) => set((state) => ({ items: sanitize(state.items).filter((i) => i.product.id !== productId) })),
      updateQuantity: (productId, quantity) => {
        if (quantity < 1) return
        set((state) => ({ items: sanitize(state.items).map((i) => i.product.id === productId ? { ...i, quantity } : i) }))
      },
      clearCart: () => set({ items: [] }),
      getTotalItems: () => sanitize(get().items).reduce((sum, i) => sum + i.quantity, 0),
      getTotalPrice: () => sanitize(get().items).reduce((sum, i) => sum + i.product.price * i.quantity, 0),
      getItemQuantity: (productId) => sanitize(get().items).find((i) => i.product.id === productId)?.quantity ?? 0,
    }),
    { name: 'foodzy-cart', partialize: (state) => ({ items: state.items }) }
  )
)
