import { useEffect } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Header } from './components/Header'
import { Home } from './components/Home'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'

export default function App() {
  // The page is drawn after the browser has looked for the #link in the address, so go there now.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.fonts.ready.then(() => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' }))
  }, [])

  return (
    <>
      <a
        href="#main"
        className="fixed top-2 left-3 z-50 -translate-y-20 border border-ink bg-paper px-4 py-2 focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Home />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
    </>
  )
}
