'use client'

import { useCartStore } from '@/lib/cartStore'

type QuickAddButtonProps = {
  product: {
    id: number
    title: string
    price: number
    thumbnail: string
  }
}

export default function QuickAddButton({ product }: QuickAddButtonProps) {
  const addToCart = useCartStore((state) => state.addToCart)

  const handleQuickAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, 1)
  }

  return (
    <button
      type="button"
      onClick={handleQuickAdd}
      className="inline-flex cursor-pointer items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-[11px] font-medium text-zinc-500 transition-all duration-200 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white hover:shadow-sm"
    >
      Quick add
    </button>
  )
}