import { useEffect, useRef, type PointerEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  InstagramLogo,
  FacebookLogo,
  TiktokLogo,
  SnapchatLogo,
  TwitchLogo,
  EnvelopeSimple,
  CurrencyDollar,
  ArrowUpRight,
} from '@phosphor-icons/react'
import { ButtonLink } from '@/components/ui/button'
import { LINKS, OF_LABEL, EXTERNAL } from '@/lib/constants'
import { prefersReducedMotion } from '@/lib/utils'
import glamImg from '@/assets/img/glam-starlight.jpg'

gsap.registerPlugin(ScrollTrigger)

const SOCIALS = [
  { href: LINKS.instagram, label: 'Instagram', handle: '@brandyswhirl2', Icon: InstagramLogo },
  { href: LINKS.facebook, label: 'Facebook', handle: 'Brandy’s Whirl', Icon: FacebookLogo },
  { href: LINKS.tiktok, label: 'TikTok', handle: '@brandyswhirl', Icon: TiktokLogo },
  { href: LINKS.snapchat, label: 'Snapchat', handle: '@BrandyRareArt', Icon: SnapchatLogo },
]

// white link cards: lift + rose hairline + a soft spotlight that follows the pointer
const CARD =
  'hub-card group relative isolate flex min-w-0 items-center gap-5 rounded-3xl border border-plum/[0.07] bg-white p-6 shadow-[0_18px_50px_-24px_rgb(61_12_47/0.25)] transition-[translate,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-rose/30 hover:shadow-[0_26px_60px_-26px_rgb(214_0_111/0.38)] focus-visible:border-rose/30 motion-reduce:hover:translate-y-0'
const SPOTLIGHT =
  'pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-[radial-gradient(260px_circle_at_var(--mx,20%)_var(--my,50%),rgb(255_46_147/0.09),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100'
const TILE =
  'flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blush text-rose ring-1 ring-rose/10 ring-inset'
const ARROW =
  'ml-auto shrink-0 text-rose/50 transition-[translate,color] duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-rose'

