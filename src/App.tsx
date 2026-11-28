import { useEffect, useState } from 'react'
import { About } from './components/About'
import { CommandPalette } from './components/CommandPalette'
import { Contact } from './components/Contact'
import { CustomCursor } from './components/CustomCursor'
import { DevTerminal } from './components/DevTerminal'
import { Achievements, Certificates, Experience } from './components/Experience'
import { EasterEgg } from './components/EasterEgg'
import { BackToTop, Footer } from './components/Footer'
import { GithubHeatmap } from './components/GithubHeatmap'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { ScrollProgress } from './components/ScrollProgress'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { TechTicker } from './components/TechTicker'
import { navItems } from './data'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [activeId, setActiveId] = useState('home')
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const ids = navItems.map((item) => item.id)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActiveId(visible.target.id)
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0.1, 0.25, 0.5] },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 640)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="site-shell">
      <ScrollProgress />
      <CustomCursor />
      <Navbar
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        activeId={activeId}
        onOpenPalette={() => setPaletteOpen(true)}
      />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <main>
        <Hero />
        <TechTicker />
        <About />
        <DevTerminal />
        <Skills />
        <GithubHeatmap />
        <Projects />
        <Experience />
        <Achievements />
        <Certificates />
        <Contact />
      </main>
      <Footer />
      <EasterEgg />
      <BackToTop visible={showTop} />
    </div>
  )
}

export default App
