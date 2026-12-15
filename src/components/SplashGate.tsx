import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Button } from '@/components/ui/button'
import { prefersReducedMotion } from '@/lib/utils'

// the brand heart (public/favicon.svg)
const HEART = 'M50 88 C20 65 8 45 8 30 C8 16 19 8 30 8 C39 8 46 13 50 20 C54 13 61 8 70 8 C81 8 92 16 92 30 C92 45 80 65 50 88 Z'

export function SplashGate() {
  const [open, setOpen] = useState(() => sessionStorage.getItem('bw-entered') !== '1')
  const ref = useRef<HTMLDivElement>(null)

  // A real modal: while the gate is up every sibling is inert (no focus, no clicks, hidden from
  // assistive tech) and focus starts on the only action.
  useEffect(() => {
    const el = ref.current
    const parent = el?.parentElement
    if (!open || !el || !parent) return
    const locked = new Set<Element>()
    const lock = () => {
      for (const sibling of Array.from(parent.children)) {
        if (sibling === el || sibling.hasAttribute('inert')) continue
        sibling.setAttribute('inert', '')
        locked.add(sibling)
      }
    }
    lock()
    // siblings that mount later (e.g. the timed designer toast) get locked too
    const observer = new MutationObserver(lock)
    observer.observe(parent, { childList: true })
    el.querySelector<HTMLButtonElement>('.splash-enter')?.focus({ preventScroll: true })
    return () => {
      observer.disconnect()
      locked.forEach((sibling) => sibling.removeAttribute('inert'))
    }
  }, [open])

  useEffect(() => {
    if (!open || !ref.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from('.splash-arch', { opacity: 0, scale: 0.94, y: 20, duration: 1.1 })
        .from('.splash-item', { y: 22, opacity: 0, stagger: 0.12, duration: 0.8 }, 0.25)
    }, ref)
    return () => ctx.revert()
  }, [open])

  if (!open) return null

  const enter = () => {
    sessionStorage.setItem('bw-entered', '1')
    // lets the hero play its entrance as the gate opens
    window.dispatchEvent(new Event('bw:enter'))
    if (prefersReducedMotion() || !ref.current) {
      setOpen(false)
      return
    }
    gsap.to(ref.current, {
      clipPath: 'circle(0% at 50% 50%)',
      duration: 0.9,
      ease: 'power3.inOut',
      onComplete: () => setOpen(false),
    })
    // safety net: never trap the visitor if the tween can't run
    window.setTimeout(() => setOpen(false), 1100)
  }

  return (
    <div
      ref={ref}
      id="splash-gate"
      role="dialog"
      aria-modal="true"
      aria-labelledby="splash-title"
      aria-describedby="splash-desc"
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-plum px-5 py-10 text-center"
      style={{ clipPath: 'circle(150% at 50% 50%)' }}
    >
      {/* warm glow behind the arch, like light through an adobe doorway at dusk */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_42%,rgb(255_46_147/0.3),transparent_72%),radial-gradient(70%_40%_at_50%_105%,rgb(217_72_26/0.32),transparent_70%)]"
      />

      <div className="splash-arch relative w-[min(100%,24rem)] rounded-t-full border border-white/15 p-2 sm:p-2.5">
        <div className="relative flex flex-col items-center rounded-t-full border border-bubblegum/45 bg-[linear-gradient(180deg,rgb(255_138_197/0.14),rgb(255_255_255/0.02)_55%)] px-6 pt-20 pb-11 sm:px-10 sm:pt-24 sm:pb-12">
          <div aria-hidden className="splash-item flex items-center gap-3 text-bubblegum">
            <span className="h-px w-10 bg-current opacity-50" />
            <svg viewBox="0 0 100 100" className="size-5 text-hotpink">
              <path d={HEART} fill="currentColor" />
            </svg>
            <span className="h-px w-10 bg-current opacity-50" />
          </div>
          <p
            id="splash-title"
            className="splash-item mt-6 font-script text-[3.6rem] leading-[1.05] text-white sm:text-7xl"
          >
            Brandy's Whirl
          </p>
          <p id="splash-desc" className="splash-item mt-5 max-w-[17rem] text-lg leading-relaxed text-white/80">
            A glimpse into the life I love creating. For grown-ups only, 18+.
          </p>
          <Button
            onClick={enter}
            size="lg"
            className="splash-item splash-enter mt-9 focus-visible:outline-bubblegum focus-visible:ring-bubblegum/40"
          >
            Come On In
          </Button>
        </div>
      </div>
    </div>
  )
}
