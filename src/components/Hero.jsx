import { hero, brand } from '../data/content'

export default function Hero() {
  const d = (n) => ({ '--d': `${n}s` })
  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden bg-forest-dark text-ivory">
      <img src={hero.image} alt={hero.imageAlt} fetchPriority="high" className="kenburns absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-forest-dark/80 via-forest-dark/5 to-forest-dark/35" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-forest-dark/45 via-transparent to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-32 md:px-10 md:pb-28">
        <p className="rise label mb-6 flex items-center gap-4 text-gold-soft" style={d(0.1)}>
          <span className="h-px w-10 bg-gold" aria-hidden="true" />{hero.label}
        </p>

        <h1 className="font-serif text-[clamp(3rem,10.5vw,8.5rem)] font-medium leading-[0.95] tracking-tight">
          {hero.headingLines.map((line, i) => (
            <span key={line} className="rise block" style={d(0.3 + i * 0.18)}>
              {i === hero.headingLines.length - 1 ? <em className="font-normal italic text-gold-soft">{line}</em> : line}
            </span>
          ))}
        </h1>

        <p className="rise mt-8 max-w-xl text-base leading-relaxed text-ivory/85 md:text-lg" style={d(1)}>{hero.text}</p>

        <div className="rise mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8" style={d(1.2)}>
          {/* Status badge, intentionally not a button: there is nothing to click yet */}
          <p className="label inline-flex items-center gap-3 rounded-full bg-terracotta px-8 py-4 text-ivory shadow-xl shadow-black/30">
            <span className="pulse-dot h-2 w-2 rounded-full bg-ivory" aria-hidden="true" />{hero.cta}
          </p>
          <p className="font-serif text-xl italic text-gold-soft">{hero.note}</p>
        </div>
      </div>

      <div aria-hidden="true" className="absolute bottom-6 right-6 hidden flex-col items-center gap-3 md:flex lg:right-10">
        <span className="label [writing-mode:vertical-rl] text-ivory/60">{brand.tagline}</span>
        <span className="scrollcue block h-14 w-px bg-gold" />
      </div>
    </section>
  )
}
