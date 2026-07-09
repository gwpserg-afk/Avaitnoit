import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Marquee from '../components/Marquee'
import ProductCard from '../components/ProductCard'
import NoiseOverlay from '../components/NoiseOverlay'
import { products } from '../data/products'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.18, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Home() {
  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-bgp px-5 text-center">
        <NoiseOverlay />

        <motion.p
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="relative z-10 mb-7 font-mono text-[11px] tracking-wide2 text-sand"
        >
          <span className="mr-2">✳</span>SS25 — THE COLLECTION
        </motion.p>

        <motion.h1
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="relative z-10 font-script text-7xl text-tp sm:text-8xl lg:text-[150px] lg:leading-[0.9]"
        >
          Avait
        </motion.h1>

        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="relative z-10 mt-12"
        >
          <Link
            to="/shop"
            className="group inline-flex items-center gap-3 border border-accent px-9 py-3.5 font-mono text-[11px] uppercase tracking-wide2 text-accent transition-colors duration-300 hover:bg-accent hover:text-onaccent"
          >
            Shop the Collection
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </motion.div>

        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
          <motion.p
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="font-mono text-[10px] uppercase tracking-wide2 text-ts"
          >
            ↓ Scroll
          </motion.p>
        </div>
      </section>

      {/* ===== ANNOUNCEMENT BAR ===== */}
      <div className="bg-accent py-2.5">
        <Marquee duration={28}>
          {Array.from({ length: 4 }).map((_, i) => (
            <span
              key={i}
              className="px-6 font-mono text-[11px] uppercase tracking-wide2 text-onaccent"
            >
              SS25 out now <span className="mx-3">✳</span> Free shipping over $200
              <span className="mx-3">✳</span> Avait <span className="mx-3">✳</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* ===== BRAND STORY — THE MEANING ===== */}
      <section className="mx-auto max-w-3xl px-5 py-28 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center font-mono text-[11px] uppercase tracking-wide2 text-sand"
        >
          <span className="mr-2">✳</span>The meaning
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center font-display text-[28px] font-light leading-[1.3] tracking-tight text-tp sm:text-[34px]"
        >
          <span className="italic">Avait</span> means <span className="italic">had</span> in
          French — the past tense of <span className="italic">to have</span>. The whole name
          lives inside that one word.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mx-auto mt-12 flex max-w-xl flex-col gap-6 text-center font-sans text-[15px] leading-[1.8] text-ts"
        >
          <p>
            It's a reminder that dreams aren't meant to stay distant forever. They're meant
            to become real — something you've reached, something behind you, something you
            can say you <span className="italic text-tp">had</span>.
          </p>
          <p>
            But the journey is rarely simple. It's long and difficult — filled with
            self-doubt, distractions, setbacks, and the moments you lose your motivation
            completely. There are stretches where the dream feels further away than the day
            you started.
          </p>
          <p>
            What carries you through isn't luck. It's self-confidence, manifestation, and
            belief. Hold onto those long enough — keep showing up when it would be easier
            not to — and what once felt impossible slowly becomes real.
          </p>
          <p className="text-tp">
            That's the goal of Avait: to turn every dream into something you can say you{' '}
            <span className="italic">had</span> — not just something you once wished for.
            That's the wait. That's what we wear.
          </p>
        </motion.div>
      </section>

      {/* ===== THE COLLECTION ===== */}
      <section className="mx-auto max-w-container px-5 pb-10 lg:px-8">
        <div className="mb-10 flex items-end justify-between border-t border-bd pt-10">
          <div>
            <p className="font-mono text-xs tracking-wide2 text-sand">001</p>
            <h2 className="mt-2 font-display text-4xl tracking-tight text-tp sm:text-5xl">
              The Collection
            </h2>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-wide2 text-ts">
              SS25 — Limited Release
            </p>
          </div>
          <Link
            to="/shop"
            className="hidden font-mono text-[11px] uppercase tracking-wide2 text-ts transition-colors hover:text-tp sm:block"
          >
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-3 lg:gap-x-8">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* ===== MARQUEE TEXT BREAK ===== */}
      <div className="mt-20 border-y border-bd py-8">
        <Marquee duration={40}>
          <span className="px-6 font-display text-5xl font-light italic tracking-tight text-ts sm:text-7xl">
            Avait — wear the wait — SS25 —
          </span>
        </Marquee>
      </div>

      {/* ===== EMAIL SIGNUP ===== */}
      <section className="border-t border-bd bg-bgs">
        <div className="mx-auto max-w-container px-5 py-20 text-center lg:px-8">
          <h2 className="font-display text-4xl tracking-tight text-tp sm:text-5xl">
            Stay in the wait.
          </h2>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-wide2 text-ts">
            Early access to the next drop. No noise.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mx-auto mt-8 flex max-w-md items-center border border-bd bg-bgp"
          >
            <input
              type="email"
              required
              placeholder="your@email.com"
              className="flex-1 bg-transparent px-4 py-3.5 font-sans text-sm text-tp placeholder:text-ts focus:outline-none"
            />
            <button className="bg-accent px-6 py-3.5 font-mono text-[11px] uppercase tracking-wide2 text-onaccent transition-colors hover:bg-accenth">
              Submit
            </button>
          </form>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-wide2 text-ts">
            <span className="mr-1">✳</span>By signing up you agree to our privacy policy
          </p>
        </div>
      </section>
    </div>
  )
}
