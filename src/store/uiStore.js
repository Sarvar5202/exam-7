import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useUiStore = create(
  persist(
    (set, get) => ({
      wishlist: [],
      toggleWishlist: (productId) => {
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        }))
      },
      isInWishlist: (productId) => get().wishlist.includes(productId),
      isMobileMenuOpen: false,
      setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
      isFilterSidebarOpen: false,
      setFilterSidebarOpen: (open) => set({ isFilterSidebarOpen: open }),
    }),
    { name: 'foodzy-ui', partialize: (state) => ({ wishlist: state.wishlist }) }
  )
)
