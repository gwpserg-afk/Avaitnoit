import { useState, useEffect, useRef } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { getProduct } from '../data/products'
import { useCart } from '../context/CartContext'
import { useTheme } from '../context/ThemeContext'
import { checkout as runCheckout } from '../lib/checkout'

const CARE = 'Cold wash inside-out. Hang to dry. Do not iron over the print.'
const RETURNS =
  'Free shipping over $200. Ships within 2–4 business days. 14-day returns on unworn pieces with tags.'

export default function Product() {
  const { slug } = useParams()
  const product = getProduct(slug)
  const { add, setOpen: setCartOpen } = useCart()
  const { setTheme } = useTheme()
  const navigate = useNavigate()
  const [size, setSize] = useState(null)
  const [open, setOpen] = useState(null)

  const soldOut = product.soldOut || []
  const firstAvail = product.sizes.find((s) => !soldOut.includes(s)) || product.sizes[0]

  // Per-product showcase canvas — drive it through the THEME so the whole chrome
  // (page bg, tiles, nav, text) stays consistent and the photo's exact background
  // (light #fff / dark #000) flows seamlessly into the page. Restore on leave.
  const entryTheme = useRef(null)
  useEffect(() => {
    if (!product.pageBg) return
    entryTheme.current = document.documentElement.getAttribute('data-theme') || 'dark'
    setTheme(product.pageBg === 'light' ? 'light' : 'dark')
    return () => setTheme(entryTheme.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.pageBg])

  const buyNow = () => {
    const s = size || firstAvail
    if (runCheckout([{ size: s, qty: 1 }]) === 'mock') {
      add(product, s)
      setCartOpen(false)
      navigate('/checkout')
    }
  }

  const bullets = [product.color, product.material, `${product.collection} — Avait`, product.code]
  const accordions = [
    ['CARE', CARE],
    ['RETURNS / EXCHANGES', RETURNS],
  ]

  return (
    <div className="relative min-h-screen overflow-hidden bg-bgp pt-14">

      <div className="relative z-10 mx-auto grid max-w-container gap-10 px-5 py-12 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* product — silver chrome plate */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div
            className={`relative aspect-[4/5] w-full overflow-hidden ${
              product.fill ? 'bg-bgp' : 'chrome-plate'
            }`}
          >
            <img
              src={product.image}
              alt={`${product.name} — ${product.color}`}
              className={`h-full w-full ${product.fill ? 'object-cover' : 'object-contain'}`}
            />
          </div>
        </motion.div>

        {/* info */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:pt-6"
        >
          <p className="font-mono text-[11px] uppercase tracking-wide2 text-silver">
            {product.collection} · {product.color} · {product.code}
          </p>
          <h1 className="mt-3 font-display text-4xl tracking-tight text-tp sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 font-mono text-xl text-tp">${product.price}</p>

          {/* size */}
          <div className="mt-9 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ts">
              Size {size ? `— ${size}` : ''}
            </span>
            <button className="font-mono text-[10px] uppercase tracking-[0.2em] text-ts underline-offset-4 hover:text-silver hover:underline">
              Size Guide
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((s) => {
              const out = soldOut.includes(s)
              return (
                <button
                  key={s}
                  onClick={() => !out && setSize(s)}
                  disabled={out}
                  title={out ? 'Sold out' : undefined}
                  className={`h-10 min-w-[2.8rem] px-2 font-mono text-[11px] uppercase tracking-wide2 transition-colors ${
                    out
                      ? 'cursor-not-allowed border border-bd text-ts line-through opacity-40'
                      : size === s
                        ? 'bg-silver text-[#0b0b0c]'
                        : 'border border-bds text-tp hover:border-silver'
                  }`}
                >
                  {s}
                </button>
              )
            })}
          </div>

          {/* add to bag — dotted silver button */}
          <button
            onClick={() => add(product, size || firstAvail)}
            className="group relative mt-7 w-full py-4 font-mono text-[11px] uppercase tracking-wide2 text-silver transition-colors hover:text-[#0b0b0c]"
          >
            <span className="pointer-events-none absolute inset-0 border-2 border-dotted border-silver transition-colors group-hover:bg-silver" />
            <span className="relative">
              {size ? `Add to Bag — ${size}` : 'Add to Bag'}
            </span>
          </button>
          <button
            onClick={buyNow}
            className="mt-3 w-full bg-accent py-4 font-mono text-[11px] uppercase tracking-wide2 text-onaccent transition-opacity hover:opacity-85"
          >
            Buy Now →
          </button>

          {/* details — bullets */}
          <div className="mt-10">
            <p className="font-mono text-[11px] uppercase tracking-wide2 text-tp">
              Details <span className="text-silver">—</span>
            </p>
            <ul className="mt-3 space-y-1.5">
              {bullets.filter(Boolean).map((b) => (
                <li
                  key={b}
                  className="flex gap-2 font-mono text-[11px] uppercase tracking-wide2 text-ts"
                >
                  <span className="text-silver">•</span>
                  {b}
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-md font-sans text-sm leading-relaxed text-ts">
              {product.description}
            </p>
          </div>

          {/* care / returns */}
          <div className="mt-8">
            {accordions.map(([title, body]) => (
              <div key={title} className="border-t border-bd">
                <button
                  onClick={() => setOpen(open === title ? null : title)}
                  className="flex w-full items-center justify-between py-4 text-left"
                >
                  <span className="font-mono text-[11px] uppercase tracking-wide2 text-tp">
                    {title}
                  </span>
                  <span className="text-silver">{open === title ? '–' : '+'}</span>
                </button>
                <AnimatePresence initial={false}>
                  {open === title && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 font-sans text-sm leading-relaxed text-ts">
                        {body}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* back to all */}
      <div className="relative z-10 flex justify-center pb-16">
        <Link
          to="/shop"
          className="font-mono text-[11px] uppercase tracking-wide2 text-silver transition-opacity hover:opacity-60"
        >
          ✳ Back to all
        </Link>
      </div>
    </div>
  )
}
