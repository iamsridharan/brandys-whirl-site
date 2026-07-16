import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/lib/utils'
import catImg from '@/assets/img/cat-pose.jpg'
import fitImg from '@/assets/img/fit-mirror-02.jpg'
import playfulImg from '@/assets/img/home-playful.jpg'
import bwImg from '@/assets/img/bw-beach.jpg'
import rooftopImg from '@/assets/img/sunset-rooftop-dress.jpg'

gsap.registerPlugin(ScrollTrigger)

const LOVES = [
  '🤿 scuba diving',
  '🏃‍♀️ trail running',
  '⛵ boating',
  '💃 dancing',
  '🌱 gardens & orchards',
  '📚 sci-fi nights',
  '🧘‍♀️ red-light & biomat',
  '🥗 vegetarian life',
]

export function LifestyleBento() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.bento-cell', {
        y: 46,
        opacity: 0,
        scale: 0.96,
        stagger: { each: 0.08, grid: 'auto', from: 'random' },
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.bento-grid', start: 'top 78%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="mx-auto max-w-[1400px] px-4 pt-20 pb-0 sm:px-8 sm:pt-24">
      <h2 className="max-w-2xl font-display text-4xl font-black sm:text-5xl">
        Nature keeps me grounded. Curiosity keeps me moving.
      </h2>

      <div className="bento-grid mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:grid-rows-[240px_240px]">
        <div className="bento-cell overflow-hidden rounded-3xl aspect-[3/4] lg:aspect-auto">
          <img src={catImg} alt="Brandy kneeling beside her black cat" className="h-full w-full object-cover object-[50%_85%]" loading="lazy" />
        </div>
        <div className="bento-cell overflow-hidden rounded-3xl aspect-[3/4] lg:aspect-auto">
          <video
            src="/clip-loop.mp4"
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            aria-label="A short clip of Brandy laughing"
          />
        </div>
        <div className="bento-cell overflow-hidden rounded-3xl aspect-[3/4] lg:aspect-auto lg:row-span-2">
          <img src={rooftopImg} alt="Brandy on a rooftop at sunset in a fitted dress" className="h-full w-full object-cover" loading="lazy" />
        </div>
        <div className="bento-cell overflow-hidden rounded-3xl aspect-[3/4] lg:aspect-auto">
          <img src={fitImg} alt="Brandy in a mirror selfie after a workout" className="h-full w-full object-cover" loading="lazy" />
        </div>
        <div className="bento-cell col-span-2 flex flex-col justify-center gap-2.5 rounded-3xl bg-plum p-6 text-white lg:col-span-1 lg:row-span-2 lg:col-start-4 lg:row-start-1">
          <p className="font-script text-3xl text-bubblegum leading-[1.3] pb-1">little loves</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium sm:text-base">
            {LOVES.map((love) => (
              <li key={love}>{love}</li>
            ))}
          </ul>
        </div>
        <div className="bento-cell overflow-hidden rounded-3xl col-span-2 aspect-[2/1] lg:col-span-1 lg:aspect-auto lg:col-start-2 lg:row-start-2">
          <img src={bwImg} alt="Black and white photo of Brandy at the beach" className="h-full w-full object-cover object-top" loading="lazy" />
        </div>
      </div>

      <div className="relative z-[2] mt-10 hidden lg:block lg:-mb-16">
        <div className="overflow-hidden rounded-3xl shadow-[0_24px_60px_-28px_rgb(61_12_47/0.4)]">
          <img src={playfulImg} alt="Brandy being playful on a farmhouse dining table" className="max-h-72 w-full object-cover object-[50%_60%]" loading="lazy" />
        </div>
      </div>
    </section>
  )
}
