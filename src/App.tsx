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
      <Navbar />
      <PageSparkles />
      <main className="relative">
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
