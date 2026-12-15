import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ButtonLink } from '@/components/ui/button'
import { LINKS, OF_LABEL, EXTERNAL } from '@/lib/constants'
import { prefersReducedMotion } from '@/lib/utils'
import heroImg from '@/assets/img/hero-rainbow.jpg'
import smileImg from '@/assets/img/smile-fangs.jpg'
import starlightImg from '@/assets/img/glam-starlight.jpg'

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('.hero-line', { yPercent: 110, duration: 0.9, stagger: 0.12 })
        .from('.hero-sub', { y: 24, opacity: 0, duration: 0.7 }, '-=0.35')
        .from('.hero-cta', { y: 20, opacity: 0, scale: 0.92, duration: 0.6, ease: 'back.out(1.7)' }, '-=0.3')
        .from('.hero-photo', { x: 60, opacity: 0, rotate: 8, duration: 1 }, 0.25)
        .from('.hero-mini', { scale: 0, opacity: 0, duration: 0.7, ease: 'back.out(2)' }, '-=0.4')
      // carry momentum out of the hero: the photo drifts up and the copy recedes as you scroll away
      gsap.to('.hero-visual', {
        y: -70,
        scale: 1.04,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.hero-copy', {
        y: -40,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100dvh] overflow-hidden bg-gradient-to-b from-blush via-cream to-cream"
    >
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-bubblegum/40 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-32 h-[28rem] w-[28rem] rounded-full bg-sunset/20 blur-3xl" />

      <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-4 pt-24 pb-16 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-6 lg:pt-20 lg:min-h-[100dvh]">
        <div className="hero-copy relative z-[1] pt-4 lg:pt-0">
          <p className="hero-sub font-script text-3xl sm:text-4xl text-sunset leading-[1.3] pb-1">
            whirlwind, worldwide
          </p>
          <h1 className="font-display font-black uppercase leading-[0.95] tracking-tight text-[clamp(3.2rem,10vw,7rem)]">
            <span className="block overflow-hidden"><span className="hero-line block">Brandy's</span></span>{' '}
            <span className="block overflow-hidden"><span className="hero-line block text-gradient pb-2">Whirl</span></span>
          </h1>
          <p className="hero-sub mt-5 max-w-md text-lg sm:text-xl text-plum/75">
            Artist, radio voice and wild heart, sharing the life I love creating.
          </p>
          <div className="hero-cta mt-8 flex flex-wrap items-center gap-4">
            <ButtonLink href={LINKS.onlyfans} {...EXTERNAL} size="lg">
              {OF_LABEL} 💋
            </ButtonLink>
            <ButtonLink href="#about" variant="ghost" size="lg">
              Meet Me
            </ButtonLink>
          </div>
        </div>

        <div className="hero-visual relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="hero-photo sticker rotate-2">
            <img
              src={heroImg}
              alt="Brandy smiling under a double rainbow in a pink dress"
              className="aspect-[4/5] w-full rounded-xl object-cover lg:aspect-[3/3.4]"
              fetchPriority="high"
            />
          </div>
          <div className="hero-mini sticker floaty absolute -top-8 -right-3 w-28 rotate-6 sm:-right-6 sm:w-36" style={{ ['--r' as string]: '6deg' }}>
            <img src={starlightImg} alt="Brandy under the starlit roof of a Rolls-Royce" className="aspect-[4/5] w-full rounded-lg object-cover object-top" loading="lazy" />
          </div>
          <div className="hero-mini sticker floaty absolute -bottom-8 -left-6 w-28 -rotate-6 sm:w-36" style={{ ['--r' as string]: '-6deg' }}>
            <img src={smileImg} alt="Close-up of Brandy's playful smile" className="aspect-square w-full rounded-lg object-cover object-[50%_22%]" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  )
}
