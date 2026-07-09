import { useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/products'

export default function Shop() {
  const [cat, setCat] = useState('All')
  const list = useMemo(
    () => (cat === 'All' ? products : products.filter((p) => p.category === cat)),
    [cat]
  )

  return (
    <div className="pt-14">
      <div className="mx-auto max-w-container px-5 pb-24 pt-16 lg:px-8">
        {/* header */}
        <div className="flex flex-col gap-8 border-b border-bd pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wide2 text-sand">
              <span className="mr-2">✳</span>SS25 — The Collection
            </p>
            <h1 className="mt-4 font-display text-6xl leading-none tracking-tight text-tp sm:text-7xl">
              Shop
            </h1>
          </div>

          {/* filter */}
          <div className="flex items-center gap-7">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`font-sans text-[11px] uppercase tracking-[0.2em] transition-colors ${
                  cat === c ? 'text-tp' : 'text-ts hover:text-tp'
                }`}
              >
                {cat === c && <span className="mr-2 text-sand">—</span>}
                {c}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 font-mono text-[10px] uppercase tracking-wide2 text-ts">
          {String(list.length).padStart(2, '0')} Pieces
        </p>

        {/* grid */}
        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-3 lg:gap-x-8">
          {list.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
