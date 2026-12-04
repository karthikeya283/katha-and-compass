import Logo from './Logo'
import { brand, socials } from '../data/content'

export default function Footer() {
  return (
    <footer className="bg-ivory px-5 py-14 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <Logo className="mx-auto h-12 md:mx-0" />
          <p className="mt-3 font-serif text-xl italic text-terracotta">{brand.tagline}</p>
        </div>

        {socials.length > 0 && (
          <ul className="flex gap-3">
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="focus-ring label flex h-11 items-center rounded-full border border-forest/30 px-5 text-forest transition-colors hover:bg-forest hover:text-ivory">{s.name}</a>
              </li>
            ))}
          </ul>
        )}

        <p className="text-xs text-ink/60">© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
