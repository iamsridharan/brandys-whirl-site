import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ButtonLink } from '@/components/ui/button'
import { LINKS, OF_LABEL, EXTERNAL } from '@/lib/constants'
import { prefersReducedMotion } from '@/lib/utils'
import silhouetteImg from '@/assets/img/sunset-silhouette.jpg'

gsap.registerPlugin(ScrollTrigger)

export function CtaBanner() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.to('.banner-bg', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
      gsap.from('.banner-copy > *', {
        y: 30,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      })
      gsap.to('.banner-cta', {
        scale: 1.045,
        duration: 1.1,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative overflow-hidden">
      <img
        src={silhouetteImg}
        alt=""
        aria-hidden
        className="banner-bg absolute inset-0 h-[120%] w-full object-cover object-top"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-hotpink/90 via-hotpink/75 to-sunset/70" />
      {/* soft handoffs: blush above, cream below */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-blush/90 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-cream to-transparent" />
      <div className="banner-copy relative mx-auto flex min-h-[55dvh] max-w-[1400px] flex-col items-start justify-center px-4 pt-32 pb-28 sm:px-8 text-white">
        <p className="font-script text-4xl sm:text-5xl leading-[1.3] pb-1">want the unfiltered whirl?</p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl font-black sm:text-6xl">
          The real me lives on OnlyFans.
        </h2>
        <p className="mt-5 max-w-xl text-lg text-white/90">
          Daily life, behind the scenes, and a direct line to me. Created with genuine
          appreciation for the people who choose to be part of this journey.
        </p>
        <div className="banner-cta mt-9 origin-left">
          <ButtonLink
            href={LINKS.onlyfans}
            {...EXTERNAL}
            size="lg"
            className="bg-white !text-hotpink bg-none shadow-[0_16px_44px_-12px_rgb(61_12_47/0.5)]"
          >
            {OF_LABEL} 💋
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
