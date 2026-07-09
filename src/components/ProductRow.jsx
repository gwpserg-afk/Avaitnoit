import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useCart } from '../context/CartContext'
import TeeShot from './TeeShot'

// Full-width editorial row — one piece, image and details alternating sides.
export default function ProductRow({ product, index = 0, reverse = false }) {
  const { add } = useCart()

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group grid items-center gap-8 border-t border-bd py-14 first:border-t-0 lg:grid-cols-2 lg:gap-16 lg:py-20"
    >
      {/* image */}
      <Link
        to={`/product/${product.slug}`}
        className={`relative block aspect-[4/5] w-full overflow-hidden border border-bd ${
          reverse ? 'lg:order-2' : ''
        }`}
      >
        <div className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-0">
          <TeeShot variant="front" className="h-full w-full" />
        </div>
        <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <TeeShot variant="detail" className="h-full w-full" />
        </div>
        <span className="absolute left-4 top-4 z-10 font-mono text-[10px] tracking-wide2 text-ts">
          {product.code}
        </span>
        <span className="absolute bottom-4 right-4 z-10 font-mono text-[10px] uppercase tracking-wide2 text-ts opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          View →
        </span>
      </Link>

      {/* info */}
      <div className={reverse ? 'lg:order-1' : ''}>
        <p className="font-mono text-[11px] uppercase tracking-wide2 text-sand">
          {String(index + 1).padStart(2, '0')} — {product.collection} Collection
        </p>

        <Link to={`/product/${product.slug}`}>
          <h2 className="mt-3 font-display text-4xl leading-tight tracking-wide transition-colors group-hover:text-accent sm:text-6xl">
            {product.name}
          </h2>
        </Link>

        <p className="mt-5 max-w-md font-sans text-sm leading-relaxed text-ts">
          {product.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-6">
          <span className="font-sans text-2xl">${product.price}</span>

          <button
            onClick={() => add(product, 'M')}
            className="bg-accent px-7 py-3.5 font-mono text-[11px] uppercase tracking-wide2 text-onaccent transition-colors hover:bg-accenth"
          >
            Add to Bag +
          </button>

          <Link
            to={`/product/${product.slug}`}
            className="font-mono text-[11px] uppercase tracking-wide2 text-ts underline-offset-4 transition-colors hover:text-accent hover:underline"
          >
            View Piece →
          </Link>
        </div>
      </div>
    </motion.article>
  )
}
