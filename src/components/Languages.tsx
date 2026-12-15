import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn, prefersReducedMotion } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

// Each greeting is an outline with a solid copy laid on top; the solid copy is wiped in
// (clip-path) as the words scroll toward the middle of the screen. Natural CSS = filled,
// so reduced motion (or no JS) simply shows the colored words.
const ROWS = [
  [
    { word: 'Hello', tone: 'plum' },
    { word: 'Hola', tone: 'pink' },
  ],
  [
    { word: 'Ciao', tone: 'plum' },
    { word: 'Olá', tone: 'pink' },
  ],
] as const

const TONE = {
  plum: { stroke: '[-webkit-text-stroke-color:var(--color-plum)]', fill: 'text-plum' },
  pink: { stroke: '[-webkit-text-stroke-color:var(--color-hotpink)]', fill: 'text-hotpink' },
}

export function Languages() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const drift = () => Math.min(window.innerWidth * 0.04, 56)
      const scroll = () => ({
        trigger: ref.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        invalidateOnRefresh: true,
      })
      // the two rows drift in opposite directions
      gsap.fromTo('.lang-row-a', { x: drift }, { x: () => -drift(), ease: 'none', scrollTrigger: scroll() })
      gsap.fromTo('.lang-row-b', { x: () => -drift() }, { x: drift, ease: 'none', scrollTrigger: scroll() })
      // outline -> fill, word by word, finishing as the greetings cross the middle of the viewport
      gsap.fromTo(
        '.lang-fill',
        { clipPath: 'inset(0% 100% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          duration: 1,
          stagger: 0.55,
          scrollTrigger: { trigger: '.lang-words', start: 'top 85%', end: 'bottom 50%', scrub: 0.6 },
        },
      )
      gsap.from('.lang-copy', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.lang-copy', start: 'top 85%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={ref}
      aria-labelledby="languages-title"
      className="overflow-hidden bg-gradient-to-b from-cream to-blush py-20 text-center sm:py-28"
    >
      <h2 id="languages-title" className="sr-only">
        Hello in English, Spanish, Italian and Portuguese
      </h2>

      <div
        aria-hidden
        className="lang-words mx-auto max-w-[1400px] px-4 font-display text-[clamp(4rem,12vw,10.5rem)] leading-none font-black tracking-[-0.01em] sm:px-8 lg:px-[4vw]"
      >
        {ROWS.map((row, r) => (
          <div
            key={r}
            className={cn(
              'flex gap-x-[0.3em] whitespace-nowrap',
              r === 0 ? 'lang-row-a justify-start' : 'lang-row-b -mt-[0.18em] justify-end',
            )}
          >
            {row.map(({ word, tone }) => (
              <span key={word} className="relative inline-block px-[0.04em] py-[0.14em]">
                <span
                  className={cn(
                    'block text-transparent [-webkit-text-stroke-width:2px] sm:[-webkit-text-stroke-width:3px]',
                    TONE[tone].stroke,
                  )}
                >
                  {word}
                </span>
                <span className={cn('lang-fill absolute inset-0 px-[0.04em] py-[0.14em]', TONE[tone].fill)}>
                  {word}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>

      <p className="lang-copy mx-auto mt-12 max-w-xl px-4 text-lg leading-relaxed text-plum/80 sm:mt-14">
        <span className="mb-2 block font-display text-2xl font-normal text-plum italic sm:text-3xl">
          Four languages, one heart.
        </span>{' '}
        I love connecting with people from every corner of the world, because every culture has something
        beautiful to teach us.
      </p>
    </section>
  )
}
