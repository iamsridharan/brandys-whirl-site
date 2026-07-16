import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Camera, ChatsCircle, PaintBrush } from '@phosphor-icons/react'
import { Card } from '@/components/ui/card'
import { ButtonLink } from '@/components/ui/button'
import { LINKS, OF_LABEL, EXTERNAL } from '@/lib/constants'
import { prefersReducedMotion } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

const PERKS = [
  {
    icon: Camera,
    title: 'Daily whirls',
    body: 'Exclusive photos and videos that never make it to my public pages.',
  },
  {
    icon: ChatsCircle,
    title: 'Real talk',
    body: 'DMs and voice notes from me. Radio voice included, always.',
  },
  {
    icon: PaintBrush,
    title: 'First looks',
    body: 'New paintings, adventures and life moments before anyone else sees them.',
  },
]

export function OnlyFansSection() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.perk-card', {
        y: 50,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.perk-grid', start: 'top 78%' },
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
    <section id="whirl-inside" ref={ref} className="bg-gradient-to-b from-blush via-[#a13c72] to-plum py-24 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-script text-4xl text-bubblegum leading-[1.3] pb-1">whirl inside</p>
          <h2 className="mt-2 font-display text-4xl font-black text-white sm:text-5xl">
            Where the whirl gets personal.
          </h2>
        </div>

        <div className="perk-grid mt-14 grid gap-6 sm:grid-cols-3">
          {PERKS.map((perk) => (
            <Card key={perk.title} className="perk-card text-center">
              <perk.icon size={40} weight="duotone" className="mx-auto text-hotpink" />
              <h3 className="mt-4 font-display text-2xl font-bold">{perk.title}</h3>
              <p className="mt-3 text-plum/75">{perk.body}</p>
            </Card>
          ))}
        </div>

        <div className="of-close mt-16 flex flex-col items-center gap-4 text-center">
          <ButtonLink href={LINKS.onlyfans} {...EXTERNAL} size="lg">
            {OF_LABEL} 💋
          </ButtonLink>
          <p className="max-w-md text-sm text-white/70">
            Created with genuine appreciation for the people who choose to be part of this journey.
          </p>
        </div>
      </div>
    </section>
  )
}
