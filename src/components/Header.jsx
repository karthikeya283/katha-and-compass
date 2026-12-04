import { useEffect, useState } from 'react'
import Logo from './Logo'
import { nav } from '../data/content'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = open ? 'hidden' : ''
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? 'bg-ivory/95 shadow-[0_1px_0_rgba(31,58,46,.12)] backdrop-blur' : 'bg-transparent'}`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-10">
        {/* Logo sits on an ivory plate over the hero so the supplied artwork is never recoloured */}
        <a href="#top" aria-label="Katha & Compass — home" className={`focus-ring rounded-lg transition-all duration-500 ${solid ? 'px-0' : 'bg-ivory/95 px-3 py-1.5 shadow-lg'}`}>
          <Logo className="h-10 md:h-11" />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-10 md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className={`label focus-ring relative transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full ${solid ? 'text-forest' : 'text-ivory'}`}>{n.label}</a>
          ))}
          <span className={`label inline-flex items-center gap-2 rounded-full border px-4 py-2 ${solid ? 'border-terracotta/50 text-terracotta' : 'border-gold/60 text-gold-soft'}`}>
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />Coming Soon
          </span>
        </nav>

        <button type="button" className={`focus-ring flex h-11 w-11 items-center justify-center rounded-full md:hidden ${solid ? 'text-forest' : 'text-ivory'}`} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <span className="relative block h-3.5 w-6">
            <span className={`absolute left-0 h-px w-6 bg-current transition-all duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 top-3.5 h-px w-6 bg-current transition-all duration-300 ${open ? 'top-1.5 -rotate-45' : ''}`} />
          </span>
        </button>
      </div>

      <div id="mobile-menu" hidden={!open} className="border-t border-forest/10 bg-ivory px-5 pb-10 pt-6 md:hidden" style={{ height: 'calc(100vh - 5rem)' }}>
        <ul className="space-y-1">
          {nav.map((n) => (
            <li key={n.href}><a href={n.href} onClick={() => setOpen(false)} className="focus-ring block border-b border-forest/10 py-5 font-serif text-3xl text-forest">{n.label}</a></li>
          ))}
        </ul>
        <p className="label mt-8 inline-flex items-center gap-2 text-terracotta"><span className="pulse-dot h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />Coming Soon</p>
      </div>
    </header>
  )
}
