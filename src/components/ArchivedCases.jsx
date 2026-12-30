import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'
import SplitTextReveal from './SplitTextReveal'

gsap.registerPlugin(ScrollTrigger)

const FILTER_PILLS = [
  { id: 'ALL', label: 'ALL CASES (42)' },
  { id: 'REAL-LIFE HORROR', label: 'REAL-LIFE HORROR (14)' },
  { id: 'TRUE CRIME', label: 'TRUE CRIME (15)' },
  { id: 'UNSOLVED MYSTERIES', label: 'UNSOLVED MYSTERIES (12)' },
  { id: 'LIFE & SURVIVAL', label: 'LIFE & SURVIVAL (8)' },
]

const ARCHIVED_CASES = [
  {
    id: 'zodiac-ciphers',
    title: 'THE ZODIAC CIPHERS',
    category: 'TRUE CRIME',
    location: 'SAN FRANCISCO, USA',
    year: '1969',
    readTime: '14 MIN READ',
    image:
      'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'greenbrier-ghost',
    title: 'THE GREENBRIER GHOST',
    category: 'REAL-LIFE HORROR',
    location: 'WEST VIRGINIA, USA',
    year: '1897',
    readTime: '11 MIN READ',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'mary-celeste',
    title: 'THE MARY CELESTE MYSTERY',
    category: 'UNSOLVED MYSTERIES',
    location: 'ATLANTIC OCEAN',
    year: '1872',
    readTime: '13 MIN READ',
    image:
      'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'juliane-koepcke',
    title: 'JULIANE KOEPCKE: FALL FROM THE SKY',
    category: 'LIFE & SURVIVAL',
    location: 'PERUVIAN AMAZON',
    year: '1971',
    readTime: '15 MIN READ',
    image:
      'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'cyanide-mohan',
    title: 'THE CYANIDE MOHAN CASE',
    category: 'TRUE CRIME',
    location: 'KARNATAKA, INDIA',
    year: '2009',
    readTime: '16 MIN READ',
    image:
      'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'chundawat-diaries',
    title: 'THE CHUNDAWAT DIARIES',
    category: 'REAL-LIFE HORROR',
    location: 'DELHI, INDIA',
    year: '2018',
    readTime: '18 MIN READ',
    image:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
  },
]

export default function ArchivedCases() {
  const [activeFilter, setActiveFilter] = useState('ALL')
  const sectionRef = useRef(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  const filteredCases =
    activeFilter === 'ALL'
      ? ARCHIVED_CASES
      : ARCHIVED_CASES.filter((item) => item.category === activeFilter)

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.archive-reveal-card')
      gsap.set(cards, { y: 70, opacity: 0, scale: 0.96 })

      ScrollTrigger.batch(cards, {
        start: 'top 88%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.16,
          })
        },
      })

      const innerImages = gsap.utils.toArray('.archive-parallax-img')
      innerImages.forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -8, scale: 1.1 },
          {
            yPercent: 8,
            scale: 1.1,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('article'),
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
      id="cases"
      className="max-w-[1440px] mx-auto px-6 md:pl-[72px] md:pr-10 py-16 lg:py-24"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-8 border-b border-hairline">
        <div>
          <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-accent mb-2">
            03 / ALL ARCHIVED CASES
          </span>
          <SplitTextReveal
            as="h2"
            lines={['ALL ARCHIVED CASES']}
            className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-primary"
          />
        </div>
        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
          SHOWING {filteredCases.length} OF 42 FILES
        </span>
      </div>

      {/* Horizontal Filter Pill Bar */}
      <div
        role="tablist"
        aria-label="Filter archived cases by category"
        className="flex flex-wrap items-center gap-2.5 mb-10"
      >
        {FILTER_PILLS.map((pill) => {
          const isActive = activeFilter === pill.id
          return (
            <button
              key={pill.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(pill.id)}
              className={`rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all duration-200 border ${
                isActive
                  ? 'bg-accent text-canvas border-accent'
                  : 'bg-surface/75 text-muted border-hairline hover:text-primary hover:border-white/20'
              }`}
            >
              {pill.label}
            </button>
          )
        })}
      </div>

      {/* 3-Column x 2-Row Compact Editorial Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredCases.map((item) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="story-card archive-reveal-card group relative bg-surface border border-hairline rounded-2xl overflow-hidden flex flex-col justify-between min-h-[320px] hover:border-accent/45 transition-colors"
            >
              {/* Desaturated Cold Blue-Hour Background Photo */}
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="archive-parallax-img w-full h-full object-cover will-change-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C1118] via-[#0C1118]/75 to-[#0C1118]/45" />
              </div>

              {/* Top Category Pill */}
              <div className="relative z-10 p-6 flex items-center justify-between gap-2">
                <span className="inline-block rounded-full bg-[#0C1118]/80 backdrop-blur-md border border-hairline px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                  {item.category}
                </span>
                <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-accent transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>

              {/* Bottom Title + Location/Year + Read Time */}
              <div className="relative z-10 p-6 pt-12">
                <h3 className="font-display text-2xl font-bold uppercase leading-[1.08] tracking-tight text-primary group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <div className="mt-4 pt-4 border-t border-hairline flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
                  <span>
                    {item.location} &bull; {item.year}
                  </span>
                  <span className="text-primary/80">{item.readTime}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Centered Outlined Pill Button */}
      <div className="mt-12 flex justify-center">
        <button
          type="button"
          className="rounded-full border border-white/15 px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary hover:border-accent hover:text-accent transition-colors"
        >
          LOAD MORE ARCHIVED CASES (36+)
        </button>
      </div>
    </section>
  )
}
