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
  'Multilingual',
  'New Mexico Roots',
]

// ITEMS has an odd count, so one pass would put two same-style items side by side at the loop
// seam. A row runs the list twice (18 slots) so the bold/italic alternation never breaks.
const SLOTS = [...ITEMS, ...ITEMS]

function Sparkle() {
  return (
    <svg viewBox="0 0 24 24" className="mx-6 size-3 shrink-0 text-hotpink sm:mx-8 sm:size-3.5">
      <path d="M12 0c.7 6.3 5 10.9 12 12-7 1.1-11.3 5.7-12 12-.7-6.3-5-10.9-12-12C7 10.9 11.3 6.3 12 0Z" fill="currentColor" />
    </svg>
  )
}

// GSAP-driven loop whose speed reacts to scroll velocity, then eases back to cruise.
// Hovering (or focusing inside) glides it to a stop.
export function Marquee() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const track = root.querySelector<HTMLDivElement>('.marquee-track-js')
    if (!track) return
    if (prefersReducedMotion()) return

    let loop: gsap.core.Tween | undefined
    let held = false
    const ctx = gsap.context(() => {
      loop = gsap.to(track, { xPercent: -50, ease: 'none', duration: 52, repeat: -1 })
      ScrollTrigger.create({
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          if (held || !loop) return
          const boost = gsap.utils.clamp(1, 4, 1 + Math.abs(self.getVelocity()) / 900)
          gsap.to(loop, { timeScale: boost, duration: 0.2, overwrite: true })
          gsap.to(loop, { timeScale: 1, duration: 1.4, ease: 'power2.out', delay: 0.25, overwrite: false })
        },
      })
    }, ref)

    const hold = () => {
      held = true
      if (loop) gsap.to(loop, { timeScale: 0, duration: 0.6, ease: 'power2.out', overwrite: true })
    }
    const release = () => {
      held = false
      if (loop) gsap.to(loop, { timeScale: 1, duration: 0.9, ease: 'power2.in', overwrite: true })
    }
    // touch: a finger landing on the band while scrolling shouldn't stall it
    const onEnter = (e: PointerEvent) => { if (e.pointerType === 'mouse') hold() }
    const onLeave = (e: PointerEvent) => { if (e.pointerType === 'mouse') release() }
    root.addEventListener('pointerenter', onEnter)
    root.addEventListener('pointerleave', onLeave)
    root.addEventListener('focusin', hold)
    root.addEventListener('focusout', release)
    return () => {
      root.removeEventListener('pointerenter', onEnter)
      root.removeEventListener('pointerleave', onLeave)
      root.removeEventListener('focusin', hold)
      root.removeEventListener('focusout', release)
      if (loop) gsap.killTweensOf(loop)
      ctx.revert()
    }
  }, [])

  // editorial rhythm: bold tracked caps, then a Playfair italic aside
  const row = SLOTS.map((item, i) => (
    <span key={i} className="inline-flex items-center">
      {i % 2 === 0 ? (
        <span className="text-[0.95rem] font-bold uppercase tracking-[0.2em] text-white sm:text-base">{item}</span>
      ) : (
        <span className="font-display text-[1.6rem] italic leading-none lowercase text-bubblegum sm:text-[1.85rem]">{item}</span>
      )}
      <Sparkle />
    </span>
  ))

  return (
    <div ref={ref} className="relative overflow-hidden border-y border-white/10 bg-plum py-4 sm:py-5">
      <p className="sr-only">
        Brandy is an artist, radio personality, voice artist, up-and-coming actress, painter, traveler and scuba
        diver: multilingual, with New Mexico roots.
      </p>
      <div className="marquee-track marquee-track-js flex w-max items-center whitespace-nowrap">
        <div aria-hidden className="flex items-center">{row}</div>
        <div aria-hidden className="flex items-center">{row}</div>
      </div>
    </div>
  )
}
