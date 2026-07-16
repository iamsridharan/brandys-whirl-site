import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/lib/utils'
import spacebunsImg from '@/assets/img/selfie-spacebuns.jpg'
import serapeImg from '@/assets/img/glam-serape.jpg'
import starlightImg from '@/assets/img/glam-starlight.jpg'
import whiteImg from '@/assets/img/portrait-white.jpg'
import blueDressImg from '@/assets/img/glam-blue-dress.jpg'
import fitImg from '@/assets/img/fit-mirror-01.jpg'
import heelsImg from '@/assets/img/mirror-heels.jpg'
import desertImg from '@/assets/img/desert-sky.jpg'
import beachImg from '@/assets/img/beach-sun.jpg'
import nightImg from '@/assets/img/glam-night.jpg'

gsap.registerPlugin(ScrollTrigger)

const SHOTS = [
  { src: starlightImg, alt: 'Brandy under a starlit car roof' },
  { src: spacebunsImg, alt: 'Brandy with space buns in the car' },
  { src: serapeImg, alt: 'Brandy in a colorful serape cap' },
  { src: whiteImg, alt: 'Brandy smiling in a white dress' },
  { src: desertImg, alt: 'Brandy under huge desert skies' },
  { src: blueDressImg, alt: 'Brandy in a fitted blue dress' },
  { src: fitImg, alt: 'Brandy in a crop top mirror selfie' },
  { src: beachImg, alt: 'Brandy sunbathing at the beach' },
  { src: heelsImg, alt: 'Brandy in a mirror selfie with heels' },
  { src: nightImg, alt: 'Brandy in a night-out selfie' },
]

// A tilted filmstrip laid across the page: no heading, edge to edge,
// drifting sideways slightly as the page scrolls past it.
export function CameraRoll() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.film-strip',
        { x: 40 },
        {
          x: -80,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} aria-label="Photos straight off Brandy's camera roll" className="overflow-hidden py-24 sm:py-28">
      <div className="film-strip -rotate-2 scale-[1.03]">
        <div className="snap-strip flex gap-5 overflow-x-auto px-4 pb-4 sm:px-8">
          {SHOTS.map((shot, i) => (
            <img
              key={i}
              src={shot.src}
              alt={shot.alt}
              loading="lazy"
              className={`h-72 w-52 shrink-0 rounded-2xl object-cover shadow-[0_18px_44px_-22px_rgb(61_12_47/0.35)] sm:h-96 sm:w-72 ${i % 2 ? 'rotate-1' : '-rotate-1'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
