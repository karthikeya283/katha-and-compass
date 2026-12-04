import { useEffect, useState } from 'react'

export default function Preloader({ onDone }) {
  const [phase, setPhase] = useState('show') // show → hide → gone
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const min = reduce ? 0 : 1400
    const t0 = performance.now()
    const finish = () => {
      const wait = Math.max(0, min - (performance.now() - t0))
      setTimeout(() => { setPhase('hide'); onDone(); setTimeout(() => setPhase('gone'), 900) }, wait)
    }
    if (document.readyState === 'complete') finish()
    else window.addEventListener('load', finish, { once: true })
    return () => window.removeEventListener('load', finish)
  }, [onDone])

  if (phase === 'gone') return null
  return (
    <div aria-hidden="true" className={`fixed inset-0 z-[90] flex flex-col items-center justify-center bg-forest-dark transition-opacity duration-700 ${phase === 'hide' ? 'pointer-events-none opacity-0' : 'opacity-100'}`}>
      <svg viewBox="0 0 64 64" className="h-16 w-16 text-gold">
        <circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" strokeWidth="1" />
        <g className="needle"><path d="M32 10l5 22-5 22-5-22z" fill="#B5603F" /><path d="M32 10l5 22H27z" fill="#E3CF9C" /></g>
      </svg>
      <p className="label mt-6 text-gold-soft">Katha &amp; Compass</p>
    </div>
  )
}
