import { useEffect, useRef, useState, type ReactNode, type Ref } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CaretLeft, CaretRight, Pause, Play } from '@phosphor-icons/react'
import { cn, prefersReducedMotion } from '@/lib/utils'
import spacebunsImg from '@/assets/img/selfie-spacebuns.jpg'
import serapeImg from '@/assets/img/glam-serape.jpg'
import whiteImg from '@/assets/img/portrait-white.jpg'
import blueDressImg from '@/assets/img/glam-blue-dress.jpg'
import fitImg from '@/assets/img/fit-mirror-01.jpg'
import heelsImg from '@/assets/img/mirror-heels.jpg'
import mountainImg from '@/assets/img/roots-mountain-walk.jpg'
import beachImg from '@/assets/img/beach-sun.jpg'
import nightImg from '@/assets/img/glam-night.jpg'

gsap.registerPlugin(ScrollTrigger)

const SHOTS = [
  { src: spacebunsImg, alt: 'Brandy with space buns in the car' },
  { src: serapeImg, alt: 'Brandy in a colorful serape cap' },
  { src: whiteImg, alt: 'Brandy smiling in a white dress' },
  { src: mountainImg, alt: 'Brandy walking toward snow-capped New Mexico mountains' },
  { src: blueDressImg, alt: 'Brandy in a fitted blue dress' },
  { src: fitImg, alt: 'Brandy in a crop top mirror selfie' },
  { src: beachImg, alt: 'Brandy sunbathing at the beach' },
  { src: heelsImg, alt: 'Brandy in a mirror selfie with heels' },
  { src: nightImg, alt: 'Brandy in a night-out selfie' },
]

// one polaroid drifts past roughly every 8 seconds
const SECONDS_PER_CARD = 8

type LoopControls = { nudge: (dir: 1 | -1) => void; setUserPaused: (paused: boolean) => void }

function Polaroid({ src, alt, index }: { src: string; alt: string; index: number }) {
  return (
    <li className={cn('shrink-0', index % 2 ? 'pt-5' : '')}>
      <div
        className={cn(
          'w-48 rounded-[6px] bg-white p-2 pb-8 shadow-[0_22px_40px_-22px_rgb(61_12_47/0.5),0_1px_0_rgb(61_12_47/0.05)] transition-[rotate,translate] duration-500 ease-out hover:-translate-y-2 hover:rotate-0 motion-reduce:transition-none sm:w-64 sm:p-3 sm:pb-11',
          index % 2 ? 'rotate-1' : '-rotate-1',
        )}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="aspect-[4/5] w-full rounded-[3px] object-cover object-[50%_35%]"
        />
      </div>
    </li>
  )
}

function ControlButton({
  label,
  onClick,
  disabled = false,
  buttonRef,
  children,
}: {
  label: string
  onClick: () => void
  disabled?: boolean
  buttonRef?: Ref<HTMLButtonElement>
  children: ReactNode
}) {
  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label={label}
      // aria-disabled (not disabled) keeps keyboard focus in place when an end is reached
      aria-disabled={disabled || undefined}
      onClick={() => {
        if (!disabled) onClick()
      }}
      className="grid size-11 cursor-pointer place-items-center rounded-full border border-plum/15 bg-white/80 text-plum transition-colors duration-200 hover:border-rose/40 hover:bg-blush aria-disabled:cursor-default aria-disabled:opacity-35 aria-disabled:hover:border-plum/15 aria-disabled:hover:bg-white/80"
    >
      {children}
    </button>
  )
}

