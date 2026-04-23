import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import AddToCartButton from '@/app/components/AddToCartButton'
import CartSidebar from '@/app/components/CartSidebar'

type Product = {
  id: number
  title: string
  description: string
  price: number
  rating: number
  stock: number
  category: string
  thumbnail: string
  images: string[]
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const res = await fetch(`https://dummyjson.com/products/${id}`)

  if (!res.ok) {
    notFound()
  }

  const product: Product = await res.json()

  return (
    <main className="max-w-7xl mx-auto p-8">
<Link
  href="/products"
  className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 shadow-sm transition hover:border-zinc-400 hover:bg-zinc-50 hover:text-black"
>
  <span className="text-base">←</span>
  <span>Back to products</span>
</Link>

      <div className="flex flex-col lg:flex-row gap-10 mt-6 items-start">
        <div className="flex-1 w-full">
          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-white rounded-xl p-6 shadow">
              <Image
                src={product.thumbnail}
                alt={product.title}
                width={500}
                height={500}
                className="w-full h-auto object-cover rounded-lg"
              />
            </div>

            <div>
              <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
              <p className="text-zinc-600 mb-4">{product.description}</p>
              <p className="text-2xl font-semibold mb-2">${product.price}</p>
              <p className="text-sm text-zinc-500 mb-1">
                Category: {product.category}
              </p>
              <p className="text-sm text-zinc-500 mb-1">
                Rating: {product.rating}
              </p>
              <p className="text-sm text-zinc-500 mb-6">
                Stock: {product.stock}
              </p>

              <AddToCartButton
                product={{
                  id: product.id,
                  title: product.title,
                  price: product.price,
                  thumbnail: product.thumbnail,
                  stock: product.stock,
                }}
              />
            </div>
          </div>
        </div>

        <CartSidebar />
      </div>
    </main>
  )
}