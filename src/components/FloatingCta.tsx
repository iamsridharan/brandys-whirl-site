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
    const el = ref.current
    if (!el) return
    // Same show/hide rules with or without motion; reduced motion just swaps the slide for an
    // instant toggle. Tailwind v4's translate-y-24 sets the CSS `translate` property (it stacks
    // on top of `transform`), so it is cleared by hand there. autoAlpha / visibility keep the
    // hidden button out of the tab order.
    const reduced = prefersReducedMotion()
    if (reduced) el.style.translate = 'none'
    let show: gsap.core.Tween | undefined
    let pastAbout = false
    let hideZones = 0
    const update = () => {
      const on = pastAbout && hideZones === 0
      if (reduced) {
        el.style.opacity = on ? '1' : '0'
        el.style.visibility = on ? 'visible' : 'hidden'
      } else if (on) show?.play()
      else show?.reverse()
    }
    const ctx = gsap.context(() => {
      if (!reduced) show = gsap.to(el, { y: 0, autoAlpha: 1, duration: 0.5, ease: 'back.out(1.6)', paused: true })
      ScrollTrigger.create({
        trigger: '#about',
        start: 'top 60%',
        onEnter: () => { pastAbout = true; update() },
        onLeaveBack: () => { pastAbout = false; update() },
      })
      // hide while a section with its own big OnlyFans CTA is on screen, so the button never doubles up
      for (const zone of ['#links', '.banner-copy', '#whirl-inside']) {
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
    // offsets respect the iPhone home bar / landscape notch; the white ring keeps the pill
    // legible when it floats over the pink banner or a photo
    <div
      ref={ref}
      className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] invisible z-40 translate-y-24 opacity-0 sm:right-[max(1.5rem,env(safe-area-inset-right))] sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))]"
    >
      <ButtonLink
        href={LINKS.onlyfans}
        {...EXTERNAL}
        className="h-14 px-7 ring-2 ring-white/80 shadow-[inset_0_1px_0_rgb(255_255_255/0.28),0_18px_40px_-12px_rgb(61_12_47/0.6)] hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.28),0_24px_46px_-12px_rgb(61_12_47/0.7)] focus-visible:ring-white"
      >
        {OF_LABEL} <span aria-hidden>💋</span>
      </ButtonLink>
    </div>
  )
}
