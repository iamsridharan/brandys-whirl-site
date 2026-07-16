import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

const WORDS = ['Hello', 'Hola', 'Ciao', 'Olá']

// A pure typographic moment: giant outlined greetings drifting sideways as you scroll past.
export function Languages() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.lang-row',
        { x: 60 },
        {
          x: -60,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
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
    <section ref={ref} className="overflow-hidden bg-gradient-to-b from-cream to-blush py-20 text-center sm:py-24">
      <div className="lang-row flex w-max items-baseline gap-10 whitespace-nowrap pl-[8vw]" aria-label="Hello in English, Spanish, Italian and Portuguese">
        {WORDS.map((word, i) => (
          <span
            key={word}
            aria-hidden
            className={`font-display text-[clamp(4.5rem,11vw,9.5rem)] font-black leading-none ${
              i % 2
                ? 'text-hotpink'
                : 'text-transparent [-webkit-text-stroke:2.5px_#3d0c2f]'
            }`}
          >
            {word}
          </span>
        ))}
      </div>
      <p className="lang-copy mx-auto mt-10 max-w-xl px-4 text-lg text-plum/80">
        Four languages, one heart. I love connecting with people from every corner of the world,
        because every culture has something beautiful to teach us.
      </p>
    </section>
  )
}
