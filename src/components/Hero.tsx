import { motion } from 'framer-motion'

const heroVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-hero-gradient pb-20 pt-24 text-white md:pb-28 md:pt-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,0,0,0.35),transparent_55%)]" />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-6 text-center md:px-8">
        <motion.div
          className="mb-6 flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium tracking-[0.2em] text-secondary backdrop-blur"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block h-1 w-1 rounded-full bg-secondary" />
          <span>RACKET SPORTS PERFORMANCE</span>
        </motion.div>

        <motion.h1
          className="mb-4 max-w-2xl font-display text-3xl font-semibold leading-tight md:text-5xl"
          variants={heroVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          Challenge. <span className="text-primary">Compete.</span> Win.
        </motion.h1>

        <motion.p
          className="mb-8 max-w-xl text-sm text-white/70 md:text-base"
          variants={heroVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.15, duration: 0.6, ease: 'easeOut' }}
        >
          Track every rally, every point, and every performance. Elevate your game
          with data-driven insights designed for players and coaches.
        </motion.p>

        <motion.div
          className="mb-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          variants={heroVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3, duration: 0.6, ease: 'easeOut' }}
        >
          <button className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-sm font-semibold text-black shadow-soft transition hover:bg-primary-dark">
            Download the app
          </button>
          <button className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-3 text-sm font-semibold text-white/90 backdrop-blur transition hover:border-white/40 hover:bg-white/5">
            Discover more
          </button>
        </motion.div>

        <motion.div
          className="flex items-center justify-center gap-3 text-[10px] text-white/60 md:text-xs"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5 }}
        >
          <span className="h-1 w-1 rounded-full bg-primary" />
          <span>Trusted by competitive players and coaches worldwide</span>
        </motion.div>
      </div>
    </section>
  )
}


