import Reveal from './Reveal'
import { inspiration } from '../data/content'

function Card({ item, delay }) {
  return (
    <Reveal as="figure" delay={delay} className={`group ${item.span}`}>
      <div className={`relative overflow-hidden rounded-sm bg-forest ${item.ratio}`}>
        <img src={item.src} alt={item.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-forest-dark/70 via-transparent to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-90" />
        <span className="label absolute left-5 top-5 rounded-full border border-ivory/50 px-3 py-1 text-ivory backdrop-blur-sm">{item.no}</span>
      </div>
      <figcaption className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="font-serif text-3xl text-forest md:text-4xl">{item.title}</h3>
          <p className="mt-1 text-sm text-ink/65">{item.caption}</p>
        </div>
        <span aria-hidden="true" className="mt-3 h-px w-10 shrink-0 bg-terracotta transition-all duration-500 group-hover:w-20" />
      </figcaption>
    </Reveal>
  )
}

export default function Inspiration() {
  return (
    <section id="inspiration" className="bg-ivory-deep px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <div>
            <p className="label mb-6 flex items-center gap-4 text-terracotta"><span className="h-px w-10 bg-terracotta" aria-hidden="true" />{inspiration.label}</p>
            <h2 className="max-w-2xl font-serif text-5xl font-medium leading-[1.02] text-forest md:text-7xl">{inspiration.heading}</h2>
          </div>
          <p className="max-w-xs font-serif text-xl italic text-ink/70">{inspiration.note}</p>
        </Reveal>

        <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-12">
          {inspiration.items.map((item, i) => <Card key={item.id} item={item} delay={(i % 2) * 0.12} />)}
        </div>
      </div>
    </section>
  )
}
