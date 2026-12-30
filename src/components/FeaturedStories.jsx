import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'
import SplitTextReveal from './SplitTextReveal'

gsap.registerPlugin(ScrollTrigger)

const FEATURED_CARDS = [
  {
    id: 'bhangarh',
    category: '01 / REAL-LIFE HORROR',
    title: 'THE NIGHT AT BHANGARH FORT',
    badge: 'PARALLAX // 0.25',
    offsetClass: 'lg:mt-0',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80',
    alt: 'Abandoned stone fort ruins in darkness',
  },
  {
    id: 'burari',
    category: '02 / CRIME CASE',
    title: 'THE BURARI DEATHS',
    badge: 'PARALLAX // 0.12',
    offsetClass: 'lg:mt-20',
    image:
      'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=900&q=80',
    alt: 'Shadowed residential corridor at night',
  },
  {
    id: 'sea-survival',
    category: '03 / LIFE & SURVIVAL',
    title: 'LOST 11 DAYS AT SEA',
    badge: 'PARALLAX // 0.28',
    offsetClass: 'lg:mt-40',
    image:
      'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=900&q=80',
    alt: 'Dark turbulent open ocean swells',
  },
]

export default function FeaturedStories() {
  const sectionRef = useRef(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined

    const ctx = gsap.context(() => {
      const curtains = gsap.utils.toArray('.featured-curtain')
      const imgs = gsap.utils.toArray('.featured-curtain-img')

      gsap.set(curtains, { clipPath: 'inset(100% 0% 0% 0%)' })
      gsap.set(imgs, { scale: 1.15 })

      ScrollTrigger.batch('.featured-story-card', {
        start: 'top 86%',
        once: true,
        onEnter: (batch) => {
          batch.forEach((card, index) => {
            const curtain = card.querySelector('.featured-curtain')
            const img = card.querySelector('.featured-curtain-img')

            gsap.to(curtain, {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.05,
              delay: index * 0.14,
              ease: 'power3.out',
            })

            gsap.to(img, {
              scale: 1.0,
              duration: 1.25,
              delay: index * 0.14,
              ease: 'power3.out',
            })
          })
        },
      })

      gsap.utils.toArray('.featured-parallax-wrap').forEach((wrap) => {
        gsap.fromTo(
          wrap,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: wrap.closest('article'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section
      ref={sectionRef}
      id="stories"
      className="max-w-[1440px] mx-auto px-6 md:pl-[72px] md:pr-10 pt-16 pb-24 lg:pb-32"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-12 border-b border-hairline">
        <div>
          <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-accent mb-2">
            01 / FEATURED STORIES
          </span>
          <SplitTextReveal
            as="h2"
            lines={['FEATURED STORIES']}
            className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-primary"
          />
        </div>
        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
          03 ACTIVE DOSSIERS
        </span>
      </div>

      {/* 3-Column Diagonally Staggered Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {FEATURED_CARDS.map((card) => (
          <article
            key={card.id}
            className={`story-card featured-story-card group bg-surface/90 backdrop-blur-md border border-hairline rounded-2xl p-5 transition-colors duration-300 hover:border-accent/45 ${card.offsetClass}`}
          >
            {/* Rounded Dark Atmospheric Photo with Curtain Reveal + Cold Duotone */}
            <div className="relative rounded-xl overflow-hidden aspect-[4/5] bg-canvas">
              <div className="featured-curtain w-full h-full will-change-[clip-path]">
                <div className="featured-parallax-wrap w-full h-full scale-110 will-change-transform">
                  <img
                    src={card.image}
                    alt={card.alt}
                    className="featured-curtain-img w-full h-full object-cover will-change-transform"
                  />
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#141B24]/95 via-transparent to-[#0C1118]/45 pointer-events-none" />

              <span className="absolute top-3.5 right-3.5 bg-[#0C1118]/80 backdrop-blur-md border border-hairline rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-primary">
                {card.badge}
              </span>
            </div>

            {/* Metadata + Title + Read Dossier Link */}
            <div className="pt-6 pb-1 px-1">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                {card.category}
              </span>
              <h3 className="mt-2.5 font-display text-2xl sm:text-[28px] font-bold uppercase leading-[1.08] tracking-tight text-primary">
                {card.title}
              </h3>

              <a
                href={`#${card.id}`}
                className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary/90 hover:text-accent transition-colors"
              >
                <span className="link-underline">READ DOSSIER</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
