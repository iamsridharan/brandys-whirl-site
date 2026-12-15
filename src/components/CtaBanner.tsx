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
      // image is 120% tall and starts 10% above its frame, so the drift never exposes an edge
      gsap.fromTo(
        '.banner-bg',
        { yPercent: -7 },
        {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
      gsap.from('.banner-copy > *', {
        y: 30,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative isolate overflow-hidden">
      {/* Backdrop sits 1.5rem inside the section, tucked under the opaque ends of the handoff fades,
          so no anti-aliased plum hairline shows at the seams with the sections above and below. */}
      <div aria-hidden className="absolute inset-x-0 top-6 bottom-6 overflow-hidden bg-plum">
        {/* full-bleed on mobile (copy sits on the plum below her); on lg the photo takes the right
            ~60%, so her silhouette and the sun stay clear of the copy column */}
        <div className="absolute inset-0 lg:left-auto lg:w-[62%]">
          <img
            src={silhouetteImg}
            alt=""
            className="banner-bg absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover object-[50%_4%]"
            loading="lazy"
          />
        </div>
        {/* mobile: plum rises from the bottom where the copy sits */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(61_12_47/0.2)_0%,rgb(61_12_47/0.5)_28%,rgb(61_12_47/0.9)_46%,#3d0c2f_66%)] lg:hidden" />
        {/* lg: plum → transparent, left to right; the copy column is always on near-solid plum */}
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,#3d0c2f_0%,#3d0c2f_38%,rgb(61_12_47/0.82)_50%,rgb(61_12_47/0.25)_72%,rgb(61_12_47/0.1)_100%)] lg:block" />
        {/* hotpink sunset bloom where the sun sits behind her */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_40%_at_45%_24%,rgb(255_46_147/0.32),transparent_70%)] mix-blend-screen lg:bg-[radial-gradient(ellipse_42%_50%_at_58%_58%,rgb(255_46_147/0.4),transparent_72%)]" />
      </div>
      {/* soft handoffs: blush above (postcards overlap here), cream below; both opaque for their
          first 1.5rem so they cover the backdrop's edges */}
      <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,#ffe1ee_0%,#ffe1ee_15%,rgb(255_225_238/0.72)_38%,rgb(255_225_238/0.28)_68%,rgb(255_225_238/0)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(0deg,#fff8f3_0%,#fff8f3_19%,rgb(255_248_243/0.72)_42%,rgb(255_248_243/0.28)_70%,rgb(255_248_243/0)_100%)] lg:h-40 lg:bg-[linear-gradient(0deg,#fff8f3_0%,#fff8f3_15%,rgb(255_248_243/0.72)_38%,rgb(255_248_243/0.28)_68%,rgb(255_248_243/0)_100%)]" />

      <div className="banner-copy relative mx-auto flex min-h-[78dvh] max-w-[1400px] flex-col items-start justify-end px-4 pt-[48dvh] pb-36 text-white sm:px-8 lg:min-h-[72dvh] lg:justify-center lg:pt-40 lg:pb-40">
        <p className="pb-1 font-script text-4xl leading-[1.3] text-bubblegum sm:text-5xl">
          want the unfiltered whirl?
        </p>
        <h2 className="mt-3 max-w-[16ch] font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.02] font-black tracking-[-0.02em]">
          The real me lives on my <em className="font-normal italic">Fanpage</em>.
        </h2>
        <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-white/85">
          Daily life, behind the scenes, and a direct line to me. Created with genuine
          appreciation for the people who choose to be part of this journey.
        </p>
        <ButtonLink href={LINKS.onlyfans} {...EXTERNAL} variant="light" size="lg" className="mt-9">
          {OF_LABEL} <span aria-hidden>💋</span>
        </ButtonLink>
      </div>
    </section>
  )
}
