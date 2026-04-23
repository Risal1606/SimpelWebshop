'use client'

import { useState } from 'react'
import { useCartStore } from '@/lib/cartStore'

type AddToCartButtonProps = {
  product: {
    id: number
    title: string
    price: number
    thumbnail: string
    stock?: number
  }
}

export default function AddToCartButton({
  product,
}: AddToCartButtonProps) {
  const addToCart = useCartStore((state) => state.addToCart)
  const maxStock = product.stock ?? 99

  const [quantity, setQuantity] = useState('1')
  const [addedMessage, setAddedMessage] = useState('')

  const clampQuantity = (value: number) => {
    if (Number.isNaN(value)) return 1
    return Math.min(Math.max(value, 1), maxStock)
  }

  const increase = () => {
    const current = clampQuantity(Number(quantity))
    setQuantity(String(Math.min(current + 1, maxStock)))
  }

  const decrease = () => {
    const current = clampQuantity(Number(quantity))
    setQuantity(String(Math.max(current - 1, 1)))
  }

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, '')

    if (rawValue === '') {
      setQuantity('')
      return
    }

    const numericValue = clampQuantity(Number(rawValue))
    setQuantity(String(numericValue))
  }

  const handleQuantityBlur = () => {
    const numericValue = clampQuantity(Number(quantity))
    setQuantity(String(numericValue))
  }

  const handleAddToCart = () => {
    const numericQuantity = clampQuantity(Number(quantity || '1'))

    addToCart(product, numericQuantity)
    setQuantity(String(numericQuantity))
    setAddedMessage(
      `${numericQuantity} item${numericQuantity > 1 ? 's' : ''} added to cart`
    )

    setTimeout(() => {
      setAddedMessage('')
    }, 2000)
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex items-center gap-4 flex-wrap">
        <div className="flex items-center rounded-lg border border-zinc-300 overflow-hidden bg-white">
          <button
            type="button"
            onClick={decrease}
            aria-label="Decrease quantity"
            className="w-12 h-12 flex items-center justify-center text-xl font-medium bg-zinc-100 hover:bg-zinc-200 transition"
          >
            -
          </button>

          <input
            type="text"
            inputMode="numeric"
            value={quantity}
            onChange={handleQuantityChange}
            onBlur={handleQuantityBlur}
            aria-label="Quantity"
            className="w-16 h-12 text-center text-base font-semibold border-x border-zinc-300 outline-none"
          />

          <button
            type="button"
            onClick={increase}
            aria-label="Increase quantity"
            className="w-12 h-12 flex items-center justify-center text-xl font-medium bg-zinc-100 hover:bg-zinc-200 transition"
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className="h-12 px-6 rounded-lg bg-black text-white font-medium hover:bg-zinc-800 transition"
        >
          Add to cart
        </button>
      </div>

      <p className="text-xs text-zinc-500">
        Max available: {maxStock}
      </p>

      <p
        aria-live="polite"
        className={`text-sm text-green-600 transition ${
          addedMessage ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {addedMessage || 'placeholder'}
      </p>
    </div>
  )
}