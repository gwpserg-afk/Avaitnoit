import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { checkout as runCheckout } from '../lib/checkout'
import TeeShot from './TeeShot'

export default function CartSidebar() {
  const { items, open, setOpen, remove, setQty, subtotal } = useCart()
  const navigate = useNavigate()

  const checkout = () => {
    // Sends the bag to Shopify's hosted checkout once configured;
    // otherwise opens our Shopify-style checkout page.
    if (runCheckout(items) === 'mock') {
      setOpen(false)
      navigate('/checkout')
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 z-50 flex h-full w-full flex-col border-l border-bd bg-bgp sm:w-[420px]"
          >
            <header className="flex items-center justify-between border-b border-bd px-6 py-5">
              <h2 className="font-mono text-[11px] uppercase tracking-wide2">
                Your Bag ({items.reduce((n, i) => n + i.qty, 0)})
              </h2>
              <button
                onClick={() => setOpen(false)}
                className="font-mono text-[11px] uppercase tracking-wide2 text-ts hover:text-accent"
              >
                Close ✕
              </button>
            </header>

            <div className="no-scrollbar flex-1 overflow-y-auto px-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                  <p className="font-display text-2xl tracking-wide">Your bag is empty.</p>
                  <p className="font-mono text-[11px] uppercase tracking-wide2 text-ts">
                    The wait begins with a piece.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-bd">
                  {items.map((i) => (
                    <li key={i.key} className="flex gap-4 py-5">
                      <div className="chrome-plate relative h-24 w-20 shrink-0 overflow-hidden">
                        <img
                          src={i.image}
                          alt={i.name}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between gap-2">
                          <h3 className="font-display text-base leading-tight tracking-wide">
                            {i.name}
                          </h3>
                          <span className="font-sans text-sm">${i.price}</span>
                        </div>
                        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wide2 text-ts">
                          {i.color || i.collection} · Size {i.size}
                        </p>
                        <div className="mt-auto flex items-center justify-between pt-3">
                          <div className="flex items-center border border-bd">
                            <button
                              onClick={() => setQty(i.key, i.qty - 1)}
                              className="px-2.5 py-1 text-ts hover:text-accent"
                            >
                              –
                            </button>
                            <span className="w-7 text-center font-mono text-xs">
                              {i.qty}
                            </span>
                            <button
                              onClick={() => setQty(i.key, i.qty + 1)}
                              className="px-2.5 py-1 text-ts hover:text-accent"
                            >
                              +
                            </button>
                          </div>
                          <button
                            onClick={() => remove(i.key)}
                            className="font-mono text-[10px] uppercase tracking-wide2 text-ts underline-offset-4 hover:text-accent hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <footer className="border-t border-bd px-6 py-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wide2 text-ts">
                    Subtotal
                  </span>
                  <span className="font-display text-2xl tracking-wide">
                    ${subtotal}
                  </span>
                </div>
                <button
                  onClick={checkout}
                  className="w-full bg-accent py-4 font-mono text-[11px] uppercase tracking-wide2 text-onaccent transition-colors hover:bg-accenth"
                >
                  Checkout →
                </button>
                <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-wide2 text-ts">
                  Free shipping over $200
                </p>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
