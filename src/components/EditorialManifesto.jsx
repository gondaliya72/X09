import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'
import DecryptText from './DecryptText'

gsap.registerPlugin(ScrollTrigger)

const ARCHIVE_CASES = [
  {
    index: '01',
    slug: 'hinterkaifeck',
    title: 'The Hinterkaifeck Murders',
    summary:
      'Six people murdered on an isolated Bavarian farm in 1922. Days before, the father found footprints leading into the barn—and none leading back out.',
    image: '/images/hinterkaifeck-farm.jpg',
    videoSrc: '/videos/video_1.mp4',
  },
  {
    index: '02',
    slug: 'alvarenga',
    expandedBg: '#081B26',
    title: 'Lost at Sea: 438 Days',
    summary:
      "A fisherman from Mexico drifted over 6,000 miles across the Pacific Ocean for 438 days after a storm destroyed his boat's engine—and survived to walk ashore in the Marshall Islands.",
    image: '/images/alvarenga-boat.webp',
    videoSrc: '/videos/video_1.mp4',
  },
  {
    index: '03',
    slug: 'covid-19',
    expandedBg: '#0D1211',
    title: 'COVID-19: 90 Days',
    summary:
      'In less than three months, an unexplained pneumonia cluster silenced global aviation, emptied capital streets, and altered modern history.',
    image:
      'https://images.unsplash.com/photo-1584483766114-2cea6facdf57?auto=format&fit=crop&w=1200&q=80',
    videoSrc: '/videos/video_1.mp4',
  },
  {
    index: '04',
    slug: 'chernobyl',
    expandedBg: '#0C100D',
    title: 'Chernobyl: 01:23:40',
    summary:
      'A routine late-night safety test blew the 1,000-ton lid off Reactor 4 in Soviet Ukraine, releasing an invisible radioactive cloud and creating a permanent ghost city.',
    image:
      'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80',
    videoSrc: '/videos/video_1.mp4',
  },
  {
    index: '05',
    slug: 'titanic',
    expandedBg: '#0B1221',
    title: 'RMS Titanic: 11:40 PM',
    summary:
      'Built as the pinnacle of Edwardian engineering and declared practically unsinkable, the Titanic struck an iceberg on its maiden voyage and vanished beneath the North Atlantic in 2 hours and 40 minutes.',
    image: '/images/titanic-ocean.jpg',
    videoSrc: '/videos/video_1.mp4',
  },
]

function splitSummaryMidpoint(text) {
  const words = text.split(' ')
  const mid = Math.ceil(words.length / 2)
  return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')]
}

