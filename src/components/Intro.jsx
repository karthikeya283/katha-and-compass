import Reveal from './Reveal'
import { intro } from '../data/content'

export default function Intro() {
  return (
    <section id="story" className="relative bg-ivory px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-5">
          <p className="label mb-6 flex items-center gap-4 text-terracotta"><span className="h-px w-10 bg-terracotta" aria-hidden="true" />{intro.label}</p>
          <h2 className="font-serif text-5xl font-medium leading-[1.02] text-forest md:text-7xl">{intro.heading}</h2>
        </Reveal>

        <div className="md:col-span-6 md:col-start-7 md:pt-10">
          <Reveal delay={0.1}>
            <p className="font-serif text-2xl leading-snug text-ink/85 md:text-[1.75rem]">{intro.text}</p>
          </Reveal>
          <dl className="mt-12 grid gap-8 border-t border-forest/15 pt-10 sm:grid-cols-2">
            {intro.pillars.map((p, i) => (
              <Reveal key={p.title} delay={0.2 + i * 0.12}>
                <dt className="font-serif text-3xl italic text-terracotta">{p.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink/70">{p.body}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
