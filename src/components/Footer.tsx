export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black py-10 text-center text-xs text-white/50">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-6 md:px-8">
        <div className="text-[11px] uppercase tracking-[0.25em] text-white/40">
          Pahlawan. <span className="text-primary">Empowered.</span>
        </div>
        <button className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2 text-xs font-semibold text-black shadow-soft transition hover:bg-primary-dark">
          Download the app now
        </button>
        <p className="text-[11px] text-white/40">
          © {new Date().getFullYear()} Match Elevate. All rights reserved.
        </p>
      </div>
    </footer>
  )
}


