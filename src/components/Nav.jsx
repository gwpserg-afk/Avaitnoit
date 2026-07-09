import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../context/CartContext'
import ModeToggle from './ModeToggle'
import SearchOverlay from './SearchOverlay'

const links = [
  ['00', 'SHOP', '/shop'],
  ['01', 'ABOUT', '/about'],
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)
  const { count, setOpen } = useCart()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : ''
  }, [menu])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-bd bg-bgp/80 backdrop-blur-md'
            : 'border-b border-transparent'
        }`}
      >
        <nav className="mx-auto flex h-14 max-w-container items-center justify-between px-5 lg:px-8">
          {/* left: home (logo removed for now) */}
          <Link to="/" aria-label="Avait — home" className="h-6 w-10 shrink-0" />

          {/* center: numbered links */}
          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 md:flex">
            {links.map(([num, label, to]) => (
              <li key={num + label}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `group flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide2 transition-colors hover:text-accent ${
                      isActive ? 'text-accent' : 'text-tp'
                    }`
                  }
                >
                  <span className="text-ts">{num}</span>
                  <span>{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          {/* right: actions */}
          <div className="flex items-center gap-4">
            <button
              aria-label="Search"
              onClick={() => setSearch(true)}
              className="hidden text-tp transition-colors hover:text-accent sm:block"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.4" />
                <path d="m20 20-3.2-3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </button>

            <button
              onClick={() => setOpen(true)}
              className="font-mono text-[11px] uppercase tracking-wide2 text-tp transition-colors hover:text-accent"
            >
              Bag ({count})
            </button>

            <ModeToggle />

            {/* hamburger */}
            <button
              aria-label="Menu"
              onClick={() => setMenu(true)}
              className="flex flex-col gap-[5px] md:hidden"
            >
              <span className="block h-px w-5 bg-tp" />
              <span className="block h-px w-5 bg-tp" />
            </button>
          </div>
        </nav>
      </header>

      {/* mobile menu */}
      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-bgp px-6 py-5 md:hidden"
          >
            <div className="flex h-14 items-center justify-between">
              <span className="w-8" />
              <button
                onClick={() => setMenu(false)}
                className="font-mono text-[11px] uppercase tracking-wide2 text-ts"
              >
                Close ✕
              </button>
            </div>
            <ul className="mt-10 flex flex-col gap-7">
              {links.map(([num, label, to], i) => (
                <motion.li
                  key={num + label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07 }}
                >
                  <Link
                    to={to}
                    onClick={() => setMenu(false)}
                    className="flex items-baseline gap-3"
                  >
                    <span className="font-mono text-xs text-ts">{num}</span>
                    <span className="font-display text-4xl tracking-wide text-tp">
                      {label}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <button
              onClick={() => {
                setMenu(false)
                setSearch(true)
              }}
              className="mt-10 flex items-center gap-3 font-mono text-[11px] uppercase tracking-wide2 text-ts"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.4" />
                <path d="m20 20-3.2-3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              Search
            </button>
            <p className="mt-auto font-mono text-[10px] uppercase tracking-wide2 text-ts">
              Avait — wear the wait.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay open={search} onClose={() => setSearch(false)} />
    </>
  )
}
