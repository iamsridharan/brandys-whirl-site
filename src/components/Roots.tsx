import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/lib/utils'
import fieldImg from '@/assets/img/roots-sunset-field.jpg'
import fieldBrightImg from '@/assets/img/field-bright.jpg'
import desertImg from '@/assets/img/desert-wind.jpg'
import gardenImg from '@/assets/img/garden-path.jpg'

gsap.registerPlugin(ScrollTrigger)

// A triptych, not a row of equal cards: two adobe arches of different scale (the garden path is the
// tall centre panel, lifted into the photo above) and one candid polaroid tucked in at an angle.
// Offsets only kick in on lg; on mobile it's two arches side by side with the polaroid
// overlapping beneath them (2 + 1).
const STRIP = [
  {
    src: fieldBrightImg,
    alt: 'Brandy in red, standing in a sunny New Mexico meadow under a bright blue sky',
    frame: 'arch-frame',
    item: 'lg:col-span-4 lg:mt-44',
    img: 'aspect-[3/5] lg:aspect-[3/4] object-[50%_40%]',
  },
  {
    src: gardenImg,
    alt: 'Brandy strolling a brick garden path',
    frame: 'arch-frame',
    item: 'mt-12 sm:mt-16 lg:col-span-5 lg:mt-0',
    img: 'aspect-[3/5] lg:aspect-[4/5] object-[60%_50%]',
  },
  {
    src: desertImg,
    alt: "Wind catching Brandy's hair in the high desert",
    frame: 'sticker rotate-3',
    item: 'col-span-2 mx-auto -mt-10 w-[70%] sm:col-span-1 sm:mx-0 sm:mt-32 sm:w-full lg:col-span-3 lg:-ml-4 lg:mt-14',
    img: 'aspect-[4/5] rounded-xl object-[50%_35%]',
  },
] as const

export function Roots() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      // starts above and ends below its box (image is 120% tall, offset -10%), so no gap ever shows
      gsap.fromTo(
        '.roots-bg',
        { yPercent: -7 },
        {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: { trigger: '.roots-hero', start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
      gsap.from('.roots-copy > *', {
        y: 34,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.roots-copy', start: 'top 70%' },
      })
      gsap.from('.roots-strip-item', {
        y: 70,
        opacity: 0,
        stagger: 0.14,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.roots-strip', start: 'top 82%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative overflow-x-clip">
      <div className="roots-hero relative flex min-h-[85dvh] items-end overflow-hidden pt-16">
        {/* backdrop starts 1.5rem down, under the opaque top of the blush fade, so no
            anti-aliased hairline shows at the seam with the hub above */}
        <div className="absolute inset-x-0 top-6 bottom-0 overflow-hidden">
          <img
            src={fieldImg}
            alt="Brandy in a green field under a cotton-candy pink New Mexico sunset"
            className="roots-bg absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover object-[50%_38%]"
            loading="lazy"
          />
          {/* plum rises from the bottom (stops in rem so it always tracks the bottom-anchored copy)
              and leans left, where the text lives; her figure and the pink sky stay clear */}
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(61_12_47/0.95)_0rem,rgb(61_12_47/0.85)_12rem,rgb(61_12_47/0.62)_24rem,rgb(61_12_47/0)_36rem)] sm:bg-[linear-gradient(0deg,rgb(61_12_47/0.95)_0rem,rgb(61_12_47/0.8)_10rem,rgb(61_12_47/0.5)_22rem,rgb(61_12_47/0)_34rem)]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(61_12_47/0.75)_0%,rgb(61_12_47/0.4)_40%,rgb(61_12_47/0)_65%)]" />
        </div>
        {/* dissolve the seam with the hub above instead of a hard photo edge */}
        <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,#ffe1ee_0%,#ffe1ee_15%,rgb(255_225_238/0.7)_40%,rgb(255_225_238/0.25)_70%,rgb(255_225_238/0)_100%)]" />
        <div className="roots-copy relative mx-auto w-full max-w-[1400px] px-4 pb-14 text-white sm:px-8 sm:pb-28 lg:pb-44">
          <p className="eyebrow eyebrow-light [text-shadow:0_1px_14px_rgb(61_12_47/0.7)]">Where I come from</p>
          <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.02] font-black tracking-[-0.02em]">
            Raised under <em className="font-normal text-turq italic">turquoise</em> skies.
          </h2>
          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-white/85">
            Born in the mountains of Northern New Mexico, with Spanish roots tracing back to
            Ibiza. Apple orchards, colorful gardens and breathtaking sunsets still inspire
            everything I create.
          </p>
        </div>
      </div>

      <div className="roots-strip relative mx-auto grid max-w-[1400px] grid-cols-2 items-start gap-x-4 px-4 pt-12 pb-20 sm:-mt-16 sm:grid-cols-3 sm:gap-x-6 sm:px-8 sm:pt-0 sm:pb-20 lg:-mt-32 lg:grid-cols-12 lg:gap-x-10 lg:pb-16">
        {STRIP.map((item) => (
          <div key={item.src} className={`roots-strip-item relative ${item.item}`}>
            <div className={item.frame}>
              <img src={item.src} alt={item.alt} className={`w-full object-cover ${item.img}`} loading="lazy" />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
