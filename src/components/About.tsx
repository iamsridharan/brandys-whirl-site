import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/lib/utils'
import portraitImg from '@/assets/img/glam-closeup.jpg'
import hairImg from '@/assets/img/signature-hair.jpg'

gsap.registerPlugin(ScrollTrigger)

// "Multilingual" and "Cute Little Feet" are the client's own additions (six items: an even 2-column grid).
const DETAILS = [
  { label: 'Hair', value: 'nearly knee-length' },
  { label: 'Eyes', value: 'emerald green' },
  { label: 'Freckles', value: 'tiny, across the nose' },
  { label: 'Smile', value: 'playful little fangs' },
  { label: 'Feet', value: 'cute and little' },
  { label: 'Multilingual', value: 'English · Spanish · Italian · Portuguese' },
]

export function About() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      // arch rises into view; clearProps so the frame's tinted shadow isn't clipped afterwards
      gsap.from('.about-photo', {
        clipPath: 'inset(100% 0% 0% 0%)',
        duration: 1.1,
        ease: 'power3.out',
        clearProps: 'clipPath',
        scrollTrigger: { trigger: '.about-photo', start: 'top 78%' },
      })
      gsap.from('.about-photo img', {
        scale: 1.12,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.about-photo', start: 'top 78%' },
      })
      gsap.from('.about-polaroid', {
        scale: 0.7,
        rotate: -10,
        opacity: 0,
        duration: 0.7,
        delay: 0.5,
        ease: 'back.out(1.8)',
        scrollTrigger: { trigger: '.about-photo', start: 'top 78%' },
      })
      gsap.from('.about-reveal', {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.about-text', start: 'top 75%' },
      })
      const quote = gsap.timeline({ scrollTrigger: { trigger: '.about-quote', start: 'top 85%' } })
      quote
        .from('.about-quote-mark', { scale: 0.4, opacity: 0, transformOrigin: '50% 80%', duration: 0.7, ease: 'back.out(2)' })
        .from('.about-quote-rule', { scaleX: 0, transformOrigin: '0% 50%', duration: 0.9, ease: 'power3.inOut' }, '<0.1')
        .from('.about-quote blockquote', { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out' }, '<0.15')
      gsap.from('.about-details > h3, .about-detail', {
        y: 18,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.about-details', start: 'top 88%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={ref} className="mx-auto max-w-[1400px] overflow-x-clip px-4 py-24 sm:px-8 sm:py-32">
      <div className="grid items-start gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
        {/* portrait: the signature arch, an echo outline behind it, and a polaroid of the hair */}
        <div className="relative mx-auto w-full max-w-[22rem] sm:max-w-[26rem] lg:sticky lg:top-28 lg:mt-4 lg:max-w-[28rem]">
          <div aria-hidden className="arch absolute inset-0 translate-x-3 translate-y-3 border border-rose/30 sm:translate-x-5 sm:translate-y-5" />
          <div className="about-photo arch-frame relative">
            <div className="arch overflow-hidden">
              <img
                src={portraitImg}
                alt="Portrait of Brandy with long brunette hair and a gold heart necklace"
                className="aspect-[4/5] w-full object-cover object-top"
                loading="lazy"
              />
            </div>
          </div>
          <div className="about-polaroid absolute -bottom-10 right-0 w-28 sm:-right-10 sm:w-36">
            <div className="sticker floaty rotate-6 pb-1 sm:pb-1.5">
              <img
                src={hairImg}
                alt="Brandy's nearly knee-length brunette hair"
                className="aspect-[3/4] w-full rounded-lg object-cover object-[50%_35%]"
                loading="lazy"
              />
              <p aria-hidden className="mt-1 text-center font-script text-xl leading-[1.3] text-plum/80 sm:text-2xl">
                the hair
              </p>
            </div>
          </div>
        </div>

        <div className="about-text mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none">
          <p className="about-reveal eyebrow">meet me</p>
          <h2 className="about-reveal mt-4 font-display text-[clamp(2.25rem,5vw,3.75rem)] font-black leading-[1.02] tracking-[-0.02em]">
            I'm Brandy, so glad you're <em className="font-normal italic">here</em>.
          </h2>
          <p className="about-reveal mt-6 max-w-[60ch] text-lg leading-relaxed text-plum/80">
            I'm an artist, radio personality, voice artist and up-and-coming actress with a deep
            love for nature, authenticity and living with intention. I graduated from UCI and the
            School of Broadcasting &amp; Communications in California. My paintings are filled with
            bold color, my kitties, kachinas and the untamed beauty of the Southwest.
          </p>

          {/* editorial pull-quote */}
          <figure className="about-quote mt-12">
            <div aria-hidden className="flex items-end gap-4">
              <span className="about-quote-mark -mb-[0.42em] font-display text-[5.5rem] font-black leading-none text-goldfoil sm:text-[6.5rem]">
                &ldquo;
              </span>
              <span className="about-quote-rule mb-1 h-px flex-1 bg-gradient-to-r from-goldfoil via-rose/40 to-transparent" />
            </div>
            <blockquote className="mt-2">
              <p className="max-w-[34ch] font-display text-[clamp(1.375rem,2.6vw,1.875rem)] italic leading-[1.32] tracking-[-0.005em] text-plum">
                Music has been part of my journey since I was fifteen, when I became friends with{' '}
                <span className="not-italic font-semibold">Tupac</span> and{' '}
                <span className="whitespace-nowrap not-italic font-semibold">Suge Knight</span>. A front-row seat to a
                remarkable chapter of <span className="whitespace-nowrap">hip-hop</span> culture.
              </p>
            </blockquote>
          </figure>

          {/* signature details */}
          <div className="about-details mt-12">
            <h3 className="font-display text-xl font-bold">Signature details</h3>
            <dl className="mt-4 grid border-b border-plum/15 sm:grid-cols-2 sm:gap-x-10">
              {DETAILS.map(({ label, value }) => (
                <div key={label} className="about-detail border-t border-plum/15 py-4">
                  <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-rose">{label}</dt>
                  <dd className="mt-1.5 font-display text-[1.1875rem] leading-snug text-plum">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
