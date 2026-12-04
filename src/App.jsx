import { useState } from 'react'
import Preloader from './components/Preloader'
import Header from './components/Header'
import Hero from './components/Hero'
import Intro from './components/Intro'
import Inspiration from './components/Inspiration'
import Announcement from './components/Announcement'
import Footer from './components/Footer'

export default function App() {
  const [ready, setReady] = useState(false)
  return (
    <div data-ready={ready}>
      <Preloader onDone={() => setReady(true)} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-ivory focus:px-4 focus:py-2">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Intro />
        <Inspiration />
        <Announcement />
      </main>
      <Footer />
    </div>
  )
}
