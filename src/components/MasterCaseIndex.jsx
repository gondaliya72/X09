import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'
import SplitTextReveal from './SplitTextReveal'

const INDEX_CASES = [
  {
    index: '04',
    title: 'THE STONEMAN MURDERS',
    category: 'TRUE CRIME • CALCUTTA 1989',
    summary:
      'Over six months in 1989, thirteen pavement dwellers were killed in their sleep by an unidentified assailant wielding heavy concrete slabs—vanishing before dawn without a single witness.',
    image:
      'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=900&q=80',
  },
  {
    index: '05',
    title: 'THE HINTERKAIFECK FARM',
    category: 'REAL-LIFE HORROR • BAVARIA 1922',
    summary:
      'Days before six residents of an isolated Bavarian farmstead were murdered, footprints appeared in fresh snow leading from the forest into the barn—with none leading back out.',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80',
  },
  {
    index: '06',
    title: 'SURVIVAL OF JULIANE KOEPCKE',
    category: 'LIFE & SURVIVAL • PERU 1971',
    summary:
      'Sole survivor of LANSA Flight 508 after falling 10,000 feet strapped to her seat, seventeen-year-old Juliane trekked eleven days through dense Amazon rainforest to reach river loggers.',
    image:
      'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=80',
  },
  {
    index: '07',
    title: 'THE ROANOKE COLONY',
    category: 'UNSOLVED MYSTERIES • 1590',
    summary:
      'When supply ships returned to Roanoke Island after three years at sea, all 115 English settlers had vanished—leaving only dismantled dwellings and the word CROATOAN carved into a post.',
    image:
      'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=900&q=80',
  },
  {
    index: '08',
    title: 'THE VILLISCA AXE MURDERS',
    category: 'TRUE CRIME • IOWA 1912',
    summary:
      'Eight victims—six members of the Moore family and two young guests—were killed inside a quiet Iowa home while mirrors were covered with cloth and a four-pound slab of bacon was left beside the stove.',
    image:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
  },
  {
    index: '09',
    title: 'LOST AT SEA: THE TEIGNMOUTH ELECTRON',
    category: 'LIFE & SURVIVAL • NORTH ATLANTIC 1969',
    summary:
      'Found drifting upright and undamaged in the middle of the Atlantic, Donald Crowhurst’s trimaran held two conflicting logbooks revealing months of fabricated coordinates and growing isolation.',
    image:
      'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=900&q=80',
  },
]

const ACCORDION_EASE = [0.22, 1, 0.36, 1]

export default function MasterCaseIndex() {
  const [activeIndex, setActiveIndex] = useState('04')
  const prefersReducedMotion = usePrefersReducedMotion()

  const transition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.45, ease: ACCORDION_EASE }

  return (
    <section
      id="master-index"
      className="max-w-[1440px] mx-auto px-6 md:pl-[72px] md:pr-10 py-16 lg:py-24"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-10 border-b border-hairline">
        <div>
          <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-accent mb-2">
            05 / MASTER CASE INDEX
          </span>
          <SplitTextReveal
            as="h2"
            lines={['ARCHIVE CASE INDEX']}
            className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-primary"
          />
        </div>
        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
          INDEX 04 &ndash; 09
        </span>
      </div>

      {/* Interactive Expanding Accordion Card Stack */}
      <div className="flex flex-col gap-3">
        {INDEX_CASES.map((item) => {
          const isExpanded = activeIndex === item.index

          return (
            <div
              key={item.index}
              onMouseEnter={() => setActiveIndex(item.index)}
              onClick={() => setActiveIndex(item.index)}
              role="button"
              tabIndex={0}
              aria-expanded={isExpanded}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setActiveIndex(item.index)
                }
              }}
              className={`index-row rounded-2xl border overflow-hidden transition-colors duration-300 ${
                isExpanded
                  ? 'bg-[#0B0B0D] border-accent/45 shadow-2xl'
                  : 'bg-surface/75 border-hairline hover:border-white/20'
              }`}
            >
              {/* Compact Header Row: Title on Left, Index Number on Right */}
              <div className="px-6 sm:px-8 py-6 flex items-center justify-between gap-6">
                <h3
                  className={`font-display text-xl sm:text-2xl font-bold uppercase tracking-tight transition-colors duration-300 ${
                    isExpanded ? 'text-primary' : 'text-primary/85'
                  }`}
                >
                  {item.title}
                </h3>
                <span
                  className={`font-display text-2xl sm:text-3xl font-bold tabular-nums shrink-0 transition-colors duration-300 ${
                    isExpanded ? 'text-accent' : 'text-muted'
                  }`}
                >
                  {item.index}
                </span>
              </div>

              {/* Smoothly Expanding Drawer */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    key={`content-${item.index}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={transition}
                    className="overflow-hidden will-change-[height,opacity]"
                  >
                    <div className="px-6 sm:px-8 pb-8 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-t border-white/10">
                      {/* Left Content: Summary + Explore Button */}
                      <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.35,
                          delay: prefersReducedMotion ? 0 : 0.08,
                          ease: ACCORDION_EASE,
                        }}
                        className="lg:col-span-7 pt-4 flex flex-col items-start"
                      >
                        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent mb-3">
                          {item.category}
                        </span>
                        <p className="text-sm sm:text-base text-primary/80 leading-relaxed line-clamp-3 max-w-2xl">
                          {item.summary}
                        </p>

                        <a
                          href={`#case-${item.index}`}
                          onClick={(e) => e.stopPropagation()}
                          className="group/btn mt-6 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary hover:text-accent transition-colors"
                        >
                          <span className="w-9 h-9 rounded-full bg-accent text-canvas flex items-center justify-center transition-transform duration-300 group-hover/btn:scale-105">
                            <ArrowUpRight className="w-4 h-4 stroke-[2.25] transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          </span>
                          <span>EXPLORE</span>
                        </a>
                      </motion.div>

                      {/* Right Content: Layered Dark Atmospheric Image/Gradient Graphic */}
                      <motion.div
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, scale: 1.06 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.04 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.45,
                          ease: ACCORDION_EASE,
                        }}
                        className="lg:col-span-5 pt-2 lg:pt-4"
                      >
                        <div className="relative h-48 sm:h-56 w-full rounded-xl overflow-hidden bg-[#141417] border border-white/10">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover will-change-transform"
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D]/80 via-[#0B0B0D]/25 to-transparent pointer-events-none" />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/85 via-transparent to-transparent pointer-events-none" />
                          <span className="absolute bottom-3 left-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                            DOSSIER #{item.index} // ARCHIVED
                          </span>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
