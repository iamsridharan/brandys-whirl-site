import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { prefersReducedMotion } from '@/lib/utils'
import portraitImg from '@/assets/img/glam-closeup.jpg'
import hairImg from '@/assets/img/signature-hair.jpg'

gsap.registerPlugin(ScrollTrigger)

const CHIPS = ['Multilingual', 'Knee-length hair', 'Emerald eyes', 'Playful fangs', 'Tiny freckles']

export function About() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.about-photo', {
        clipPath: 'inset(0 0 100% 0)',
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.about-photo', start: 'top 78%' },
      })
      gsap.from('.about-text > *', {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.about-text', start: 'top 75%' },
      })
      gsap.from('.about-chip', {
        scale: 0.6,
        opacity: 0,
        stagger: 0.07,
        duration: 0.5,
        ease: 'back.out(2)',
        scrollTrigger: { trigger: '.about-chips', start: 'top 85%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={ref} className="mx-auto max-w-[1400px] overflow-x-clip px-4 py-24 sm:px-8 sm:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="about-photo sticker -rotate-2">
            <img
              src={portraitImg}
              alt="Portrait of Brandy with long brunette hair and a gold heart necklace"
              className="aspect-[4/5] w-full rounded-xl object-cover"
              loading="lazy"
            />
          </div>
          <div className="sticker floaty absolute right-0 -bottom-10 w-32 sm:-right-4 rotate-6 sm:w-40" style={{ ['--r' as string]: '6deg' }}>
            <img src={hairImg} alt="Brandy's nearly knee-length brunette hair" className="aspect-[3/4] w-full rounded-lg object-cover" loading="lazy" />
          </div>
        </div>

        <div className="about-text">
          <p className="font-script text-4xl text-hotpink leading-[1.3] pb-1">meet me</p>
          <h2 className="mt-2 font-display text-4xl font-black sm:text-5xl">
            I'm Brandy, so glad you're here.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-plum/80">
            I'm an artist, radio personality, voice artist and up-and-coming actress with a deep
            love for nature, authenticity and living with intention. I graduated from UCI and the
            School of Broadcasting &amp; Communications in California. My paintings are filled with
            bold color, my kitties, kachinas and the untamed beauty of the Southwest.
          </p>
          <Card className="mt-8 border-l-4 border-hotpink bg-blush/60">
            <p className="text-lg font-medium leading-relaxed">
              Music has been part of my journey since I was fifteen, when I became friends with
              Tupac and Suge Knight. A front-row seat to a remarkable chapter of hip-hop culture.
            </p>
          </Card>
          <div className="about-chips mt-8 flex flex-wrap gap-3">
            {CHIPS.map((chip) => (
              <Badge key={chip} className="about-chip">
                <span aria-hidden className="text-hotpink">♥</span> {chip}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
