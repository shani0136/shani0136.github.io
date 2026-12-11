import Navbar, { navItems } from './components/Navbar'
import BackToTop from './components/BackToTop'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Timeline from './sections/Timeline'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import { useTheme } from './hooks/useTheme'
import { useActiveSection } from './hooks/useActiveSection'

const sectionIds = navItems.map((item) => item.id)

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const { activeSection, selectSection } = useActiveSection(sectionIds)

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-clip text-[var(--text-primary)]">
      <Navbar
        activeSection={activeSection}
        onSelectSection={selectSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Timeline />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </div>
  )
}
