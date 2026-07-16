import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ButtonLink } from '@/components/ui/button'
import { LINKS, OF_LABEL, EXTERNAL } from '@/lib/constants'
import { prefersReducedMotion } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

export function Navbar() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top -60',
        onUpdate: (self) => {
          ref.current?.classList.toggle('nav-scrolled', self.scroll() > 60)
        },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <header
      ref={ref}
      className="fixed inset-x-0 top-0 z-10 bg-cream/35 backdrop-blur-sm transition-colors duration-300 [&.nav-scrolled]:bg-cream/85 [&.nav-scrolled]:backdrop-blur-md [&.nav-scrolled]:shadow-[0_10px_30px_-18px_rgb(61_12_47/0.35)]"
    >
      <nav className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-4 sm:px-8">
        <a href="#top" className="font-script text-3xl text-hotpink leading-[1.3] pb-1">
          Brandy's Whirl
        </a>
        <ButtonLink href={LINKS.onlyfans} {...EXTERNAL} size="sm">
          {OF_LABEL}
        </ButtonLink>
      </nav>
    </header>
  )
}
