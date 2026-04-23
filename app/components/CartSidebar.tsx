'use client'

import Link from 'next/link'
import { useCartStore } from '@/lib/cartStore'

export default function CartSidebar() {
  const cart = useCartStore((state) => state.cart)
  const removeFromCart = useCartStore((state) => state.removeFromCart)
  const getTotalPrice = useCartStore((state) => state.getTotalPrice)

  if (cart.length === 0) return null

  return (
    <aside className="hidden lg:block lg:w-[320px] lg:sticky lg:top-6 self-start">
      <div className="bg-white border border-blue-200 rounded-2xl p-5 shadow-sm max-h-[calc(100vh-24px)] overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">Cart</h2>

        <div className="space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="border-b border-zinc-200 pb-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-medium line-clamp-2">{item.title}</p>
                  <p className="text-sm text-zinc-500">
                    {item.quantity} x ${item.price}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <p className="font-semibold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="cursor-pointer text-sm text-red-500 hover:underline mt-1"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-zinc-300">
          <div className="flex items-center justify-between mb-4">
            <span className="font-semibold text-lg">Total</span>
            <span className="font-bold text-lg">
              ${getTotalPrice().toFixed(2)}
            </span>
          </div>

          <Link
            href="/payment"
            className="block w-full text-center bg-blue-500 text-white px-4 py-3 rounded-lg hover:bg-blue-600 transition"
          >
            Go to payment
          </Link>
        </div>
      </div>
    </aside>
  )
}