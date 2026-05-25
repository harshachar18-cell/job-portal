import type { ReactNode } from 'react'
import { valueProps } from '../data/portfolio'

const icons: Record<string, ReactNode> = {
  stack: (
    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 3m0 0l3-3m-3 3v10.5M3 12h18" />
    </svg>
  ),
  ml: (
    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
    </svg>
  ),
  solve: (
    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m1.5.189a6.01 6.01 0 00-3.75-1.5M12 18V9.75m0 0a6.01 6.01 0 00-1.5-.189M12 9.75a6.01 6.01 0 011.5-.189M12 9.75V5.25" />
    </svg>
  ),
  team: (
    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l-.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
    </svg>
  ),
}

export function WhyHireMe() {
  return (
    <section className="section-padding relative border-y border-white/5 bg-gradient-to-b from-transparent via-cyan-900/5 to-transparent overflow-hidden">
      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] opacity-30" />
      
      {/* Floating Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[800px] bg-cyan-500/5 blur-[150px] pointer-events-none rounded-full" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-16 text-center md:mb-24 reveal">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-bold tracking-[0.2em] text-violet-400 uppercase shadow-[0_0_10px_rgba(139,92,246,0.2)]">
            For Recruiters
          </p>
          <h2 className="font-display text-4xl font-extrabold text-white md:text-5xl lg:text-6xl tracking-tight">
            Why <span className="text-gradient drop-shadow-[0_0_15px_rgba(6,182,212,0.3)]">Hire Me?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400 font-light">
            What I bring to your team — technical depth, real projects, and a relentless drive to deliver impact.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((item, index) => (
            <article
              key={item.title}
              className={`glass hover-glow group relative overflow-hidden rounded-3xl p-8 transition-all duration-500 reveal ${
                index % 2 !== 0 ? 'lg:translate-y-8' : ''
              }`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/0 to-violet-500/0 opacity-0 transition-opacity duration-500 group-hover:from-cyan-500/5 group-hover:to-violet-500/5 group-hover:opacity-100" />
              
              <div className="relative z-10 mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/10 to-violet-500/10 border border-cyan-500/20 text-cyan-400 transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] group-hover:border-cyan-400">
                {icons[item.icon]}
              </div>
              
              <h3 className="relative z-10 font-display text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">{item.title}</h3>
              <p className="relative z-10 text-sm leading-relaxed text-zinc-400 font-light group-hover:text-zinc-300 transition-colors">{item.description}</p>
              
              <div className="absolute -bottom-6 -right-4 text-white/5 font-display text-9xl font-extrabold select-none pointer-events-none transition-transform duration-700 group-hover:scale-110 group-hover:-translate-y-4 group-hover:text-violet-500/10">
                0{index + 1}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
