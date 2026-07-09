import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useCart } from '../context/CartContext'
import TeeShot from '../components/TeeShot'

const SHIPPING_THRESHOLD = 200
const SHIPPING_FLAT = 12

// Format a card number into 4-digit groups as the user types.
const fmtCard = (v) =>
  v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()

export default function Checkout() {
  const { items, subtotal, clear } = useCart()
  const navigate = useNavigate()
  const [confirmed, setConfirmed] = useState(false)
  const [order] = useState(
    () => 'AV' + Math.random().toString().slice(2, 8)
  )
  const [summaryOpen, setSummaryOpen] = useState(false)
  const [card, setCard] = useState('')

  const shipping = subtotal >= SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FLAT
  const total = subtotal + shipping
  const qtyCount = useMemo(
    () => items.reduce((n, i) => n + i.qty, 0),
    [items]
  )

  // Empty bag (and not on the confirmation screen) → nothing to check out.
  if (items.length === 0 && !confirmed) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-5 pt-14 text-center">
        <p className="font-display text-3xl tracking-wide">Your bag is empty.</p>
        <Link
          to="/shop"
          className="border border-accent px-6 py-3 font-mono text-[11px] uppercase tracking-wide2 text-accent transition-colors hover:bg-accent hover:text-onaccent"
        >
          Shop the Tee →
        </Link>
      </div>
    )
  }

  const placeOrder = (e) => {
    e.preventDefault()
    clear()
    setConfirmed(true)
    window.scrollTo(0, 0)
  }

  // ---------- Thank-you / confirmation ----------
  if (confirmed) {
    return (
      <div className="mx-auto max-w-2xl px-5 pb-24 pt-28 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-lg text-onaccent">
              ✓
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wide2 text-ts">
                Order {order}
              </p>
              <h1 className="font-display text-3xl tracking-wide">Thank you.</h1>
            </div>
          </div>

          <p className="mt-8 max-w-md font-sans text-sm leading-relaxed text-ts">
            Your order is confirmed. A receipt is on its way to your inbox. We’ll
            email you tracking the moment it ships. Thank you for the wait.
          </p>

          <div className="mt-10 border-t border-bd pt-8">
            <Link
              to="/"
              className="inline-flex items-center gap-3 bg-accent px-8 py-4 font-mono text-[11px] uppercase tracking-wide2 text-onaccent transition-colors hover:bg-accenth"
            >
              Continue →
            </Link>
          </div>
        </motion.div>
      </div>
    )
  }

  // ---------- Checkout form ----------
  const Summary = (
    <div className="border-bd bg-bgs">
      <ul className="divide-y divide-bd">
        {items.map((i) => (
          <li key={i.key} className="flex items-center gap-4 py-4">
            <div className="relative shrink-0">
              <div className="h-16 w-14 overflow-hidden rounded border border-bd">
                <TeeShot variant="front" className="h-full w-full" />
              </div>
              <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-ts px-1 font-mono text-[10px] text-bgp">
                {i.qty}
              </span>
            </div>
            <div className="flex-1">
              <p className="font-display text-base leading-tight tracking-wide">
                {i.name}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wide2 text-ts">
                Size {i.size}
              </p>
            </div>
            <span className="font-sans text-sm">${i.price * i.qty}</span>
          </li>
        ))}
      </ul>

      <div className="flex gap-2 border-t border-bd py-4">
        <input
          placeholder="Discount code"
          className="flex-1 border border-bd bg-bgp px-3 py-2.5 font-sans text-sm placeholder:text-ts focus:border-accent focus:outline-none"
        />
        <button
          type="button"
          className="border border-bd px-4 font-mono text-[11px] uppercase tracking-wide2 text-ts transition-colors hover:border-accent hover:text-accent"
        >
          Apply
        </button>
      </div>

      <div className="space-y-2 border-t border-bd py-4 font-sans text-sm">
        <Row label={`Subtotal · ${qtyCount} item${qtyCount > 1 ? 's' : ''}`} value={`$${subtotal}`} />
        <Row
          label="Shipping"
          value={shipping === 0 ? 'Free' : `$${shipping}`}
          muted={shipping === 0}
        />
      </div>

      <div className="flex items-end justify-between border-t border-bd py-5">
        <span className="font-mono text-[11px] uppercase tracking-wide2 text-ts">
          Total
        </span>
        <span className="font-display text-3xl tracking-wide">
          <span className="mr-2 font-mono text-[11px] uppercase text-ts">USD</span>$
          {total}
        </span>
      </div>
    </div>
  )

  return (
    <div className="pt-14">
      {/* breadcrumb */}
      <div className="border-b border-bd">
        <div className="mx-auto flex max-w-container items-center gap-2 px-5 py-4 font-mono text-[10px] uppercase tracking-wide2 text-ts lg:px-8">
          <Link to="/shop" className="hover:text-accent">Bag</Link>
          <span>›</span>
          <span className="text-accent">Information</span>
          <span>›</span>
          <span>Shipping</span>
          <span>›</span>
          <span>Payment</span>
        </div>
      </div>

      {/* mobile order-summary toggle */}
      <div className="border-b border-bd bg-bgs lg:hidden">
        <button
          onClick={() => setSummaryOpen((o) => !o)}
          className="mx-auto flex max-w-container items-center justify-between px-5 py-4"
          style={{ width: '100%' }}
        >
          <span className="font-mono text-[11px] uppercase tracking-wide2 text-sand">
            {summaryOpen ? 'Hide' : 'Show'} order summary {summaryOpen ? '▲' : '▼'}
          </span>
          <span className="font-display text-2xl tracking-wide">${total}</span>
        </button>
        {summaryOpen && <div className="mx-auto max-w-container px-5 pb-4">{Summary}</div>}
      </div>

      <div className="mx-auto grid max-w-container gap-12 px-5 py-12 lg:grid-cols-[1fr_minmax(360px,420px)] lg:gap-20 lg:px-8">
        {/* ---- form ---- */}
        <form onSubmit={placeOrder} className="order-2 lg:order-1">
          {/* contact */}
          <Section title="Contact">
            <Field type="email" placeholder="Email address" required />
            <label className="flex items-center gap-2 pt-1 font-sans text-xs text-ts">
              <input type="checkbox" className="accent-[var(--accent)]" defaultChecked />
              Email me with news and offers
            </label>
          </Section>

          {/* delivery */}
          <Section title="Delivery">
            <Field placeholder="Country / Region" defaultValue="United States" required />
            <div className="grid grid-cols-2 gap-3">
              <Field placeholder="First name" required />
              <Field placeholder="Last name" required />
            </div>
            <Field placeholder="Address" required />
            <Field placeholder="Apartment, suite, etc. (optional)" />
            <div className="grid grid-cols-3 gap-3">
              <Field placeholder="City" required />
              <Field placeholder="State" required />
              <Field placeholder="ZIP code" required />
            </div>
            <Field type="tel" placeholder="Phone (optional)" />
          </Section>

          {/* payment */}
          <Section title="Payment" sub="All transactions are secure and encrypted.">
            <div className="rounded border border-bd">
              <div className="flex items-center justify-between border-b border-bd px-3 py-3">
                <span className="font-mono text-[11px] uppercase tracking-wide2">
                  Credit card
                </span>
                <span className="font-mono text-[10px] tracking-wide2 text-ts">
                  VISA · MC · AMEX
                </span>
              </div>
              <div className="space-y-3 p-3">
                <Field
                  placeholder="Card number"
                  value={card}
                  onChange={(e) => setCard(fmtCard(e.target.value))}
                  inputMode="numeric"
                  required
                  icon="🔒"
                />
                <div className="grid grid-cols-2 gap-3">
                  <Field placeholder="Expiration (MM / YY)" required />
                  <Field placeholder="Security code" inputMode="numeric" required />
                </div>
                <Field placeholder="Name on card" required />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 w-full bg-accent py-4 font-mono text-[11px] uppercase tracking-wide2 text-onaccent transition-colors hover:bg-accenth"
            >
              Pay now · ${total}
            </button>
            <p className="mt-3 text-center font-mono text-[9px] uppercase tracking-wide2 text-ts">
              🔒 Demo checkout — no real payment is processed
            </p>
          </Section>

          <div className="mt-8 flex items-center justify-between border-t border-bd pt-6">
            <button
              type="button"
              onClick={() => navigate('/shop')}
              className="font-mono text-[11px] uppercase tracking-wide2 text-ts hover:text-accent"
            >
              ← Return to shop
            </button>
          </div>
        </form>

        {/* ---- summary (desktop) ---- */}
        <aside className="order-1 hidden lg:order-2 lg:block">
          <div className="sticky top-20">{Summary}</div>
        </aside>
      </div>
    </div>
  )
}

function Section({ title, sub, children }) {
  return (
    <section className="mb-10">
      <h2 className="font-display text-2xl tracking-wide">{title}</h2>
      {sub && (
        <p className="mt-1 font-mono text-[10px] uppercase tracking-wide2 text-ts">
          {sub}
        </p>
      )}
      <div className="mt-4 space-y-3">{children}</div>
    </section>
  )
}

function Field({ icon, ...props }) {
  return (
    <div className="relative">
      <input
        {...props}
        className="w-full border border-bd bg-bgp px-3 py-3 font-sans text-sm text-tp placeholder:text-ts focus:border-accent focus:outline-none"
      />
      {icon && (
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-ts">
          {icon}
        </span>
      )}
    </div>
  )
}

function Row({ label, value, muted }) {
  return (
    <div className="flex justify-between">
      <span className="text-ts">{label}</span>
      <span className={muted ? 'text-accent' : ''}>{value}</span>
    </div>
  )
}
