import { useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import Lenis from 'lenis'
import { GlassHero } from './components/GlassHero'
import { ScrollWallsShowcase } from './components/ScrollWallsShowcase'
import { ProjectGallery } from './components/ProjectGallery'
import { ExperienceAndCraft } from './components/ExperienceAndCraft'
import { ContactSwitchFooter } from './components/ContactSwitchFooter'
import { ProjectDialog } from './components/ProjectDialog'
import type { ProjectItem } from './data/portfolio'

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    })

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = window.requestAnimationFrame(raf)
    }
    rafId = window.requestAnimationFrame(raf)

    return () => {
      window.cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-night text-porcelain">
        <a
          href="#projects"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-porcelain focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-night"
        >
          跳转到精选项目
        </a>

        <main>
          <GlassHero />
          <ScrollWallsShowcase onSelectProject={setSelectedProject} />
          <ProjectGallery onSelectProject={setSelectedProject} />
          <ExperienceAndCraft />
        </main>

        <ContactSwitchFooter />
        <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
      </div>
    </MotionConfig>
  )
}

export default App
