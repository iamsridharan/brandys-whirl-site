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

// Mobile: an even 2-column stack (right column dropped a step for rhythm).
// lg: a placed 12-column collage: the pink caddy is the hero card, the rest vary in width,
// crop and height so it reads like postcards pinned to a board, not a product grid.
const POSTCARDS = [
  {
    src: italyImg,
    alt: 'Brandy on a cobblestone street in a Sicilian hill town',
    caption: 'lost in Sicily',
    place: 'lg:col-span-3 lg:col-start-1 lg:mt-24',
    crop: 'lg:aspect-[3/4]',
    tilt: '-rotate-3',
  },
  {
    src: pinkCarImg,
    alt: 'Brandy stepping out of a pink vintage car at dusk',
    caption: 'pink caddy nights',
    place: 'max-lg:translate-y-8 lg:col-span-6 lg:col-start-4',
    crop: 'lg:aspect-[4/3] object-[40%_60%]',
    tilt: 'rotate-1',
    hero: true,
  },
  {
    src: balconyImg,
    alt: 'Brandy on a high balcony over a riverside city',
    caption: 'room with a view',
    place: 'lg:col-span-3 lg:col-start-10 lg:mt-14',
    crop: 'lg:aspect-[3/4]',
    tilt: '-rotate-2',
  },
  {
    src: chandelierImg,
    alt: 'Brandy beneath a chandelier in an elegant hall',
    caption: 'a little fancy',
    place: 'max-lg:translate-y-8 lg:col-span-3 lg:col-start-2 lg:mt-2',
    crop: 'lg:aspect-[4/5]',
    tilt: 'rotate-3',
  },
  {
    src: penthouseImg,
    alt: 'Brandy watching the sea from a penthouse window',
    caption: 'ocean daydreams',
    place: 'lg:col-span-5 lg:col-start-5 lg:mt-2',
    crop: 'lg:aspect-[4/3] object-[60%_50%]',
    tilt: '-rotate-1',
  },
  {
    src: beachImg,
    alt: 'Brandy relaxing in the island shallows at Bocas del Toro, Panama',
    caption: 'Bocas del Toro, Panamá',
    place: 'max-lg:translate-y-8 lg:col-span-3 lg:col-start-10 lg:-mt-6',
    crop: 'lg:aspect-square',
    tilt: 'rotate-2',
  },
]

export function TravelCollage() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.travel-head > *', {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.travel-head', start: 'top 80%' },
      })
      gsap.from('.postcard', {
        y: 90,
        opacity: 0,
        rotate: () => gsap.utils.random(-12, 12),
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
        <div className="travel-head grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow">Postcards</p>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.02] font-black tracking-[-0.02em]">
              A whirl around the <em className="font-normal italic">world</em>.
            </h2>
          </div>
          <p className="max-w-[56ch] text-lg leading-relaxed text-plum/80 lg:col-span-5 lg:pb-2">
            I love refined experiences and incredible food, but my favorite memories come from
            wandering local markets, talking with people whose stories deserve to be heard, and
            finding places that never make it into travel guides.
          </p>
        </div>

        <div className="postcard-grid relative z-[2] -mb-12 mt-14 grid grid-cols-2 items-start gap-x-4 gap-y-6 sm:-mb-16 sm:gap-x-8 sm:gap-y-10 lg:mt-16 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-12">
          {POSTCARDS.map((card) => (
            <figure
              key={card.caption}
              className={`postcard sticker relative ${card.place} ${card.tilt} transition-[rotate,scale,translate,box-shadow] duration-300 ease-out hover:z-10 hover:rotate-0 hover:scale-[1.03]`}
            >
              <img
                src={card.src}
                alt={card.alt}
                className={`aspect-[4/5] w-full rounded-xl object-cover ${card.crop}`}
                loading="lazy"
              />
              <figcaption
                className={`px-1 pt-3 pb-1 text-center font-script leading-tight text-plum/80 ${card.hero ? 'text-2xl sm:text-3xl' : 'text-2xl'}`}
              >
                {card.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