// A tilted strip of polaroids laid across the page. With motion it loops slowly forever
// (pauses on hover, keyboard focus, or the pause button) and drifts a little with scroll;
// under reduced motion it is a plain swipeable snap strip with previous/next buttons.
export function CameraRoll() {
  const ref = useRef<HTMLElement>(null)
  const tiltRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const stripRef = useRef<HTMLUListElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const loop = useRef<LoopControls | null>(null)
  const [motion] = useState(() => !prefersReducedMotion())
  const [paused, setPaused] = useState(false)
  const [edges, setEdges] = useState({ start: true, end: false })

  useEffect(() => {
    const section = ref.current
    const tilt = tiltRef.current
    const track = trackRef.current
    if (!section || !tilt || !track || prefersReducedMotion()) return
    const firstSet = track.firstElementChild as HTMLElement | null
    if (!firstSet) return

    const state = { base: 0, offset: 0, speed: 1 }
    const flags = { user: false, hover: false, focus: false, visible: ScrollTrigger.isInViewport(section) }
    let setWidth = 0
    let step = 0
    let target = 0

    const measure = () => {
      setWidth = firstSet.offsetWidth
      const [a, b] = firstSet.children as unknown as HTMLElement[]
      step = a && b ? b.offsetLeft - a.offsetLeft : 280
    }
    measure()

    const setX = gsap.quickSetter(track, 'x', 'px') as (value: number) => void
    const tick = (_time: number, deltaMs: number) => {
      if (!flags.visible || !setWidth) return
      state.base = gsap.utils.wrap(-setWidth, 0, state.base - (step / SECONDS_PER_CARD) * (deltaMs / 1000) * state.speed)
      setX(gsap.utils.wrap(-setWidth, 0, state.base + state.offset))
    }

    const update = () => {
      const run = !flags.user && !flags.hover && !flags.focus
      gsap.to(state, { speed: run ? 1 : 0, duration: run ? 1.2 : 0.5, ease: 'power2.out', overwrite: 'auto' })
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        tilt,
        { x: 40 },
        {
          x: -80,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            onToggle: (self) => {
              flags.visible = self.isActive
            },
          },
        },
      )
    }, section)

    loop.current = {
      nudge: (dir) => {
        target -= dir * step
        gsap.to(state, { offset: target, duration: 0.8, ease: 'power3.out', overwrite: 'auto' })
      },
      setUserPaused: (value) => {
        flags.user = value
        update()
      },
    }

    const onEnter = () => {
      flags.hover = true
      update()
    }
    const onLeave = () => {
      flags.hover = false
      update()
    }
    // keyboard focus inside the section holds the strip still; the pause button itself is exempt
    // so that pressing "Play" visibly plays
    const onFocusChange = () =>
      requestAnimationFrame(() => {
        const active = document.activeElement
        flags.focus =
          !!active && section.contains(active) && active !== toggleRef.current && active.matches(':focus-visible')
        update()
      })

    tilt.addEventListener('pointerenter', onEnter)
    tilt.addEventListener('pointerleave', onLeave)
    section.addEventListener('focusin', onFocusChange)
    section.addEventListener('focusout', onFocusChange)
    const resize = new ResizeObserver(measure)
    resize.observe(firstSet)
    gsap.ticker.add(tick)

    return () => {
      gsap.ticker.remove(tick)
      resize.disconnect()
      tilt.removeEventListener('pointerenter', onEnter)
      tilt.removeEventListener('pointerleave', onLeave)
      section.removeEventListener('focusin', onFocusChange)
      section.removeEventListener('focusout', onFocusChange)
      gsap.killTweensOf(state)
      loop.current = null
      ctx.revert()
    }
  }, [])

  // reduced motion: keep the prev/next buttons in sync with the strip's scroll position
  const syncEdges = () => {
    const strip = stripRef.current
    if (!strip) return
    const max = strip.scrollWidth - strip.clientWidth
    setEdges({ start: strip.scrollLeft <= 4, end: strip.scrollLeft >= max - 4 })
  }

  useEffect(() => {
    if (motion) return
    syncEdges()
    window.addEventListener('resize', syncEdges)
    return () => window.removeEventListener('resize', syncEdges)
  }, [motion])

  const go = (dir: 1 | -1) => {
    if (motion) {
      loop.current?.nudge(dir)
      return
    }
    const strip = stripRef.current
    if (!strip) return
    const [a, b] = strip.children as unknown as HTMLElement[]
    const step = a && b ? b.offsetLeft - a.offsetLeft : strip.clientWidth * 0.8
    strip.scrollBy({ left: dir * step, behavior: 'auto' })
  }

  const togglePaused = () => {
    const next = !paused
    setPaused(next)
    loop.current?.setUserPaused(next)
  }

  return (
    <section ref={ref} aria-labelledby="camera-roll-title" className="overflow-x-clip pt-20 pb-10 sm:pt-24 sm:pb-14 lg:pt-36">
      <div className="mx-auto flex max-w-[1400px] items-end justify-between gap-4 px-4 sm:px-8">
        <h2 id="camera-roll-title" className="eyebrow min-w-0">
          Straight off my camera roll
        </h2>
        <div role="group" aria-label="Photo strip controls" className="flex shrink-0 items-center gap-2">
          <ControlButton label="Previous photo" onClick={() => go(-1)} disabled={!motion && edges.start}>
            <CaretLeft size={18} weight="bold" aria-hidden />
          </ControlButton>
          {motion && (
            <ControlButton
              buttonRef={toggleRef}
              label={paused ? 'Play photo strip' : 'Pause photo strip'}
              onClick={togglePaused}
            >
              {paused ? <Play size={16} weight="fill" aria-hidden /> : <Pause size={16} weight="fill" aria-hidden />}
            </ControlButton>
          )}
          <ControlButton label="Next photo" onClick={() => go(1)} disabled={!motion && edges.end}>
            <CaretRight size={18} weight="bold" aria-hidden />
          </ControlButton>
        </div>
      </div>

      {motion ? (
        <div ref={tiltRef} className="film-strip -mx-[12vw] mt-6 -rotate-2">
          <div ref={trackRef} className="flex w-max py-8 will-change-transform">
            <ul className="flex gap-6 pr-6">
              {SHOTS.map((shot, i) => (
                <Polaroid key={i} src={shot.src} alt={shot.alt} index={i} />
              ))}
            </ul>
            {/* second copy only makes the loop seamless */}
            <ul aria-hidden className="flex gap-6 pr-6">
              {SHOTS.map((shot, i) => (
                <Polaroid key={i} src={shot.src} alt="" index={i} />
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="film-strip mt-6 -rotate-2">
          <ul
            ref={stripRef}
            onScroll={syncEdges}
            className="snap-strip flex scroll-px-4 gap-6 overflow-x-auto px-4 pt-8 pb-12 sm:scroll-px-8 sm:px-8"
          >
            {SHOTS.map((shot, i) => (
              <Polaroid key={i} src={shot.src} alt={shot.alt} index={i} />
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
