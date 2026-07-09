import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import TeeShot from '../components/TeeShot'

const LOOK_VIEWS = ['editorial', 'front', 'detail']

const blocks = [
  {
    n: '01',
    title: 'Utility, redefined.',
    body: 'Form that follows nothing but itself. The Ombre parka is cut wide through the body and tapered at the wrist — built to be lived in, not looked at.',
  },
  {
    n: '02',
    title: 'A gradient of grey.',
    body: 'Each piece is garment-dyed by hand, so no two carry the same shadow. Dusk to noir, a single tone pulled across the cloth.',
  },
  {
    n: '03',
    title: 'Quiet hardware.',
    body: 'Matte zips. Blind seams. Nothing announces itself. The detail is in what you do not see until you wear it.',
  },
]

export default function Lookbook() {
  return (
    <div className="pt-14">
      <section className="grain relative overflow-hidden border-b border-bd bg-bgp px-5 py-28 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-[11px] uppercase tracking-wide2 text-sand"
        >
          Lookbook
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-4 font-display text-6xl font-light tracking-wide text-tp sm:text-7xl"
        >
          SS25 — OMBRE
        </motion.h1>
      </section>

      <div className="mx-auto max-w-container px-5 lg:px-8">
        {blocks.map((b, i) => {
          const reverse = i % 2 === 1
          return (
            <div
              key={b.n}
              className="grid items-center gap-10 border-b border-bd py-20 lg:grid-cols-2"
            >
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`aspect-[4/5] w-full overflow-hidden border border-bd ${
                  reverse ? 'lg:order-2' : ''
                }`}
              >
                <TeeShot variant={LOOK_VIEWS[i % LOOK_VIEWS.length]} className="h-full w-full" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className={reverse ? 'lg:order-1' : ''}
              >
                <p className="font-mono text-xs tracking-wide2 text-sand">{b.n}</p>
                <h2 className="mt-3 font-display text-4xl tracking-wide sm:text-5xl">
                  {b.title}
                </h2>
                <p className="mt-5 max-w-md font-sans text-sm leading-relaxed text-ts">
                  {b.body}
                </p>
              </motion.div>
            </div>
          )
        })}
      </div>

      <section className="px-5 py-24 text-center">
        <Link
          to="/shop"
          className="group inline-flex items-center gap-3 border border-accent px-8 py-3.5 font-mono text-[11px] uppercase tracking-wide2 text-accent transition-colors duration-300 hover:bg-accent hover:text-onaccent"
        >
          Shop the Look
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </section>
    </div>
  )
}
