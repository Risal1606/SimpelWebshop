'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { useCartStore } from '@/lib/cartStore'

export default function PaymentPage() {
  const cart = useCartStore((state) => state.cart)
  const removeFromCart = useCartStore((state) => state.removeFromCart)
  const getTotalPrice = useCartStore((state) => state.getTotalPrice)
  const clearCart = useCartStore((state) => state.clearCart)

  const [isPaid, setIsPaid] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvc, setCvc] = useState('')

  const subtotal = getTotalPrice()
  const shipping = cart.length > 0 ? 9.99 : 0
  const finalTotal = subtotal + shipping

  const formatCardNumber = (value: string) => {
    const digitsOnly = value.replace(/\D/g, '').slice(0, 16)
    return digitsOnly.replace(/(\d{4})(?=\d)/g, '$1 ')
  }

  const formatExpiry = (value: string) => {
    const digitsOnly = value.replace(/\D/g, '').slice(0, 4)

    if (digitsOnly.length <= 2) return digitsOnly
    return `${digitsOnly.slice(0, 2)}/${digitsOnly.slice(2)}`
  }

  const formatCvc = (value: string) => {
    return value.replace(/\D/g, '').slice(0, 3)
  }

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardNumber(formatCardNumber(e.target.value))
  }

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setExpiry(formatExpiry(e.target.value))
  }

  const handleCvcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCvc(formatCvc(e.target.value))
  }

  const handleConfirmPurchase = () => {
    if (!name || !email || !cardNumber || !expiry || !cvc) {
      alert('Please fill in all payment details')
      return
    }

    if (cardNumber.replace(/\s/g, '').length !== 16) {
      alert('Card number must be 16 digits')
      return
    }

    if (expiry.length !== 5) {
      alert('Expiry date must be in MM/YY format')
      return
    }

    if (cvc.length !== 3) {
      alert('CVC must be 3 digits')
      return
    }

    setIsPaid(true)
    clearCart()
  }

  if (isPaid) {
    return (
      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="bg-white border border-green-200 rounded-3xl p-10 shadow-sm text-center">
          <h1 className="text-4xl font-bold text-green-600 mb-4">
            Purchase confirmed
          </h1>
          <p className="text-zinc-600 mb-8 max-w-xl mx-auto">
            This is a fake checkout page. Thank you for your purchase!
          </p>

          <Link
            href="/products"
            className="inline-block bg-black text-white px-6 py-3 rounded-xl hover:bg-zinc-800 transition"
          >
            Continue shopping
          </Link>
        </div>
      </main>
    )
  }

  if (cart.length === 0) {
    return (
      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="bg-white border border-zinc-200 rounded-3xl p-10 shadow-sm text-center">
          <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
          <p className="text-zinc-600 mb-8">
            Add some products before going to payment.
          </p>

          <Link
            href="/products"
            className="inline-block bg-black text-white px-6 py-3 rounded-xl hover:bg-zinc-800 transition"
          >
            Back to products
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 shadow-sm transition hover:border-zinc-400 hover:bg-zinc-50 hover:text-black"
      >
        <span className="text-base">←</span>
        <span>Back to products</span>
      </Link>

      <div className="mt-6 mb-10">
        <h1 className="text-4xl font-bold mb-2">Checkout</h1>
        <p className="text-zinc-600">
          Complete your purchase by filling in the details below.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1.4fr_0.8fr] gap-8 items-start">
        <section className="space-y-8">
          <div className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm">
            <h2 className="text-2xl font-semibold mb-6">Contact details</h2>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Full name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-zinc-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Email address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  className="w-full rounded-xl border border-zinc-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <div className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm">
            <h2 className="text-2xl font-semibold mb-6">Payment details</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Card number
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={cardNumber}
                  onChange={handleCardNumberChange}
                  placeholder="1234 5678 9012 3456"
                  className="w-full rounded-xl border border-zinc-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Expiry date
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={expiry}
                    onChange={handleExpiryChange}
                    placeholder="MM/YY"
                    className="w-full rounded-xl border border-zinc-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    CVC
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={cvc}
                    onChange={handleCvcChange}
                    placeholder="123"
                    className="w-full rounded-xl border border-zinc-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm">
            <h2 className="text-2xl font-semibold mb-6">Your items</h2>

            <div className="space-y-5">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-4"
                >
                  <div className="min-w-0 pr-4">
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-sm text-zinc-500">
                      Quantity: {item.quantity}
                    </p>
                    <p className="text-sm text-zinc-500">
                      Price per item: ${item.price}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-start gap-3">
                    <div className="text-right">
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

                    <div className="relative h-14 w-14 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
                      <Image
                        src={item.thumbnail}
                        alt={item.title}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <aside className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm lg:sticky lg:top-8">
          <h2 className="text-2xl font-semibold mb-6">Order summary</h2>

          <div className="space-y-4 text-sm">
            <div className="flex justify-between text-zinc-600">
              <span>Products</span>
              <span>{cart.length}</span>
            </div>

            <div className="flex justify-between text-zinc-600">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-zinc-600">
              <span>Shipping</span>
              <span>${shipping.toFixed(2)}</span>
            </div>

            <div className="border-t border-zinc-200 pt-4 flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleConfirmPurchase}
            className="w-full mt-8 bg-green-600 text-white py-3.5 rounded-xl font-medium hover:bg-green-700 transition"
          >
            Confirm purchase
          </button>

          <p className="text-xs text-zinc-500 mt-4 leading-5">
            Fake Checkout :D!!!
          </p>
        </aside>
      </div>
    </main>
  )
}