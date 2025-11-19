import { Hero } from './components/Hero'
import { CompetitiveEdge } from './components/CompetitiveEdge'
import { HowItWorks } from './components/HowItWorks'
import { Experience } from './components/Experience'
import { FAQ } from './components/FAQ'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Simple top nav */}
      <header className="fixed inset-x-0 top-0 z-20 border-b border-white/5 bg-black/60 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3 md:px-8">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-full bg-gradient-to-br from-primary to-secondary" />
            <span className="text-xs font-semibold tracking-[0.25em] text-white/70">
              LAYAN
            </span>
          </div>
          <nav className="hidden items-center gap-6 text-[11px] uppercase tracking-[0.22em] text-white/60 md:flex">
            <a href="#edge" className="hover:text-white">
              Edge
            </a>
            <a href="#how" className="hover:text-white">
              How it works
            </a>
            <a href="#faq" className="hover:text-white">
              FAQ
            </a>
          </nav>
          <button className="rounded-full bg-primary px-4 py-1.5 text-[11px] font-semibold text-black shadow-soft hover:bg-primary-dark">
            Download
          </button>
        </div>
      </header>

      <main className="pt-20 md:pt-24">
        <Hero />
        <div id="edge">
          <CompetitiveEdge />
        </div>
        <div id="how">
          <HowItWorks />
        </div>
        <Experience />
        <FAQ />
      </main>

      <Footer />
    </div>
  )
}

export default App
