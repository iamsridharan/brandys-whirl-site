import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Sparkle } from '@phosphor-icons/react'
import { ButtonLink } from '@/components/ui/button'
import { LINKS, OF_LABEL, EXTERNAL } from '@/lib/constants'
import { prefersReducedMotion } from '@/lib/utils'
import './OnlyFansSection.css'

gsap.registerPlugin(ScrollTrigger)

const PERKS = [
  {
    title: 'Daily whirls',
    body: 'Exclusive photos and videos that never make it to my public pages.',
  },
  {
    title: 'Real talk',
    body: 'DMs and voice notes from me. Radio voice included, always.',
  },
  {
    title: 'First looks',
    body: 'New paintings, adventures and life moments before anyone else sees them.',
  },
]

const MICRO = 'text-[0.6875rem] font-semibold uppercase leading-none tracking-[0.28em]'

// The closing pitch, styled as a members pass: the perks are the "fine print" on the ticket body,
// and the tear-off stub carries the final CTA (.of-close, which the ribbon and floating CTA measure).
export function OnlyFansSection() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.of-head > *', {
        y: 28,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.of-head', start: 'top 82%' },
      })
      gsap.from('.pass', {
        y: 60,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.pass', start: 'top 82%' },
      })
      gsap.from('.perk-row', {
        y: 22,
        opacity: 0,
        stagger: 0.12,
        duration: 0.7,
        delay: 0.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.pass', start: 'top 82%' },
      })
      gsap.from('.of-close', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.of-close', start: 'top 88%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="whirl-inside"
      ref={ref}
      aria-labelledby="whirl-inside-title"
      className="relative isolate overflow-x-clip bg-[linear-gradient(180deg,var(--color-blush)_0%,var(--color-blush)_10%,#f7cde0_20%,#a13c72_55%,var(--color-plum)_86%)] pt-24 pb-20 sm:pt-32 sm:pb-28"
    >
      {/* the sun going down behind the pass */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[30%] -z-10 aspect-[3/2] w-[min(120vw,64rem)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_122_69/0.5),rgb(255_46_147/0.25)_55%,transparent)] blur-2xl"
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <div className="of-head max-w-2xl">
          <p className="eyebrow">whirl inside</p>
          <h2
            id="whirl-inside-title"
            className="mt-4 font-display text-[clamp(2.25rem,5vw,3.75rem)] font-black leading-[1.02] tracking-[-0.02em] text-plum"
          >
            Where the whirl gets <em className="font-normal italic">personal.</em>
          </h2>
        </div>

        <div className="pass mt-12 flex flex-col sm:mt-16 lg:flex-row">
          <div className="pass-main flex-1 rounded-t-[1.75rem] bg-cream px-6 pt-7 pb-3 sm:px-10 sm:pt-9 lg:rounded-l-[1.75rem] lg:rounded-tr-none lg:pb-5">
            <div className={`flex items-center justify-between gap-4 ${MICRO}`}>
              <span className="text-rose">Whirl Inside · Members</span>
              <span className="text-plum/70">18+ only</span>
            </div>

            <ol className="mt-6 sm:mt-7">
              {PERKS.map((perk, i) => (
                <li
                  key={perk.title}
                  className="perk-row grid grid-cols-[3.5rem_1fr] items-start gap-x-4 border-t border-dashed border-plum/20 py-6 sm:grid-cols-[6.25rem_1fr] sm:gap-x-6 sm:py-7"
                >
                  <span
                    aria-hidden
                    className="text-gradient inline-block pr-1 pb-1 font-display text-[3.25rem] font-black leading-[0.85] tracking-[-0.04em] lining-nums tabular-nums sm:text-[4.75rem]"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold leading-tight text-plum sm:text-[1.75rem]">
                      {perk.title}
                    </h3>
                    <p className="mt-1.5 max-w-[44ch] text-base leading-relaxed text-plum/75 sm:text-lg">
                      {perk.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="pass-stub relative flex flex-col items-center justify-between gap-8 rounded-b-[1.75rem] px-6 pt-10 pb-9 text-center sm:px-10 lg:w-[22rem] lg:shrink-0 lg:rounded-r-[1.75rem] lg:rounded-bl-none lg:px-8 lg:py-10">
            <div className="flex flex-col items-center">
              <p className={`${MICRO} text-goldfoil`}>Admit one</p>
              {/* the site's adobe arch, drawn as a foil seal */}
              <div className="arch mt-5 flex h-36 w-28 flex-col items-center justify-center gap-2 border border-goldfoil/50 bg-[radial-gradient(circle_at_50%_35%,rgb(232_176_75/0.16),transparent_70%)] lg:mt-6 lg:h-44 lg:w-36">
                <Sparkle aria-hidden size={22} weight="fill" className="text-goldfoil" />
                <p className="font-display text-xl italic leading-[1.1] text-white lg:text-2xl">
                  Brandy's
                  <br />
                  Whirl
                </p>
              </div>
            </div>

            <div className="of-close flex w-full flex-col items-center gap-5">
              <ButtonLink href={LINKS.onlyfans} {...EXTERNAL} size="lg" className="w-full max-w-xs px-6 focus-visible:outline-bubblegum">
                {OF_LABEL} <span aria-hidden>💋</span>
              </ButtonLink>
              <p className="max-w-[19rem] text-sm leading-relaxed text-white/75">
                Every broadcast, painting and adventure, shared with the people who choose to be part
                of this journey.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
