import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <section className="max-w-3xl text-center">
        <p className="text-sm text-zinc-500 mb-4">Velkommen til vores webshop</p>
        <h1 className="text-5xl font-bold tracking-tight mb-6">
          Find produkter nemt og hurtigt
        </h1>
        <p className="text-lg text-zinc-600 mb-8">
          Se vores udvalg, filtrer produkter, og læg varer i kurven.
        </p>

        <Link
          href="/products"
          className="inline-block rounded-xl bg-black text-white px-6 py-3 font-medium hover:opacity-90 transition"
        >
          Gå til produkter
        </Link>
      </section>
    </main>
  )
}