import { motion } from 'framer-motion'

export function Experience() {
  return (
    <section className="bg-gradient-to-b from-surface-soft to-black py-16 text-slate-900 md:py-20">
      <div className="mx-auto max-w-5xl px-6 md:px-8">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-dark">
            Elevate your
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-slate-900 md:text-3xl">
            Experience
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <motion.div
            className="rounded-3xl bg-white p-6 shadow-soft"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <h3 className="mb-1 text-sm font-semibold text-slate-700">
              Designed for players
            </h3>
            <p className="mb-4 text-sm text-slate-500">
              See your upcoming fixtures, recent results, and streak in one
              glance.
            </p>
            <div className="mt-4 h-24 rounded-2xl bg-gradient-to-r from-primary/15 via-secondary/10 to-transparent border border-slate-100" />
          </motion.div>

          <motion.div
            className="rounded-3xl bg-white p-6 shadow-soft"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h3 className="mb-1 text-sm font-semibold text-slate-700">
              Performance at a glance
            </h3>
            <p className="mb-4 text-sm text-slate-500">
              Monitor serve %, unforced errors, and key rallies to spot trends
              quickly.
            </p>
            <div className="mt-4 h-24 rounded-2xl bg-gradient-to-r from-secondary/15 via-primary/10 to-transparent border border-slate-100" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}


