import Reveal from './Reveal'
import { announcement } from '../data/content'

function CompassRose() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 400" className="spin-slow absolute left-1/2 top-1/2 h-[140%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 text-gold opacity-[0.12] md:h-[170%]">
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="200" cy="200" r="190" /><circle cx="200" cy="200" r="160" strokeDasharray="2 8" /><circle cx="200" cy="200" r="110" />
        {Array.from({ length: 36 }).map((_, i) => <line key={i} x1="200" y1="8" x2="200" y2={i % 3 === 0 ? 28 : 18} transform={`rotate(${i * 10} 200 200)`} />)}
      </g>
      <path d="M200 40l18 142 142 18-142 18-18 142-18-142-142-18 142-18z" fill="currentColor" opacity=".5" />
    </svg>
  )
}

export default function Announcement() {
  return (
    <section id="soon" className="relative overflow-hidden bg-forest px-5 py-28 text-ivory md:px-10 md:py-44">
      <CompassRose />
      <div className="relative mx-auto max-w-4xl text-center">
        <Reveal>
          <p className="label mb-8 text-gold-soft">{announcement.label}</p>
          <h2 className="font-serif text-5xl font-medium leading-[1.02] md:text-8xl">{announcement.heading}</h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mx-auto mt-10 max-w-xl text-base leading-relaxed text-ivory/80 md:text-lg">{announcement.text}</p>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="label mt-14 inline-block border-y border-gold/60 px-6 py-5 text-gold-soft md:px-12 md:text-sm">{announcement.badge}</p>
        </Reveal>
      </div>
    </section>
  )
}
