import { useEffect } from 'react'
import { LightboxProvider } from '@/components/Lightbox'
import { ProcessMap } from '@/components/ProcessMap'
import { STAGE_IDS } from '@/content/stages'
import { scrollToId, startSmoothScroll } from '@/lib/smooth-scroll'
import { useActiveSection } from '@/lib/use-active-section'
import { BuiltApp } from '@/sections/BuiltApp'
import { Footer } from '@/sections/Footer'
import { Hero } from '@/sections/Hero'
import { Hifi } from '@/sections/Hifi'
import { Lofi } from '@/sections/Lofi'
import { Problem } from '@/sections/Problem'
import { Reflection } from '@/sections/Reflection'
import { Research } from '@/sections/Research'

export function App() {
  const active = useActiveSection(STAGE_IDS)

  useEffect(() => {
    startSmoothScroll()
    // A link to a stage (for example …/#research) opens at that stage.
    const id = window.location.hash.slice(1)
    if (id && STAGE_IDS.includes(id)) {
      const t = window.setTimeout(() => scrollToId(id), 150)
      return () => window.clearTimeout(t)
    }
  }, [])

  return (
    <LightboxProvider>
      <a className="skip-link" href="#main">
        Skip to the case study
      </a>
      <Hero />
      <main id="main" tabIndex={-1}>
        <div className="shell case">
          <nav className="rail" aria-label="Case study stages">
            <ProcessMap active={active} />
          </nav>
          <div className="sections">
            <Problem />
            <Research />
            <Lofi />
            <Hifi />
            <BuiltApp />
            <Reflection />
          </div>
        </div>
      </main>
      <Footer />
    </LightboxProvider>
  )
}