function CaseAccordionCard({ item, isExpanded, prefersReducedMotion, onNavigate }) {
  const cardBgVideoRef = useRef(null)
  const cardPillVideoRef = useRef(null)
  const dossierPath = item.slug ? `/case/${item.slug}` : null
  const showVideo = isExpanded || prefersReducedMotion
  const [summaryStart, summaryEnd] = splitSummaryMidpoint(item.summary)

  useEffect(() => {
    if (!showVideo) return
    cardBgVideoRef.current?.play().catch(() => { })
    cardPillVideoRef.current?.play().catch(() => { })
  }, [showVideo])

  return (
    <article
      onClick={() => {
        if (dossierPath && onNavigate) onNavigate(dossierPath)
      }}
      className={`scroll-case-card relative rounded-2xl border border-[#262626] hover:border-[#404040] overflow-hidden transition-colors duration-200 will-change-[height,min-height,background-color] ${dossierPath ? 'cursor-pointer' : ''
        } ${prefersReducedMotion
          ? 'bg-[#050507] text-[#F4F4F0] min-h-[320px]'
          : 'bg-[#141414] text-[#F4F4F0] h-[92px] min-h-[92px]'
        }`}
    >
      {/* Full-Bleed Looping Background Video (Mounted Only When Expanded) */}
      <div
        aria-hidden="true"
        className="case-bg-wrap pointer-events-none absolute inset-0 overflow-hidden will-change-[opacity,transform]"
        style={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
      >
        {showVideo && (
          <video
            ref={cardBgVideoRef}
            src="/videos/video_1.mp4"
            poster={item.image}
            autoPlay
            loop
            muted
            playsInline
            onPlay={() => cardPillVideoRef.current?.play().catch(() => { })}
            onTimeUpdate={(e) => {
              const bg = e.currentTarget
              const pill = cardPillVideoRef.current
              if (pill && Math.abs(pill.currentTime - bg.currentTime) > 0.15) {
                pill.currentTime = bg.currentTime
              }
            }}
            className="absolute inset-0 w-full h-full object-cover z-0 opacity-75"
          />
        )}
        <div className="absolute inset-0 bg-[#0A0A0A]/55 z-[1] pointer-events-none" />
      </div>

      {/* Card Content with consistent px-10 py-7 padding */}
      <div className="relative z-10 px-10 py-7 flex flex-col justify-between h-full">
        <div className="flex items-center justify-between gap-6">
          <h3
            className="case-title font-sans font-medium text-lg sm:text-2xl tracking-tight leading-none"
            style={{
              textTransform: 'none',
              letterSpacing: '-0.015em',
            }}
          >
            {item.title}
          </h3>
          <span className="case-num font-sans font-medium text-lg sm:text-2xl tabular-nums shrink-0 leading-none">
            {item.index}
          </span>
        </div>

        <div
          className="case-body flex-1 flex flex-col justify-between pt-4 will-change-[opacity,transform]"
          style={
            prefersReducedMotion
              ? { opacity: 1, pointerEvents: 'auto' }
              : { opacity: 0, pointerEvents: 'none' }
          }
        >
          <div className="flex flex-col items-center justify-center text-center mx-auto max-w-3xl my-auto">
            <p className="text-base md:text-xl leading-relaxed text-[#F4F4F0]">
              {summaryStart}
              {showVideo && (
                <span className="inline-flex items-center justify-center overflow-hidden rounded-full border border-white/40 align-middle mx-2 md:mx-3 h-[1.45em] w-[3.8em] md:h-[1.65em] md:w-[4.4em] shadow-xl bg-black/50">
                  <video
                    ref={cardPillVideoRef}
                    src="/videos/video_1.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover scale-125 pointer-events-none opacity-100"
                  />
                </span>
              )}
              {summaryEnd}
            </p>
          </div>

          <a
            href={dossierPath || `#case-${item.index}`}
            onClick={(e) => {
              if (dossierPath && onNavigate) {
                e.preventDefault()
                e.stopPropagation()
                onNavigate(dossierPath)
              }
            }}
            className="group/explore mt-4 self-start inline-flex items-center gap-3 text-sm font-medium text-white hover:text-white/90 transition-colors"
          >
            <span className="link-underline">Explore</span>
            <span
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-transform duration-300 group-hover/explore:scale-105 ${item.slug === 'covid-19'
                ? 'bg-[#C9821E] text-[#111514]'
                : item.slug === 'chernobyl'
                  ? 'bg-[#2E6F40] text-[#EAECE8]'
                  : item.slug === 'titanic'
                    ? 'bg-[#A67C52] text-[#0B1221]'
                    : 'bg-white text-black'
                }`}
            >
              <ArrowUpRight className="w-4 h-4 stroke-[2] transition-transform duration-300 group-hover/explore:translate-x-0.5 group-hover/explore:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>
    </article>
  )
}

export default function EditorialManifesto({ onNavigate }) {
  const sectionRef = useRef(null)
  const stackRef = useRef(null)
  const prefersReducedMotion = usePrefersReducedMotion()
  const [expandedCards, setExpandedCards] = useState(() =>
    ARCHIVE_CASES.map(() => false)
  )

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !stackRef.current) {
      return undefined
    }

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.scroll-case-card')

      // Ensure all cards start collapsed in dark charcoal (#141414) state
      cards.forEach((card) => {
        const title = card.querySelector('.case-title')
        const num = card.querySelector('.case-num')
        const bgWrap = card.querySelector('.case-bg-wrap')
        const body = card.querySelector('.case-body')

        gsap.set(card, {
          backgroundColor: '#141414',
          height: 92,
          minHeight: 92,
        })
        gsap.set([title, num], { color: '#F4F4F0', opacity: 1 })
        gsap.set(bgWrap, { opacity: 0, scale: 1.05 })
        gsap.set(body, { opacity: 0, y: 16, pointerEvents: 'none' })
      })

      // Single sequential scrubbed timeline so cards open & close strictly one by one
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: stackRef.current,
          start: 'top 70%',
          end: '+=1600',
          scrub: 1.4,
          invalidateOnRefresh: true,
          onUpdate: () => {
            const currentTime = masterTl.time()
            setExpandedCards((prev) => {
              let changed = false
              const next = cards.map((_, idx) => {
                const active = currentTime >= idx + 0.32
                if (active !== prev[idx]) changed = true
                return active
              })
              return changed ? next : prev
            })
          },
        },
      })

      cards.forEach((card, idx) => {
        const title = card.querySelector('.case-title')
        const num = card.querySelector('.case-num')
        const bgWrap = card.querySelector('.case-bg-wrap')
        const body = card.querySelector('.case-body')
        const targetBg = ARCHIVE_CASES[idx]?.expandedBg || '#050507'

        const slotStart = idx * 1

        masterTl
          .to(
            card,
            {
              backgroundColor: '#1C1C1F',
              duration: 0.35,
              ease: 'none',
            },
            slotStart
          )
          .to(
            [title, num],
            {
              color: '#F4F4F0',
              duration: 0.35,
              ease: 'none',
            },
            slotStart
          )
          .to(
            card,
            {
              backgroundColor: targetBg,
              height: 320,
              minHeight: 320,
              duration: 0.65,
              ease: 'power2.out',
            },
            slotStart + 0.35
          )
          .to(
            [title, num],
            {
              color: '#FFFFFF',
              duration: 0.45,
              ease: 'none',
            },
            slotStart + 0.35
          )
          .to(
            bgWrap,
            {
              opacity: 1,
              scale: 1,
              duration: 0.55,
              ease: 'power2.out',
            },
            slotStart + 0.45
          )
          .to(
            body,
            {
              opacity: 1,
              y: 0,
              pointerEvents: 'auto',
              duration: 0.55,
              ease: 'power2.out',
            },
            slotStart + 0.45
          )
      })

      ScrollTrigger.refresh()
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section
      ref={sectionRef}
      aria-label="Archive scroll-triggered case stack"
      className="relative w-full bg-[#0A0909] text-[#F5F2EE] px-6 md:px-10 pt-16 sm:pt-20 pb-14 sm:pb-16"
    >
      <div className="w-full max-w-[1440px] mx-auto">
        {/* Top Flanking Corner Metadata */}
        <div className="flex items-start justify-between text-[11px] font-medium uppercase tracking-[0.14em] text-[#8A8A8E] mb-10 sm:mb-12">
          <div>
            <span className="block text-[#8A8A8E]">
              <DecryptText text="X09 RUNNING" />
            </span>
            <span className="block text-[#8A8A8E]/70 mt-0.5">8 YEARS</span>
          </div>
          <span className="text-[#8A8A8E]">
            <DecryptText text="2018–2026" />
          </span>
        </div>

        {/* Sequential One-by-One Scroll-Triggered Case Cards (01-05) */}
        <div ref={stackRef} className="max-w-4xl mx-auto flex flex-col gap-3">
          {ARCHIVE_CASES.map((item, idx) => (
            <CaseAccordionCard
              key={item.index}
              item={item}
              isExpanded={expandedCards[idx]}
              prefersReducedMotion={prefersReducedMotion}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
