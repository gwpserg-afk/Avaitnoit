import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { products } from '../data/products'
import TeeShot from './TeeShot'

export default function SearchOverlay({ open, onClose }) {
  const [q, setQ] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) {
      setQ('')
      // focus shortly after mount so the animation doesn't jump
      const t = setTimeout(() => inputRef.current?.focus(), 60)
      const onKey = (e) => e.key === 'Escape' && onClose()
      window.addEventListener('keydown', onKey)
      document.body.style.overflow = 'hidden'
      return () => {
        clearTimeout(t)
        window.removeEventListener('keydown', onKey)
        document.body.style.overflow = ''
      }
    }
  }, [open, onClose])

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    if (!term) return []
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.collection.toLowerCase().includes(term) ||
        p.code.toLowerCase().includes(term)
    )
  }, [q])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[60] flex flex-col bg-bgp/95 backdrop-blur-md"
        >
          <div className="mx-auto w-full max-w-container px-5 lg:px-8">
            <div className="flex h-14 items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wide2 text-ts">
                Search
              </span>
              <button
                onClick={onClose}
                className="font-mono text-[11px] uppercase tracking-wide2 text-ts hover:text-accent"
              >
                Close ✕
              </button>
            </div>

            <motion.div
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.05 }}
              className="border-b border-bd"
            >
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search pieces, collections…"
                className="w-full bg-transparent py-6 font-display text-3xl tracking-wide text-tp placeholder:text-ts focus:outline-none sm:text-5xl"
              />
            </motion.div>

            <div className="no-scrollbar mt-8 max-h-[60vh] overflow-y-auto">
              {q.trim() && results.length === 0 && (
                <p className="font-mono text-[11px] uppercase tracking-wide2 text-ts">
                  No pieces match “{q}”.
                </p>
              )}
              <ul className="divide-y divide-bd">
                {results.map((p) => (
                  <li key={p.id}>
                    <Link
                      to={`/product/${p.slug}`}
                      onClick={onClose}
                      className="group flex items-center gap-4 py-4"
                    >
                      <div className="h-16 w-14 shrink-0 overflow-hidden border border-bd">
                        <TeeShot variant="front" className="h-full w-full" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-display text-xl tracking-wide text-tp transition-colors group-hover:text-accent">
                          {p.name}
                        </h3>
                        <p className="font-mono text-[10px] uppercase tracking-wide2 text-ts">
                          {p.collection} · {p.code}
                        </p>
                      </div>
                      <span className="font-sans text-sm text-tp">${p.price}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
