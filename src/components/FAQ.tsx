import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const questions = [
  {
    q: 'What is the difference between friendlies and ranked matches?',
    a: 'Friendlies let you experiment and practise without affecting your ranking. Ranked matches contribute to your season performance.',
  },
  {
    q: 'Can I create my own competitions?',
    a: 'Yes, build leagues, ladders, or tournaments with your own formats and scoring rules.',
  },
  {
    q: 'How do I track my performance?',
    a: 'Simply log rallies during play. The app aggregates stats like winners, errors, and serve percentage automatically.',
  },
  {
    q: 'Is there coaching for my key lessons?',
    a: 'You can share match reports with coaches and teammates so they can focus sessions on what matters most.',
  },
  {
    q: 'Is it free to use?',
    a: 'The core match tracking is free. Advanced analytics and team features are available on the Pro plan.',
  },
]

export function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      className="bg-white py-16 text-slate-900 md:py-20"
    >
      <div className="mx-auto max-w-4xl px-6 md:px-8">
        <div className="mb-8 text-center">
          <h2 className="font-display text-2xl font-semibold md:text-3xl">
            Frequently Asked
          </h2>
          <p className="mt-1 text-sm text-slate-500 md:text-base">Questions</p>
        </div>

        <div className="space-y-3">
          {questions.map((item, index) => {
            const isOpen = activeIndex === index
            return (
              <motion.button
                key={item.q}
                type="button"
                onClick={() => setActiveIndex(isOpen ? null : index)}
                className="flex w-full flex-col rounded-2xl bg-slate-50 px-5 py-4 text-left shadow-sm transition hover:bg-slate-100"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ delay: 0.05 * index, duration: 0.4 }}
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-medium text-slate-800">
                    {item.q}
                  </p>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-semibold text-slate-500 shadow">
                    {isOpen ? '-' : '+'}
                  </span>
                </div>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.p
                      key="content"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="mt-2 text-xs text-slate-600 md:text-sm"
                    >
                      {item.a}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}


