import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ButtonLink } from '@/components/ui/button'
import { LINKS, OF_LABEL, EXTERNAL } from '@/lib/constants'
import { prefersReducedMotion } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

export function FloatingCta() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const el = ref.current
    if (prefersReducedMotion()) {
      // Tailwind v4's translate-y-24 sets the CSS `translate` property, which stacks on top of
      // `transform`, so both must be cleared or the button stays parked below the screen
      el.style.translate = 'none'
      el.style.transform = 'none'
      el.style.opacity = '1'
      return
    }
    const ctx = gsap.context(() => {
      const show = gsap.to(el, { y: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.6)', paused: true })
      let pastAbout = false
      let hideZones = 0
      const update = () => {
        if (pastAbout && hideZones === 0) show.play()
        else show.reverse()
      }
      ScrollTrigger.create({
        trigger: '#about',
        start: 'top 60%',
        onEnter: () => { pastAbout = true; update() },
        onLeaveBack: () => { pastAbout = false; update() },
      })
      // hide while a section with its own big OnlyFans CTA is on screen, so the button never doubles up
      for (const zone of ['#links', '#whirl-inside']) {
        ScrollTrigger.create({
          trigger: zone,
          start: 'top 75%',
          end: 'bottom 40%',
          onToggle: (self) => { hideZones += self.isActive ? 1 : -1; update() },
        })
      }
    })
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref} className="fixed bottom-4 right-4 z-40 translate-y-24 opacity-0 sm:bottom-6 sm:right-6">
      <ButtonLink href={LINKS.onlyfans} {...EXTERNAL} className="h-14 shadow-2xl">
        {OF_LABEL} 💋
      </ButtonLink>
    </div>
  )
}
