import Link from 'next/link'
import Image from 'next/image'
import CartSidebar from '@/app/components/CartSidebar'
import CategoryFilter from '@/app/components/CategoryFilter'
import ProductSearch from '@/app/components/ProductSearch'
import QuickAddButton from '@/app/components/QuickAddButton'

interface Product {
  id: number
  title: string
  price: number
  thumbnail: string
  category: string
}

interface ProductsResponse {
  products: Product[]
}

async function getCategories(): Promise<string[]> {
  const res = await fetch('https://dummyjson.com/products/category-list', {
    cache: 'no-store',
  })

  return res.json()
}

async function getProducts(search?: string): Promise<Product[]> {
  const url = search?.trim()
    ? `https://dummyjson.com/products/search?q=${encodeURIComponent(search)}`
    : 'https://dummyjson.com/products?limit=20'

  const res = await fetch(url, {
    cache: 'no-store',
  })

  const data: ProductsResponse = await res.json()
  return data.products
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>
}) {
  const { category, search } = await searchParams

  const [products, categories] = await Promise.all([
    getProducts(search),
    getCategories(),
  ])

  const filteredProducts = category
    ? products.filter((product) => product.category === category)
    : products

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-2">Produkter</h1>
      <p className="text-zinc-600 mb-8">
        Browse products, search, and filter by category.
      </p>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <div className="flex-1 w-full">
          <ProductSearch />
          <CategoryFilter categories={categories} />

          <div className="mb-6 space-y-1">
            {search ? (
              <p className="text-sm text-zinc-500">
                Search:
                <span className="font-medium text-zinc-800 ml-1">{search}</span>
              </p>
            ) : (
              <p className="text-sm text-zinc-500">No active search</p>
            )}

            {category ? (
              <p className="text-sm text-zinc-500">
                Category:
                <span className="font-medium text-zinc-800 ml-1">
                  {category}
                </span>
              </p>
            ) : (
              <p className="text-sm text-zinc-500">Showing all categories</p>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border border-zinc-200 bg-white p-10 text-center shadow-sm">
              <h2 className="text-xl font-semibold mb-2">No products found</h2>
              <p className="text-zinc-500">
                Try another search or choose a different category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  className="group rounded-2xl border border-zinc-200 bg-white overflow-hidden hover:shadow-lg transition"
                >
                  <div className="relative aspect-square bg-zinc-100">
                    <Image
                      src={product.thumbnail}
                      alt={product.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="p-4">
                    <h2 className="font-semibold text-sm mb-2 line-clamp-2">
                      {product.title}
                    </h2>
                    <p className="text-xs text-zinc-500 mb-2 capitalize">
                      {product.category}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <p className="font-bold">${product.price}</p>

                      <QuickAddButton
                        product={{
                          id: product.id,
                          title: product.title,
                          price: product.price,
                          thumbnail: product.thumbnail,
                        }}
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <CartSidebar />
      </div>
    </main>
  )
}