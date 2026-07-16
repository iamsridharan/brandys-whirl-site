import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Button } from '@/components/ui/button'
import { prefersReducedMotion } from '@/lib/utils'

export function SplashGate() {
  const [open, setOpen] = useState(() => sessionStorage.getItem('bw-entered') !== '1')
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open || !ref.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.splash-item', { y: 26, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out' })
    }, ref)
    return () => ctx.revert()
  }, [open])

  if (!open) return null

  const enter = () => {
    sessionStorage.setItem('bw-entered', '1')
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
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-gradient-to-br from-blush via-cream to-bubblegum px-6 text-center"
      style={{ clipPath: 'circle(150% at 50% 50%)' }}
    >
      <p className="splash-item font-script text-6xl sm:text-8xl text-hotpink leading-[1.2] pb-2">
        Brandy's Whirl
      </p>
      <p className="splash-item max-w-sm text-lg text-plum/80">
        A glimpse into the life I love creating. For grown-ups only, 18+.
      </p>
      <Button onClick={enter} size="lg" className="splash-item">
        Come On In
      </Button>
    </div>
  )
}
