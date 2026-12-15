import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from '@phosphor-icons/react'
// Playfair's italic cut isn't loaded globally (main.tsx only pulls the upright axis), so every
// `italic` on the site was a faux slant. The masthead's "Whirl" needs the real one.
import { ButtonLink } from '@/components/ui/button'
import { LINKS, OF_LABEL, EXTERNAL } from '@/lib/constants'
import { prefersReducedMotion } from '@/lib/utils'
import heroImg from '@/assets/img/hero-rainbow.jpg'
import smileImg from '@/assets/img/smile-fangs.jpg'
import starlightImg from '@/assets/img/glam-starlight.jpg'

gsap.registerPlugin(ScrollTrigger)

const ROLES = ['Artist', 'Radio voice', 'Voice artist', 'Painter']

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return
    // While the 18+ gate is up the cover waits in its pre-entrance pose, then assembles as the
    // gate's circle-wipe opens (SplashGate fires `bw:enter` on "Come On In").
    const gated = document.getElementById('splash-gate') !== null
    let onEnter: (() => void) | undefined

    const ctx = gsap.context((self) => {
      const tl = gsap.timeline({ paused: gated, defaults: { ease: 'power3.out' } })
      tl.from('.hero-line', { yPercent: 110, duration: 0.95, stagger: 0.12 })
        .from('.hero-kicker', { y: 14, opacity: 0, duration: 0.6, stagger: 0.1 }, 0.1)
        .from('.hero-script', { y: 18, opacity: 0, duration: 0.8 }, 0.55)
        .from('.hero-sub', { y: 24, opacity: 0, duration: 0.7 }, '-=0.5')
        .from('.hero-cta', { y: 20, opacity: 0, scale: 0.94, duration: 0.6, ease: 'back.out(1.7)' }, '-=0.4')
        .from('.hero-photo', { y: 70, opacity: 0, duration: 1.1 }, 0.2)
        .from('.hero-settle', { scale: 1.18, duration: 1.9, ease: 'power2.out' }, 0.2)
        .from('.hero-echo', { opacity: 0, scale: 0.94, duration: 1.2 }, 0.55)
        .from('.hero-mini', { scale: 0, opacity: 0, duration: 0.7, ease: 'back.out(2)', stagger: 0.12 }, 0.9)

      if (gated) {
        onEnter = () => self.add(() => gsap.delayedCall(0.25, () => tl.play()))
        window.addEventListener('bw:enter', onEnter, { once: true })
      }

      // carry momentum out of the hero: the photo drifts up and the copy recedes as you scroll away
      gsap.to('.hero-visual', {
        y: -70,
        scale: 1.04,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.hero-copy', {
        y: -40,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, ref)
    return () => {
      if (onEnter) window.removeEventListener('bw:enter', onEnter)
      ctx.revert()
    }
  }, [])

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate overflow-hidden bg-gradient-to-b from-blush via-cream to-cream"
    >
      <div aria-hidden className="pointer-events-none absolute -top-32 -left-24 -z-10 h-[26rem] w-[26rem] rounded-full bg-bubblegum/35 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute top-1/3 -right-32 -z-10 h-[30rem] w-[30rem] rounded-full bg-sunset/15 blur-3xl" />

      <div className="mx-auto grid max-w-[1400px] items-center gap-y-16 px-4 pt-24 pb-20 sm:px-8 sm:pt-28 lg:min-h-[100dvh] lg:grid-cols-12 lg:pt-24 lg:pb-16">
        {/* copy sits a layer above the photo so the masthead can run over the arch's edge */}
        <div className="hero-copy relative z-[2] lg:col-span-7 lg:col-start-1 lg:row-start-1">
          <ul className="hero-kicker flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-plum/75 sm:gap-x-3 sm:text-xs sm:tracking-[0.28em]">
            {ROLES.map((role, i) => (
              <li key={role} className="flex items-center gap-2 sm:gap-3">
                {i > 0 && <span aria-hidden className="size-1 rounded-full bg-rose" />}
                {role}
              </li>
            ))}
          </ul>

          <div className="relative mt-5 sm:mt-7">
            <h1 className="font-display text-[clamp(3.25rem,14.6vw,6.25rem)] leading-[0.9] text-plum lg:text-[clamp(6rem,8.4vw,8.5rem)]">
              <span className="block overflow-y-clip">
                <span className="hero-line block font-black uppercase tracking-[-0.035em]">Brandy's</span>
              </span>{' '}
              <span className="block overflow-y-clip pb-[0.06em] text-right lg:-mr-[0.18em]">
                <span className="hero-line inline-block text-[1.12em] font-semibold italic tracking-[-0.03em]">
                  <span className="text-gradient inline-block pr-[0.08em] pl-[0.04em]">
                    Whirl
                  </span>
                </span>
              </span>
            </h1>
            {/* her signature phrase, handwritten into the space the staggered masthead leaves open */}
            <p className="hero-script absolute -bottom-[0.55em] left-[0.1em] w-min origin-left -rotate-6 font-script text-[1.6rem] leading-[1.05] text-rose sm:bottom-[0.1em] sm:text-[2.6rem] lg:bottom-[0.2em] lg:text-[clamp(2.25rem,3vw,2.75rem)]">
              whirlwind, worldwide
            </p>
          </div>

          <p className="hero-sub mt-7 max-w-md text-lg leading-relaxed text-plum/80 sm:text-xl">
            Artist, radio voice and wild heart, sharing the life I love creating.
          </p>
          <div className="hero-cta mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
            <ButtonLink href={LINKS.onlyfans} {...EXTERNAL} size="lg">
              {OF_LABEL} <span aria-hidden>💋</span>
            </ButtonLink>
            <a
              href="#about"
              className="group inline-flex items-center gap-2 py-2 text-base font-semibold text-plum underline decoration-rose/40 decoration-1 underline-offset-[7px] transition-colors hover:text-rose hover:decoration-rose"
            >
              Meet Me
              <ArrowRight aria-hidden size={18} weight="bold" className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <div className="hero-visual relative mx-auto w-full max-w-[26rem] lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:max-w-none">
          <div className="relative">
            {/* arch height is capped by the viewport so the whole cover fits above the fold */}
            <div className="relative mx-auto w-[78%] lg:mr-0 lg:ml-[9%] lg:w-[min(72%,calc((100dvh-10rem)*0.8))]">
              <div aria-hidden className="hero-echo arch absolute -inset-x-4 -top-4 bottom-12 border border-rose/25 sm:-inset-x-5 sm:-top-5" />
              <div className="hero-photo arch-frame relative">
                <div className="arch relative isolate aspect-[4/5] overflow-hidden bg-blush">
                  <div className="hero-settle absolute inset-0 origin-[54%_75%]">
                    {/* landscape source: zoom from the bottom so she fills the lower half and the
                        double rainbow arcs over her head, echoing the arch */}
                    <img
                      src={heroImg}
                      alt="Brandy smiling under a double rainbow in a pink dress"
                      className="size-full origin-bottom scale-[1.34] object-cover object-[60%_100%]"
                      fetchPriority="high"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-mini absolute -top-6 right-0 w-24 rotate-6 sm:w-28 lg:-top-8 lg:right-[1%] lg:w-36">
              <div className="sticker floaty">
                <img src={starlightImg} alt="Brandy under the starlit roof of a Rolls-Royce" className="aspect-[4/5] w-full rounded-lg object-cover object-top" loading="lazy" />
              </div>
            </div>
            <div className="hero-mini absolute -bottom-8 left-0 w-24 -rotate-6 sm:w-28 lg:bottom-[8%] lg:-left-[2%] lg:w-32">
              <div className="sticker floaty [animation-delay:-2.5s]">
                <img src={smileImg} alt="Close-up of Brandy's playful smile" className="aspect-square w-full rounded-lg object-cover object-[50%_22%]" loading="lazy" />
              </div>
            </div>
          </div>

          <p className="hero-kicker mt-16 flex items-center justify-center gap-2.5 text-xs font-semibold uppercase tracking-[0.28em] text-plum/70 lg:absolute lg:right-[2%] lg:bottom-[12%] lg:mt-0 lg:[writing-mode:vertical-rl]">
            New Mexico
            <ArrowRight aria-hidden size={14} weight="bold" className="text-rose lg:rotate-90" />
            <span className="sr-only">to</span> the world
          </p>
        </div>
      </div>
    </section>
  )
}
