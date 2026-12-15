import { SplashGate } from '@/components/SplashGate'
import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { Marquee } from '@/components/Marquee'
import { About } from '@/components/About'
import { ConnectHub } from '@/components/ConnectHub'
import { Roots } from '@/components/Roots'
import { TravelCollage } from '@/components/TravelCollage'
import { CtaBanner } from '@/components/CtaBanner'
import { LifestyleBento } from '@/components/LifestyleBento'
import { CameraRoll } from '@/components/CameraRoll'
import { Languages } from '@/components/Languages'
import { OnlyFansSection } from '@/components/OnlyFansSection'
import { Footer } from '@/components/Footer'
import { FloatingCta } from '@/components/FloatingCta'
import { WhirlRibbon } from '@/components/WhirlRibbon'
import { PageSparkles } from '@/components/PageSparkles'
import { DesignerPopup } from '@/components/DesignerPopup'

function App() {
  return (
    <div className="grain">
      <SplashGate />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-plum focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <PageSparkles />
      <main id="main" tabIndex={-1} className="relative outline-none">
        <WhirlRibbon />
        <Hero />
        <Marquee />
        <About />
        <ConnectHub />
        <Roots />
        <TravelCollage />
        <CtaBanner />
        <LifestyleBento />
        <CameraRoll />
        <Languages />
        <OnlyFansSection />
      </main>
      <Footer />
      <FloatingCta />
      <DesignerPopup />
    </div>
  )
}

export default App
