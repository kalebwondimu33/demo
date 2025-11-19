import { motion } from 'framer-motion'

export function CompetitiveEdge() {
  return (
    <section className="bg-black py-16 text-white md:py-20">
      <div className="mx-auto max-w-5xl px-6 md:px-8">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary">
            Explore your
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold md:text-3xl">
            Competitive Edge
          </h2>
          <p className="mt-3 text-sm text-white/65 md:text-base">
            Visualise rallies, track key stats, and understand your performance at
            a glance.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              title: 'Move with intent',
              description:
                'Monitor your court coverage, shot selection, and momentum to stay one step ahead.',
            },
            {
              title: 'Track your success',
              description:
                'Serve accuracy, winners, errors, and more — all captured automatically during play.',
            },
          ].map((card, index) => (
            <motion.div
              key={card.title}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-surface-muted to-black/80 p-6 shadow-soft md:p-7"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: 0.1 + index * 0.1, duration: 0.5 }}
            >
              <div className="mb-4 inline-flex rounded-full bg-white/8 px-3 py-1 text-[11px] font-medium text-secondary">
                {index === 0 ? 'Match visualisation' : 'Performance metrics'}
              </div>
              <h3 className="mb-2 text-lg font-semibold md:text-xl">
                {card.title}
              </h3>
              <p className="text-sm text-white/70">{card.description}</p>

              <div className="mt-5 h-28 rounded-2xl bg-gradient-to-r from-primary/15 via-secondary/10 to-transparent border border-white/5" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}


