'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'

export default function ProductSearch() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const currentSearch = searchParams.get('search') || ''

  const handleSearch = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())

    if (value.trim()) {
      params.set('search', value)
    } else {
      params.delete('search')
    }

    router.push(`${pathname}?${params.toString()}`)
  }

  return (
    <div className="mb-6">
      <label className="block text-sm font-semibold uppercase tracking-wide text-zinc-500 mb-3">
        Search products
      </label>

      <input
        type="text"
        defaultValue={currentSearch}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Search for products..."
        className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
      />
    </div>
  )
}