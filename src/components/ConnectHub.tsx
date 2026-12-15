import { useEffect, useRef } from 'react'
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
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        {/* tier 1: OnlyFans */}
        <div className="of-mega-card relative overflow-hidden rounded-3xl">
          <img
            src={glamImg}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full scale-110 object-cover object-top blur-[2px]"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-plum/85 to-hotpink/60" />
          <div className="relative flex flex-col items-center gap-6 px-6 py-16 text-center text-white sm:py-24">
            <p className="font-script text-3xl text-bubblegum sm:text-4xl leading-[1.3] pb-1">
              this is the one that matters
            </p>
            <p className="max-w-full break-words font-display text-2xl font-black sm:text-4xl lg:text-5xl">
              onlyfans.com/<span className="text-bubblegum">rareart</span>
            </p>
            <ButtonLink href={LINKS.onlyfans} {...EXTERNAL} size="lg" className="scale-105">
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
            className="hub-card group flex flex-col justify-between gap-8 rounded-3xl bg-plum p-8 text-white transition-transform duration-300 hover:-translate-y-1 lg:row-span-3"
          >
            <div>
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-goldfoil/20">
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
              <ArrowUpRight size={20} weight="bold" className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </span>
          </a>

          {/* wide card: her newest channel gets its own row */}
          {SOCIALS.map(({ href, label, handle, Icon }) => (
            <a
              key={label}
              href={href}
              {...EXTERNAL}
              className="hub-card group flex items-center gap-5 rounded-3xl bg-white p-6 shadow-[0_18px_50px_-24px_rgb(61_12_47/0.25)] transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blush text-hotpink">
                <Icon size={28} weight="fill" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-xl font-bold">{label}</span>
                <span className="block truncate text-sm text-plum/60">{handle}</span>
              </span>
              <ArrowUpRight
                size={22}
                weight="bold"
                className="ml-auto shrink-0 text-bubblegum transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-hotpink"
              />
            </a>
          ))}
          <a
            href={LINKS.twitch}
            {...EXTERNAL}
            className="hub-card group flex items-center gap-5 rounded-3xl bg-white p-6 shadow-[0_18px_50px_-24px_rgb(61_12_47/0.25)] transition-transform duration-300 hover:-translate-y-1 lg:col-span-2"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blush text-hotpink">
              <TwitchLogo size={28} weight="fill" />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-xl font-bold">Twitch</span>
              <span className="block truncate text-sm text-plum/60">@BrandysWhirl · live streams coming soon</span>
            </span>
            <ArrowUpRight
              size={22}
              weight="bold"
              className="ml-auto shrink-0 text-bubblegum transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-hotpink"
            />
          </a>
        </div>

        {/* tier 4: email, outside the grid so it can never collide with the cards */}
        <a
          href={LINKS.email}
          className="group relative z-[2] -mb-10 mt-8 flex items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-hotpink/35 bg-white p-6 text-center shadow-[0_14px_40px_-24px_rgb(61_12_47/0.3)] transition-colors duration-300 hover:border-hotpink"
        >
          <EnvelopeSimple size={24} weight="duotone" className="text-hotpink" />
          <span className="font-semibold text-plum">
            BrandysWhirl@gmail.com
            <span className="ml-2 font-script text-2xl text-hotpink">say hello</span>
          </span>
        </a>
      </div>
    </section>
  )
}
