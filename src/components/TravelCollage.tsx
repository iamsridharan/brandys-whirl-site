import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/lib/utils'
import italyImg from '@/assets/img/travel-italy.jpg'
import pinkCarImg from '@/assets/img/travel-pink-car.jpg'
import balconyImg from '@/assets/img/travel-balcony.jpg'
import chandelierImg from '@/assets/img/travel-chandelier.jpg'
import penthouseImg from '@/assets/img/penthouse-view.jpg'
import beachImg from '@/assets/img/beach-chill.jpg'

gsap.registerPlugin(ScrollTrigger)

const POSTCARDS = [
  { src: italyImg, alt: 'Brandy on a cobblestone street in a Sicilian hill town', caption: 'lost in Sicily', rotate: '-rotate-3' },
  { src: pinkCarImg, alt: 'Brandy stepping out of a pink vintage car at dusk', caption: 'pink caddy nights', rotate: 'rotate-2' },
  { src: balconyImg, alt: 'Brandy on a high balcony over a riverside city', caption: 'room with a view', rotate: '-rotate-2' },
  { src: chandelierImg, alt: 'Brandy beneath a chandelier in an elegant hall', caption: 'a little fancy', rotate: 'rotate-3' },
  { src: penthouseImg, alt: 'Brandy watching the sea from a penthouse window', caption: 'ocean daydreams', rotate: '-rotate-1' },
  { src: beachImg, alt: 'Brandy relaxing in the island shallows at Bocas del Toro, Panama', caption: 'Bocas del Toro, Panamá', rotate: 'rotate-2' },
]

export function TravelCollage() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.postcard', {
        y: 90,
        opacity: 0,
        rotate: () => gsap.utils.random(-14, 14),
        stagger: 0.09,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.postcard-grid', start: 'top 78%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="overflow-x-clip bg-gradient-to-b from-cream via-blush/70 to-blush pt-24 pb-0 sm:pt-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl font-black sm:text-5xl">
            A whirl around the world.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-plum/80">
            I love refined experiences and incredible food, but my favorite memories come from
            wandering local markets, talking with people whose stories deserve to be heard, and
            finding places that never make it into travel guides.
          </p>
        </div>

        <div className="postcard-grid relative z-[2] -mb-12 mt-14 grid grid-cols-2 gap-5 sm:-mb-16 sm:gap-8 lg:grid-cols-3">
          {POSTCARDS.map((card) => (
            <figure
              key={card.caption}
              className={`postcard sticker ${card.rotate} transition-transform duration-300 hover:rotate-0 hover:scale-[1.03]`}
            >
              <img src={card.src} alt={card.alt} className="aspect-[4/5] w-full rounded-xl object-cover" loading="lazy" />
              <figcaption className="px-1 pt-3 pb-1 text-center font-script text-2xl text-plum/80">
                {card.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
