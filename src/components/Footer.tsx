import {
  InstagramLogo,
  XLogo,
  TiktokLogo,
  SnapchatLogo,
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
  { href: LINKS.youtube, label: 'YouTube', Icon: YoutubeLogo },
  { href: LINKS.facebook, label: 'Facebook', Icon: FacebookLogo },
  { href: LINKS.email, label: 'Email', Icon: EnvelopeSimple },
  { href: LINKS.cashapp, label: 'Cash App', Icon: CurrencyDollar },
]

export function Footer() {
  return (
    <footer className="bg-plum px-4 py-20 text-center text-white sm:px-8">
      <p className="font-script text-5xl text-bubblegum sm:text-6xl leading-[1.2] pb-2">
        so glad you're here
      </p>
      <p className="mx-auto mt-4 max-w-md text-white/75">
        Take a look around, stay as long as you'd like, and welcome to my world.
      </p>
      <p className="mt-6 font-script text-3xl text-goldfoil leading-[1.3] pb-1">Love, Brandy</p>

      <div className="mx-auto mt-10 flex max-w-xl flex-wrap items-center justify-center gap-3">
        {SOCIALS.map(({ href, label, Icon }) => (
          <a
            key={label}
            href={href}
            {...EXTERNAL}
            aria-label={label}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-hotpink"
          >
            <Icon size={22} weight="fill" />
          </a>
        ))}
      </div>

      <p className="mt-10 text-sm text-white/50">
        Find me on{' '}
        <a href={LINKS.onlyfans} {...EXTERNAL} className="font-semibold text-bubblegum underline-offset-4 hover:underline">
          OnlyFans
        </a>{' '}
        · BrandysWhirl@gmail.com
      </p>
      <p className="mt-3 text-xs text-white/35">© 2026 Brandy's Whirl · 18+ only</p>
    </footer>
  )
}
