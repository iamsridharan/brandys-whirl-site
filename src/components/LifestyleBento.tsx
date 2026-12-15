import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Pause, Play } from '@phosphor-icons/react'
import { prefersReducedMotion } from '@/lib/utils'
import catImg from '@/assets/img/cat-pose.jpg'
import fitImg from '@/assets/img/fit-mirror-02.jpg'
import playfulImg from '@/assets/img/home-playful.jpg'
import bwImg from '@/assets/img/bw-beach.jpg'
import rooftopImg from '@/assets/img/sunset-rooftop-dress.jpg'

gsap.registerPlugin(ScrollTrigger)

const LOVES = [
  { emoji: '🤿', label: 'scuba diving' },
  { emoji: '🏃‍♀️', label: 'trail running' },
  { emoji: '⛵', label: 'boating' },
  { emoji: '💃', label: 'dancing' },
  { emoji: '🌱', label: 'gardens & orchards' },
  { emoji: '📚', label: 'sci-fi nights' },
  { emoji: '🧘‍♀️', label: 'red-light & biomat' },
  { emoji: '🥗', label: 'vegetarian life' },
]

const CLIP = '/clip-loop.mp4'

// Radii are deliberately mixed: crisp 1rem "prints" for candids, the adobe arch for the
// tall sunset portrait, a softer 2rem note card, and a white-framed print that overlaps
// the camera roll below on large screens.
export function LifestyleBento() {
  const ref = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [reduced] = useState(prefersReducedMotion)
  // starts false and follows the element's own play/pause events, so the control never lies
  // (e.g. when the browser blocks autoplay in low-power mode)
  const [playing, setPlaying] = useState(false)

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

  const toggleClip = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) video.play().catch(() => setPlaying(false))
    else video.pause()
  }

  return (
    <section ref={ref} aria-labelledby="bento-title" className="mx-auto max-w-[1400px] px-4 pt-20 pb-0 sm:px-8 sm:pt-28">
      <p className="eyebrow">Life off-air</p>
      <h2
        id="bento-title"
        className="mt-4 max-w-3xl font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.02] font-black tracking-[-0.02em]"
      >
        Nature keeps me <em className="font-normal italic">grounded</em>. Curiosity keeps me{' '}
        <em className="font-normal italic">moving</em>.
      </h2>

      <div className="bento-grid mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:grid-rows-[minmax(240px,auto)_minmax(240px,auto)]">
        <div className="bento-cell relative aspect-[3/4] overflow-hidden rounded-2xl lg:aspect-auto">
          <img
            src={catImg}
            alt="Brandy kneeling beside her black cat"
            className="h-full w-full object-cover lg:absolute lg:inset-0 object-[50%_85%]"
            loading="lazy"
          />
        </div>

        <div className="bento-cell relative aspect-[3/4] overflow-hidden rounded-2xl bg-plum/10 lg:aspect-auto">
          <video
            ref={videoRef}
            // under reduced motion: no autoplay, just the first frame (#t nudges Safari to paint it)
            src={reduced ? `${CLIP}#t=0.001` : CLIP}
            className="h-full w-full object-cover lg:absolute lg:inset-0"
            autoPlay={!reduced}
            preload={reduced ? 'metadata' : undefined}
            muted
            loop
            playsInline
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            aria-label="A short clip of Brandy laughing"
          />
          <button
            type="button"
            onClick={toggleClip}
            aria-label={playing ? 'Pause clip' : 'Play clip'}
            className="absolute bottom-3 left-3 grid size-11 cursor-pointer place-items-center rounded-full bg-white/85 text-plum shadow-[0_8px_20px_-8px_rgb(61_12_47/0.5)] backdrop-blur-sm transition-[background-color,scale] duration-200 hover:bg-white active:scale-95"
          >
            {playing ? <Pause size={18} weight="fill" aria-hidden /> : <Play size={18} weight="fill" aria-hidden />}
          </button>
        </div>

        <div className="bento-cell arch relative aspect-[3/4] overflow-hidden lg:row-span-2 lg:aspect-auto">
          <img
            src={rooftopImg}
            alt="Brandy on a rooftop at sunset in a fitted dress"
            className="h-full w-full object-cover lg:absolute lg:inset-0"
            loading="lazy"
          />
        </div>

        <div className="bento-cell relative aspect-[3/4] overflow-hidden rounded-2xl lg:aspect-auto">
          <img
            src={fitImg}
            alt="Brandy in a mirror selfie after a workout"
            className="h-full w-full object-cover lg:absolute lg:inset-0"
            loading="lazy"
          />
        </div>

        <div className="bento-cell col-span-2 flex flex-col rounded-[2rem] bg-plum p-6 text-white sm:p-8 lg:col-span-1 lg:col-start-4 lg:row-span-2 lg:row-start-1 lg:p-6 xl:p-7">
          <p id="little-loves" className="font-script text-[2.5rem] leading-[1.2] text-bubblegum">
            little loves
          </p>
          <ul
            aria-labelledby="little-loves"
            className="mt-4 grid grid-cols-1 gap-x-8 min-[420px]:grid-cols-2 lg:mt-auto lg:grid-cols-1"
          >
            {LOVES.map(({ emoji, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 border-t border-white/15 py-2.5 text-[0.9375rem] leading-snug font-medium text-white/90 sm:text-base lg:text-[0.9375rem]"
              >
                <span aria-hidden className="w-6 shrink-0 text-center text-lg leading-none">
                  {emoji}
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="bento-cell relative col-span-2 aspect-[2/1] overflow-hidden rounded-2xl lg:col-span-1 lg:col-start-2 lg:row-start-2 lg:aspect-auto">
          <img
            src={bwImg}
            alt="Black and white photo of Brandy at the beach"
            className="h-full w-full object-cover lg:absolute lg:inset-0 object-top"
            loading="lazy"
          />
        </div>
      </div>

      <div className="relative z-[2] mt-10 hidden lg:-mb-16 lg:block">
        <div className="rounded-[2rem] bg-white p-2.5 shadow-[0_30px_70px_-30px_rgb(61_12_47/0.45)]">
          <img
            src={playfulImg}
            alt="Brandy being playful on a farmhouse dining table"
            className="h-72 w-full rounded-[1.5rem] object-cover object-[50%_60%]"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
