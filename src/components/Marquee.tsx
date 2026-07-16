import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

const ITEMS = [
  'Artist',
  'Radio Personality',
  'Voice Artist',
  'Up-and-Coming Actress',
  'Painter',
  'Traveler',
  'Scuba Diver',
  'Four Languages',
  'New Mexico Roots',
]

// GSAP-driven loop whose speed reacts to scroll velocity, then eases back to cruise.
export function Marquee() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const track = ref.current.querySelector<HTMLDivElement>('.marquee-track-js')
    if (!track) return
    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      const loop = gsap.to(track, { xPercent: -50, ease: 'none', duration: 26, repeat: -1 })
      ScrollTrigger.create({
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const boost = gsap.utils.clamp(1, 4, 1 + Math.abs(self.getVelocity()) / 900)
          gsap.to(loop, { timeScale: boost, duration: 0.2, overwrite: true })
          gsap.to(loop, { timeScale: 1, duration: 1.4, ease: 'power2.out', delay: 0.25, overwrite: false })
        },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const row = ITEMS.map((item, i) => (
    <span key={i} className="mx-5 inline-flex items-center gap-5 text-lg font-bold uppercase tracking-wide">
      {item} <span aria-hidden className="text-bubblegum">✦</span>
    </span>
  ))

  return (
    <div
      ref={ref}
      className="overflow-hidden bg-plum py-4 text-white"
      aria-label="Brandy is an artist, radio personality, voice artist, up-and-coming actress, painter, traveler and scuba diver who speaks four languages"
    >
      <div className="marquee-track marquee-track-js flex w-max whitespace-nowrap">
        <div aria-hidden>{row}</div>
        <div aria-hidden>{row}</div>
      </div>
    </div>
  )
}
