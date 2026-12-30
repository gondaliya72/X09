import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'
import { K72Footer, K72HeaderNav } from './K72Chrome'

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  )
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = (e) => setIsDesktop(e.matches)
    setIsDesktop(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return isDesktop
}

const EASE = [0.22, 1, 0.36, 1]

const PAGE_TITLES = {
  operations: 'ATTACKS',
  nations: 'COUNTRIES',
  horror: 'HORROR',
  survival: 'SURVIVAL',
  murder: 'MURDER',
  accident: 'ACCIDENT',
}

function ExpandingCaseRow({ pair, onNavigate, prefersReducedMotion, isDesktop }) {
  const rowRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'center center'],
  })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 26,
    mass: 0.4,
  })
  const rowHeight = useTransform(smooth, [0, 1], [130, 520])

  const useDesktopExpand = isDesktop && !prefersReducedMotion

  return (
    <div ref={rowRef} className="w-full px-3 md:px-3 bg-white">
      <motion.div
        style={useDesktopExpand ? { height: rowHeight } : undefined}
        className={`grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-3 w-full ${
          useDesktopExpand ? 'min-h-[130px]' : 'h-auto md:h-[520px]'
        }`}
      >
        {pair.map((item) => (
          <article
            key={item.id}
            onClick={() => onNavigate?.(item.route)}
            className="group relative w-full h-[280px] sm:h-[340px] md:h-full overflow-hidden rounded-[20px] md:rounded-none md:hover:rounded-[36px] transition-[border-radius] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer bg-neutral-200"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:scale-105"
            />

            {/* Dark Scrim Overlay */}
            <div className="absolute inset-0 bg-black/0 md:group-hover:bg-black/35 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none" />

            {/* Mobile-Only Minimal Bottom-Left Label Pill */}
            <div className="md:hidden absolute bottom-3 left-3 z-10 max-w-[calc(100%-24px)] pointer-events-none">
              <span className="inline-block truncate bg-black/60 backdrop-blur-sm text-white text-[11px] uppercase tracking-wider px-3 py-1.5 rounded-full">
                {item.title} · {item.year}
              </span>
            </div>

            {/* Centered Outlined Pill Badge (Desktop Hover) */}
            <div className="hidden md:flex absolute inset-0 items-center justify-center pointer-events-none">
              <span className="inline-flex items-center justify-center rounded-full border-[2px] border-white px-7 py-2.5 text-white font-sans font-medium uppercase tracking-tight text-2xl md:text-4xl leading-none opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                VIEW DOSSIER
              </span>
            </div>
          </article>
        ))}
      </motion.div>
    </div>
  )
}

export default function K72ArchiveGridPage({
  slug,
  cases,
  operationsCount,
  nationsCount,
  onNavigate,
  onOpenMenu,
}) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const isDesktop = useIsDesktop()

  const pageTitle = PAGE_TITLES[slug] || (slug || 'ARCHIVE').toUpperCase()
  const supCount = String(cases.length).padStart(2, '0')

  const pairs = useMemo(() => {
    const rows = []
    for (let i = 0; i < cases.length; i += 2) {
      rows.push(cases.slice(i, i + 2))
    }
    return rows
  }, [cases])

  return (
    <div className="theme-k72 min-h-screen bg-[#FFFFFF] text-[#000000] font-sans relative overflow-x-hidden">
      <K72HeaderNav
        operationsCount={operationsCount}
        nationsCount={nationsCount}
        onNavigate={onNavigate}
        onOpenMenu={onOpenMenu}
      />

      {/* Pure Oversized Title Header (ATTACKS⁰ˣ / COUNTRIES⁰ˣ) */}
      <div className="px-3 md:px-4 pt-20 pb-6 md:pt-48 md:pb-4 bg-white">
        <div className="overflow-hidden py-2 md:py-3">
          <motion.h1
            initial={prefersReducedMotion ? false : { y: '110%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.18, ease: EASE }}
            style={{
              fontFamily:
                "'Inter', 'Helvetica Neue', 'DM Sans', Arial, sans-serif",
            }}
            className="inline-flex items-start font-['Inter','Helvetica_Neue','DM_Sans',Arial,sans-serif] font-normal uppercase text-black tracking-[-0.03em] md:tracking-[-0.02em] leading-[0.88] md:leading-[0.85] text-[clamp(2.8rem,14vw,10rem)] md:text-[clamp(4rem,13.5vw,11.5rem)]"
          >
            <span>{pageTitle}</span>
            <sup className="font-normal text-[0.3em] md:text-[clamp(1.2rem,2.6vw,2.4rem)] leading-none tracking-normal ml-1 mt-[0.12em] align-top text-black">
              {supCount}
            </sup>
          </motion.h1>
        </div>
      </div>

      {/* Clean 2-Column (1-Column Mobile) Full-Bleed Card Grid */}
      <main className="flex flex-col gap-3 md:gap-3 bg-white pb-10 md:pb-0">
        {pairs.map((pair, idx) => (
          <ExpandingCaseRow
            key={pair[0]?.id || idx}
            pair={pair}
            onNavigate={onNavigate}
            prefersReducedMotion={prefersReducedMotion}
            isDesktop={isDesktop}
          />
        ))}
      </main>

      <K72Footer onNavigate={onNavigate} />
    </div>
  )
}
