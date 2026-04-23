import { create } from 'zustand'

type CartItem = {
  id: number
  title: string
  price: number
  thumbnail: string
  quantity: number
}

type ProductToAdd = {
  id: number
  title: string
  price: number
  thumbnail: string
}

type CartStore = {
  cart: CartItem[]
  addToCart: (product: ProductToAdd, quantity: number) => void
  removeFromCart: (id: number) => void
  getTotalPrice: () => number
  clearCart: () => void
}

export const useCartStore = create<CartStore>((set, get) => ({
  cart: [],

  addToCart: (product, quantity) =>
    set((state) => {
      const existingItem = state.cart.find((item) => item.id === product.id)

      if (existingItem) {
        return {
          cart: state.cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          ),
        }
      }

      return {
        cart: [...state.cart, { ...product, quantity }],
      }
    }),

  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== id),
    })),

  getTotalPrice: () =>
    get().cart.reduce((total, item) => total + item.price * item.quantity, 0),

  clearCart: () => set({ cart: [] }),
}))