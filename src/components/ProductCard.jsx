import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

// Real product photo in a light tile (the white/grey-on-black interplay),
// name + colour + price below. Quick-add slides up on hover.
export default function ProductCard({ product, index = 0 }) {
  const { add } = useCart()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <Link to={`/product/${product.slug}`} className="block">
        <div
          className={`relative aspect-[4/5] w-full overflow-hidden ${
            product.tileBg === 'black' ? 'bg-bgp' : 'chrome-plate'
          }`}
        >
          <img
            src={product.image}
            alt={`${product.name} — ${product.color}`}
            loading="lazy"
            className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.05] ${
              product.fill ? 'object-cover' : 'object-contain'
            }`}
          />
          <span className="absolute left-3 top-3 z-10 font-mono text-[9px] tracking-wide2 text-black/45">
            {product.code}
          </span>

          {/* quick add */}
          <div className="absolute inset-x-0 bottom-0 z-10 translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0">
            <button
              onClick={(e) => {
                e.preventDefault()
                add(product, product.sizes?.[2] || 'M')
              }}
              className="w-full bg-[#0a0a0a] py-3.5 font-mono text-[10px] uppercase tracking-wide2 text-white transition-colors hover:bg-[#1a1a1a]"
            >
              Quick Add +
            </button>
          </div>
        </div>

        <div className="flex items-start justify-between gap-3 pt-4">
          <div className="min-w-0">
            <h3 className="truncate font-sans text-[12px] font-medium uppercase tracking-[0.12em] text-tp">
              {product.name}
            </h3>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-wide2 text-sand">
              {product.color}
            </p>
          </div>
          <span className="shrink-0 font-mono text-[12px] text-tp">${product.price}</span>
        </div>
      </Link>
    </motion.div>
  )
}