function trackSpotlight(e: PointerEvent<HTMLAnchorElement>) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export function ConnectHub() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.of-mega-card', {
        scale: 0.95,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.of-mega-card', start: 'top 82%' },
      })
      // copy moves only inside the card's own clipped box, so it can't collide with anything
      gsap.from('.of-mega-copy > *', {
        y: 18,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        delay: 0.25,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.of-mega-card', start: 'top 82%' },
      })
      // scale from the bottom edge so a card can never extend below its
      // final bounds mid-animation (no y-translation = no overlap, ever)
      gsap.from('.hub-card', {
        scale: 0.94,
        opacity: 0,
        transformOrigin: '50% 100%',
        stagger: 0.08,
        duration: 0.55,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.hub-grid', start: 'top 85%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="links" ref={ref} className="bg-gradient-to-b from-cream to-blush pt-24 pb-0 sm:pt-28">
      <h2 className="sr-only">Find me online</h2>
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        {/* tier 1: OnlyFans */}
        <div className="of-mega-card relative isolate overflow-hidden rounded-3xl bg-plum shadow-[0_40px_80px_-40px_rgb(61_12_47/0.7)]">
          <img
            src={glamImg}
            alt=""
            aria-hidden
            className="absolute inset-0 -z-10 h-full w-full scale-110 object-cover object-top blur-[2px]"
            loading="lazy"
          />
          {/* layered overlay: directional plum depth, a vignette, and a warm glow under the CTA */}
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(160deg,rgb(61_12_47/0.74)_0%,rgb(61_12_47/0.84)_50%,rgb(40_6_30/0.94)_100%)]" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(70%_55%_at_50%_108%,rgb(255_46_147/0.38),transparent_70%)]" />
          <div aria-hidden className="absolute inset-0 -z-10 shadow-[inset_0_0_140px_rgb(20_2_14/0.55)]" />
          <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[1.25rem] border border-white/15 sm:inset-4" />

          <div className="of-mega-copy flex flex-col items-center px-6 py-16 text-center text-white sm:py-24 lg:py-28">
            {/* centered, so the eyebrow's rule is mirrored on the right (rules drop on phones to keep one line) */}
            <p className="eyebrow eyebrow-light after:h-px after:w-9 after:bg-current after:opacity-60 after:content-[''] max-sm:before:hidden max-sm:after:hidden">
              this is the one that matters
            </p>
            <p className="mt-6 max-w-full break-words font-display leading-none sm:mt-7">
              <span className="block text-[clamp(1.25rem,2.6vw,2.125rem)] font-normal italic text-bubblegum sm:inline">onlyfans.com/</span>
              <span className="block pt-1 text-[clamp(3.25rem,10vw,7.5rem)] font-black tracking-[-0.03em] text-white sm:inline sm:pt-0">rareart</span>
            </p>
            <span aria-hidden className="mt-7 h-px w-16 bg-gradient-to-r from-transparent via-goldfoil to-transparent sm:mt-9" />
            <ButtonLink href={LINKS.onlyfans} {...EXTERNAL} size="lg" className="mt-7 sm:mt-9">
              {OF_LABEL} 💋
            </ButtonLink>
          </div>
        </div>

        {/* tier 2: Cash App · tier 3: socials */}
        {/* grid-cols-1 = minmax(0,1fr): stops the long Twitch handle from widening the column past the phone screen */}
        <div className="hub-grid mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
          <a
            href={LINKS.cashapp}
            {...EXTERNAL}
            className="hub-card group relative isolate flex flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-plum p-8 text-white shadow-[0_24px_60px_-30px_rgb(61_12_47/0.6)] transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_30px_70px_-30px_rgb(61_12_47/0.75)] motion-reduce:hover:translate-y-0 lg:row-span-3"
          >
            <span aria-hidden className="absolute -top-24 -right-24 -z-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgb(232_176_75/0.28),transparent_70%)] opacity-70 transition-opacity duration-300 group-hover:opacity-100" />
            <span aria-hidden className="pointer-events-none absolute inset-3 rounded-[1.125rem] border border-goldfoil/15" />
            <div>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-goldfoil/15 ring-1 ring-goldfoil/30 ring-inset">
                <CurrencyDollar size={30} weight="bold" className="text-goldfoil" />
              </span>
              <p className="mt-6 font-script text-3xl text-bubblegum leading-[1.3] pb-1">
                send a little love
              </p>
              <p className="font-display text-2xl font-black text-goldfoil sm:text-3xl">$BrandysWhirl</p>
              <p className="mt-3 text-white/75">
                Tips are always adored. One tap on Cash App and it lands with a smile.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 font-semibold text-goldfoil">
              Tip on Cash App
              <ArrowUpRight size={20} weight="bold" className="transition-[translate] duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </span>
          </a>

          {SOCIALS.map(({ href, label, handle, Icon }) => (
            <a key={label} href={href} {...EXTERNAL} onPointerMove={trackSpotlight} className={CARD}>
              <span aria-hidden className={SPOTLIGHT} />
              <span className={TILE}>
                <Icon size={28} weight="fill" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-xl font-bold">{label}</span>
                <span className="block truncate text-sm text-plum/70">{handle}</span>
              </span>
              <ArrowUpRight size={22} weight="bold" className={ARROW} />
            </a>
          ))}

          {/* wide card: her newest channel gets its own row. The note wraps under the handle on phones
              instead of truncating; min-w-0 keeps it from ever widening the column. */}
          <a href={LINKS.twitch} {...EXTERNAL} onPointerMove={trackSpotlight} className={`${CARD} lg:col-span-2`}>
            <span aria-hidden className={SPOTLIGHT} />
            <span className={TILE}>
              <TwitchLogo size={28} weight="fill" />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-xl font-bold">Twitch</span>
              <span className="block text-sm text-plum/70 [overflow-wrap:anywhere]">
                @BrandysWhirl
                <span className="sr-only sm:not-sr-only"> · </span>
                <span className="block sm:inline">live streams coming soon</span>
              </span>
            </span>
            <ArrowUpRight size={22} weight="bold" className={ARROW} />
          </a>
        </div>

        {/* tier 4: email, outside the grid so it can never collide with the cards */}
        <a
          href={LINKS.email}
          onPointerMove={trackSpotlight}
          className="group relative isolate z-[2] -mb-10 mt-8 flex min-w-0 items-center justify-center gap-4 rounded-3xl border border-plum/[0.07] bg-white px-5 py-5 text-center shadow-[0_14px_40px_-24px_rgb(61_12_47/0.3)] transition-[border-color,box-shadow] duration-300 hover:border-rose/30 hover:shadow-[0_20px_48px_-24px_rgb(214_0_111/0.38)] sm:px-6"
        >
          <span aria-hidden className={SPOTLIGHT} />
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blush text-rose ring-1 ring-rose/10 ring-inset">
            <EnvelopeSimple size={22} weight="duotone" />
          </span>
          <span className="min-w-0 text-left sm:text-center">
            <span className="block font-semibold text-plum [overflow-wrap:anywhere] sm:inline">BrandysWhirl@gmail.com</span>
            <span className="block font-display text-lg italic text-rose sm:ml-3 sm:inline">say hello</span>
          </span>
        </a>
      </div>
    </section>
  )
}
