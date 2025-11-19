import { motion } from 'framer-motion'

const steps = [
  {
    label: 'Step 1',
    title: 'Create your match & invite players',
  },
  {
    label: 'Step 2',
    title: 'Add scoring format & key rules',
  },
  {
    label: 'Step 3',
    title: 'Track live rallies as you play',
  },
  {
    label: 'Step 4',
    title: 'Review insights and share results',
  },
]

export function HowItWorks() {
  return (
    <section className="bg-black pb-16 pt-4 text-white md:pb-20 md:pt-6">
      <div className="mx-auto max-w-4xl px-6 md:px-8">
        <div className="mb-8 text-center">
          <h2 className="font-display text-2xl font-semibold md:text-3xl">
            How It Works
          </h2>
          <p className="mt-3 text-sm text-white/60 md:text-base">
            Simple to start, powerful when the match begins.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {steps.map((step, index) => (
            <motion.div
              key={step.label}
              className="rounded-2xl bg-surface-dark px-5 py-4 text-left shadow-soft"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: 0.1 + index * 0.08, duration: 0.45 }}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-secondary">
                {step.label}
              </p>
              <p className="mt-2 text-sm font-medium text-white md:text-[15px]">
                {step.title}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}


