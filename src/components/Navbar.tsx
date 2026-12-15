import { useEffect, useRef } from 'react'
import { ButtonLink } from '@/components/ui/button'
import { LINKS, OF_LABEL, EXTERNAL } from '@/lib/constants'

export function Navbar() {
  const ref = useRef<HTMLElement>(null)

  // The scrolled state is a legibility aid, not motion, so it applies under reduced motion too
  // (it used to hang off a ScrollTrigger that was skipped when motion was reduced).
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onScroll = () => el.classList.toggle('nav-scrolled', window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      ref={ref}
      className="fixed inset-x-0 top-0 z-10 border-b border-transparent transition-[background-color,border-color,box-shadow] duration-500 [&.nav-scrolled]:border-plum/10 [&.nav-scrolled]:bg-cream/85 [&.nav-scrolled]:shadow-[0_12px_30px_-22px_rgb(61_12_47/0.4)] [&.nav-scrolled]:backdrop-blur-md"
    >
      <nav aria-label="Main" className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-4 sm:h-16 sm:px-8">
        <a
          href="#top"
          className="group inline-flex items-center gap-2 rounded-sm font-script text-[1.75rem] leading-[1.25] text-plum transition-colors duration-300 hover:text-rose sm:text-[2rem]"
        >
          Brandy's Whirl
          <svg aria-hidden viewBox="0 0 100 100" className="mb-1 size-2.5 text-hotpink transition-transform duration-300 group-hover:scale-125">
            <path d="M50 88 C20 65 8 45 8 30 C8 16 19 8 30 8 C39 8 46 13 50 20 C54 13 61 8 70 8 C81 8 92 16 92 30 C92 45 80 65 50 88 Z" fill="currentColor" />
          </svg>
        </a>
        <ButtonLink href={LINKS.onlyfans} {...EXTERNAL} size="sm">
          {OF_LABEL}
        </ButtonLink>
      </nav>
    </header>
  )
}
