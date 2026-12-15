import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { InstagramLogo, X } from '@phosphor-icons/react'
import { ButtonLink } from '@/components/ui/button'
import { LINKS, EXTERNAL } from '@/lib/constants'
import { prefersReducedMotion } from '@/lib/utils'

// Small designer-credit toast: slides in from the bottom-left 10s after load,
// once per session, always dismissible. Tablet/desktop only: on phones it would
// sit on top of the floating OnlyFans button, and the footer already carries the credit.
const MIN_WIDTH = '(min-width: 768px)'

export function DesignerPopup() {
  const [show, setShow] = useState(false)
  const [closing, setClosing] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (sessionStorage.getItem('bw-designer-seen') === '1') return
    if (!window.matchMedia(MIN_WIDTH).matches) return
    // the clock only starts once the 18+ gate is open: a visitor reading the gate would
    // otherwise "see" the toast behind an inert page and never get it again this session
    let t = 0
    const start = () => {
      t = window.setTimeout(() => {
        sessionStorage.setItem('bw-designer-seen', '1')
        setShow(true)
      }, 10_000)
    }
    if (sessionStorage.getItem('bw-entered') === '1') start()
    else window.addEventListener('bw:enter', start, { once: true })
    return () => {
      window.removeEventListener('bw:enter', start)
      window.clearTimeout(t)
    }
  }, [])

  useEffect(() => {
    if (!show || !ref.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from(ref.current, { y: 40, opacity: 0, duration: 0.6, ease: 'back.out(1.5)' })
    }, ref)
    return () => ctx.revert()
  }, [show])

  if (!show) return null

  const close = () => {
    if (prefersReducedMotion() || !ref.current) {
      setShow(false)
      return
    }
    setClosing(true)
    gsap.to(ref.current, { y: 30, opacity: 0, duration: 0.35, ease: 'power2.in', onComplete: () => setShow(false) })
  }

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label="Website designer credit"
      className="fixed bottom-6 left-6 z-40 w-[calc(100vw-3rem)] max-w-[20rem] rounded-2xl bg-white p-5 pt-6 shadow-[0_28px_60px_-22px_rgb(61_12_47/0.5)] ring-1 ring-rose/15"
    >
      {/* small whirl-gradient tab: the card's one bit of colour besides the button */}
      <span
        aria-hidden
        className="absolute left-5 top-0 h-1 w-12 rounded-b-full bg-[linear-gradient(90deg,var(--color-hotpink),var(--color-sunset))]"
      />
      <button
        type="button"
        onClick={close}
        aria-label="Dismiss"
        disabled={closing}
        className="absolute right-2.5 top-2.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-plum/70 transition-colors hover:bg-blush hover:text-rose focus-visible:bg-blush focus-visible:text-rose focus-visible:outline-[3px] focus-visible:outline-offset-1 focus-visible:outline-rose"
      >
        <X size={16} weight="bold" aria-hidden />
      </button>
      <p className="eyebrow text-lg!">psst...</p>
      <p className="mt-2 pr-6 text-sm leading-relaxed text-plum/80">
        Love this website? I design them. Get one made for your brand.
      </p>
      <ButtonLink href={LINKS.designer} {...EXTERNAL} size="sm" className="mt-4">
        <InstagramLogo size={18} weight="fill" aria-hidden />
        DM @sridharan_
      </ButtonLink>
    </div>
  )
}
