import { motion } from 'framer-motion'

export default function About() {
  return (
    <div className="pt-14">
      {/* hero */}
      <section className="relative overflow-hidden bg-bgp px-5 py-32">
        <div className="mx-auto max-w-container lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center font-script text-7xl text-tp sm:text-8xl lg:text-[140px] lg:leading-[0.9]"
          >
            Avait
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-8 text-center font-mono text-[11px] uppercase tracking-wide2 text-ts"
          >
            wear the wait.
          </motion.p>
        </div>
      </section>

      {/* the meaning */}
      <section className="mx-auto max-w-2xl px-5 pb-28 lg:px-8">
        <p className="mb-10 text-center font-mono text-[11px] uppercase tracking-wide2 text-sand">
          <span className="mr-2">✳</span>The meaning
        </p>

        <p className="text-center font-display text-[28px] font-light leading-[1.3] tracking-tight text-tp sm:text-[34px]">
          <span className="italic">Avait</span> means <span className="italic">had</span> in
          French — the past tense of <span className="italic">to have</span>. The whole name
          lives inside that one word.
        </p>

        <div className="mx-auto mt-12 flex max-w-xl flex-col gap-6 text-center font-sans text-[15px] leading-[1.8] text-ts">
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
        </div>
      </section>
    </div>
  )
}
