import {
  InstagramLogo,
  XLogo,
  TiktokLogo,
  SnapchatLogo,
  TwitchLogo,
  YoutubeLogo,
  FacebookLogo,
  EnvelopeSimple,
  CurrencyDollar,
} from '@phosphor-icons/react'
import { LINKS, EXTERNAL } from '@/lib/constants'

const SOCIALS = [
  { href: LINKS.instagram, label: 'Instagram', Icon: InstagramLogo },
  { href: LINKS.x, label: 'X', Icon: XLogo },
  { href: LINKS.tiktok, label: 'TikTok', Icon: TiktokLogo },
  { href: LINKS.snapchat, label: 'Snapchat', Icon: SnapchatLogo },
  { href: LINKS.twitch, label: 'Twitch', Icon: TwitchLogo },
  { href: LINKS.youtube, label: 'YouTube', Icon: YoutubeLogo },
  { href: LINKS.facebook, label: 'Facebook', Icon: FacebookLogo },
  { href: LINKS.email, label: 'Email', Icon: EnvelopeSimple },
  { href: LINKS.cashapp, label: 'Cash App', Icon: CurrencyDollar },
]

// bubblegum ring reads far better on plum than the global rose one (7.5:1 vs 3.2:1)
const FOCUS = 'focus-visible:outline-bubblegum'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    // -mt-px tucks the footer under the section above so a fractional seam can't flash cream;
    // the tall bottom padding on phones keeps the last line clear of the floating CTA
    <footer className="relative -mt-px bg-plum px-4 pt-14 pb-28 text-white sm:px-8 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-12 text-center lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16 lg:text-left">
          <div>
            <p className="pb-2 font-script text-[clamp(3.25rem,8vw,5.25rem)] leading-[1.1] text-bubblegum">
              welcome to my world
            </p>
            <p className="mx-auto mt-3 max-w-md text-lg leading-relaxed text-white/80 lg:mx-0">
              Take a look around and stay as long as you'd like.
            </p>
            <p className="mt-5 pb-1 font-script text-4xl leading-[1.3] text-goldfoil">Love, Brandy</p>
          </div>

          <div className="flex flex-col items-center gap-6 lg:items-end lg:text-right">
            <ul className="flex max-w-[18.75rem] flex-wrap justify-center gap-3 sm:max-w-none lg:grid lg:grid-cols-3">
              {SOCIALS.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...EXTERNAL}
                    aria-label={label}
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.08] text-white ring-1 ring-inset ring-white/12 transition-[background-color,translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-hotpink hover:ring-hotpink lg:h-14 lg:w-14 ${FOCUS}`}
                  >
                    <Icon size={22} weight="fill" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-sm text-white/75">
              Find me on{' '}
              <a
                href={LINKS.onlyfans}
                {...EXTERNAL}
                className={`rounded-sm font-semibold text-bubblegum underline-offset-4 hover:underline ${FOCUS}`}
              >
                OnlyFans
              </a>{' '}
              · BrandysWhirl@gmail.com
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-center gap-6 border-t border-white/12 pt-8 sm:mt-16 sm:flex-row sm:justify-between">
          <p className="text-sm text-white/70">© {year} Brandy's Whirl · 18+ only</p>
          <a
            href={LINKS.designer}
            {...EXTERNAL}
            className={`group inline-flex items-center gap-3 rounded-full bg-white/[0.06] px-5 py-3 ring-1 ring-inset ring-white/10 transition-colors hover:bg-white/10 ${FOCUS}`}
          >
            <InstagramLogo size={20} weight="fill" aria-hidden className="shrink-0 text-bubblegum" />
            <span className="text-sm text-white/75">
              Designed with <span aria-hidden className="text-hotpink">♥</span>
              <span className="sr-only">love</span> by{' '}
              <span className="font-display text-base font-bold text-gradient">Sridharan</span>{' '}
              <span className="font-semibold text-bubblegum underline-offset-4 group-hover:underline">@sridharan_</span>
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
