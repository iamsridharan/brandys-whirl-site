import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

// One continuous ribbon that winds down the page, drawn in by scroll.
// Anchors alternate between the left and right gutters of each major section,
// so the line rides the margins and stitches the sections together.
const ANCHORS = [
  '#about',
  '#links .hub-grid',
  '.roots-strip',
  '.postcard-grid',
  '.banner-copy',
  '.bento-grid',
  '#whirl-inside .of-close',
]

const HEART_D =
  'M12 21 C5 16 1.5 11.5 1.5 7.5 C1.5 4 4 2 6.6 2 C8.8 2 10.6 3.2 12 5 C13.4 3.2 15.2 2 17.4 2 C20 2 22.5 4 22.5 7.5 C22.5 11.5 19 16 12 21 Z'

export function WhirlRibbon() {
  const svgRef = useRef<SVGSVGElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const heartRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    let ctx: gsap.Context | undefined

    const build = () => {
      const svg = svgRef.current
      const path = pathRef.current
      const heart = heartRef.current
      if (!svg || !path || !heart) return

      if (window.innerWidth < 1024) {
        svg.style.display = 'none'
        return
      }
      svg.style.display = 'block'

      const docH = document.documentElement.scrollHeight
      const w = window.innerWidth
      svg.setAttribute('viewBox', `0 0 ${w} ${docH}`)
      svg.style.height = `${docH}px`

      const pts: { x: number; y: number }[] = []
      const hero = document.querySelector('#top')
      if (hero) {
        const r = hero.getBoundingClientRect()
        pts.push({ x: w * 0.46, y: r.top + window.scrollY + r.height * 0.82 })
      }
      ANCHORS.forEach((selector, i) => {
        const el = document.querySelector(selector)
        if (!el) return
        const r = el.getBoundingClientRect()
        pts.push({
          x: i % 2 === 0 ? w * 0.975 : w * 0.025,
          y: r.top + window.scrollY + r.height * 0.5,
        })
      })
      if (pts.length < 3) return

      let d = `M ${pts[0].x} ${pts[0].y}`
      for (let i = 1; i < pts.length; i++) {
        const p0 = pts[i - 1]
        const p1 = pts[i]
        const dy = (p1.y - p0.y) * 0.55
        d += ` C ${p0.x} ${p0.y + dy}, ${p1.x} ${p1.y - dy}, ${p1.x} ${p1.y}`
      }
      path.setAttribute('d', d)

      const end = pts[pts.length - 1]
      heart.setAttribute('transform', `translate(${end.x - 13} ${end.y + 14}) scale(1.15)`)

      const len = path.getTotalLength()
      path.style.strokeDasharray = `${len}`

      ctx?.revert()
      if (prefersReducedMotion()) {
        path.style.strokeDashoffset = '0'
        heart.style.opacity = '1'
        return
      }
      path.style.strokeDashoffset = `${len}`
      heart.style.opacity = '0'
      ctx = gsap.context(() => {
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
        })
        gsap.to(heart, {
          opacity: 1,
          ease: 'power2.out',
          duration: 0.6,
          scrollTrigger: { trigger: '#whirl-inside', start: 'top 55%' },
        })
      })
    }

    // wait for fonts/images to settle before measuring
    const t = window.setTimeout(build, 700)
    let rT: number | undefined
    const scheduleBuild = () => {
      window.clearTimeout(rT)
      rT = window.setTimeout(build, 350)
    }
    window.addEventListener('resize', scheduleBuild)
    // rebuild when the page height changes (late-loading images, font swaps)
    let lastH = 0
    const ro = new ResizeObserver(() => {
      const h = document.documentElement.scrollHeight
      if (Math.abs(h - lastH) > 40) {
        lastH = h
        scheduleBuild()
      }
    })
    ro.observe(document.body)
    return () => {
      window.clearTimeout(t)
      window.clearTimeout(rT)
      window.removeEventListener('resize', scheduleBuild)
      ro.disconnect()
      ctx?.revert()
    }
  }, [])

  return (
    <svg
      ref={svgRef}
      aria-hidden
      className="pointer-events-none absolute left-0 top-0 z-[5] hidden w-full opacity-30 lg:block"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="whirl-ribbon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff2e93" />
          <stop offset="45%" stopColor="#ff7a45" />
          <stop offset="100%" stopColor="#ff2e93" />
        </linearGradient>
      </defs>
      <path
        ref={pathRef}
        fill="none"
        stroke="url(#whirl-ribbon)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path ref={heartRef} d={HEART_D} fill="#ff2e93" opacity="0" />
    </svg>
  )
}
