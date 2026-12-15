import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { InstagramLogo, X } from '@phosphor-icons/react'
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
    const t = window.setTimeout(() => {
      sessionStorage.setItem('bw-designer-seen', '1')
      setShow(true)
    }, 10_000)
    return () => window.clearTimeout(t)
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
      className="fixed bottom-4 left-4 z-40 w-[calc(100vw-2rem)] max-w-xs rounded-3xl bg-white p-5 shadow-[0_24px_60px_-20px_rgb(61_12_47/0.45)] ring-1 ring-hotpink/15 sm:bottom-6 sm:left-6"
    >
      <button
        onClick={close}
        aria-label="Dismiss"
        disabled={closing}
        className="absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-plum/50 transition-colors hover:bg-blush hover:text-plum"
      >
        <X size={16} weight="bold" />
      </button>
      <p className="font-script text-3xl text-hotpink leading-[1.3] pb-1">psst...</p>
      <p className="mt-1 pr-6 text-sm leading-relaxed text-plum/80">
        Love this website? I design them. Get one made for your brand.
      </p>
      <a
        href={LINKS.designer}
        {...EXTERNAL}
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-hotpink to-sunset px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_26px_-10px_rgb(255_46_147/0.55)] transition-transform hover:-translate-y-0.5"
      >
        <InstagramLogo size={18} weight="fill" />
        DM @sridharan_
      </a>
    </div>
  )
}
