import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/lib/utils'
import fieldImg from '@/assets/img/roots-sunset-field.jpg'
import desertSkyImg from '@/assets/img/desert-sky.jpg'
import desertImg from '@/assets/img/desert-wind.jpg'
import gardenImg from '@/assets/img/garden-path.jpg'

gsap.registerPlugin(ScrollTrigger)

const STRIP = [
  { src: desertSkyImg, alt: 'Brandy under big New Mexico skies with snow-capped mountains behind her' },
  { src: gardenImg, alt: 'Brandy strolling a brick garden path' },
  { src: desertImg, alt: 'Wind catching Brandy\'s hair in the high desert' },
]

export function Roots() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.to('.roots-bg', {
        yPercent: 16,
        ease: 'none',
        scrollTrigger: { trigger: '.roots-hero', start: 'top bottom', end: 'bottom top', scrub: true },
      })
      gsap.from('.roots-copy > *', {
        y: 34,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.roots-copy', start: 'top 70%' },
      })
      gsap.from('.roots-strip-item', {
        y: 60,
        opacity: 0,
        rotate: (i) => [-4, 3, -2][i % 3],
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.roots-strip', start: 'top 82%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative">
      <div className="roots-hero relative flex min-h-[85dvh] items-end overflow-hidden pt-16">
        <img
          src={fieldImg}
          alt="Brandy in a green field under a cotton-candy pink New Mexico sunset"
          className="roots-bg absolute inset-0 h-[120%] w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/25 to-transparent" />
        {/* dissolve the seam with the hub above instead of a hard photo edge */}
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-blush to-transparent" />
        <div className="roots-copy relative mx-auto w-full max-w-[1400px] px-4 pb-16 sm:px-8 sm:pb-24 text-white">
          <p className="font-script text-4xl text-bubblegum leading-[1.3] pb-1">where I come from</p>
          <h2 className="max-w-2xl font-display text-4xl font-black sm:text-6xl">
            Raised under turquoise skies.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
            Born in the mountains of Northern New Mexico, with Spanish roots tracing back to
            Ibiza. Apple orchards, colorful gardens and breathtaking sunsets still inspire
            everything I create.
          </p>
        </div>
      </div>

      <div className="roots-strip relative mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-4 py-16 sm:grid-cols-3 sm:px-8 sm:-mt-14 sm:pb-24">
        {STRIP.map((item, i) => (
          <div key={i} className={`roots-strip-item sticker ${i === 1 ? 'sm:translate-y-8' : ''}`}>
            <img src={item.src} alt={item.alt} className="aspect-[3/4] w-full rounded-xl object-cover" loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  )
}
