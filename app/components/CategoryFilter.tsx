'use client'

import { useRouter, useSearchParams } from 'next/navigation'

type CategoryFilterProps = {
  categories: string[]
}

export default function CategoryFilter({ categories }: CategoryFilterProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const selectedCategory = searchParams.get('category') || ''

  const handleCategoryClick = (category: string) => {
    const params = new URLSearchParams(searchParams.toString())

    if (selectedCategory === category) {
      params.delete('category')
    } else {
      params.set('category', category)
    }

    const queryString = params.toString()
    router.push(queryString ? `/products?${queryString}` : '/products')
  }

  return (
    <div className="mb-8">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 mb-3">
        Filter by category
      </h2>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => handleCategoryClick('')}
          className={`rounded-full px-4 py-2 text-sm font-medium border transition ${
            selectedCategory === ''
              ? 'bg-black text-white border-black'
              : 'bg-white text-zinc-700 border-zinc-300 hover:border-zinc-400 hover:bg-zinc-50'
          }`}
        >
          All
        </button>

        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => handleCategoryClick(category)}
            className={`rounded-full px-4 py-2 text-sm font-medium border transition ${
              selectedCategory === category
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-zinc-700 border-zinc-300 hover:border-zinc-400 hover:bg-zinc-50'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  )
}