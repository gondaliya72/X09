import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Globe } from 'lucide-react'
import X09Logo from './X09Logo'

const SHUTTER_COLUMNS = [0, 1, 2, 3, 4]
const CURTAIN_EASE = [0.76, 0, 0.24, 1]
const ROW_EASE = [0.22, 1, 0.36, 1]

const MENU_ROWS = [
  {
    slug: 'horror',
    title: 'HORROR CASE',
    marquee: 'BHANGARH FORT · BURARI · DYATLOV',
    thumb1: '/images/bhangarh-hero.jpg',
    thumb2: '/images/hinterkaifeck-farm.jpg',
  },
  {
    slug: 'survival',
    title: 'SURVIVAL CASE',
    marquee: '438 DAYS LOST · PANDEMIC',
    thumb1: '/images/alvarenga-boat.webp',
    thumb2: '/images/covid-headlines.jpg',
  },
  {
    slug: 'murder',
    title: 'MURDER CASE',
    marquee: 'HINTERKAIFECK · STONEMAN',
    thumb1: '/images/hinterkaifeck-card.jpg',
    thumb2:
      'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=400&q=80',
  },
  {
    slug: 'accident',
    title: 'ACCIDENT CASE',
    marquee: 'CHERNOBYL · RMS TITANIC',
    thumb1:
      'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=400&q=80',
    thumb2: '/images/titanic-ocean.jpg',
  },
]

const PILL_LINKS = [
  { label: 'HOR', slug: 'horror' },
  { label: 'SRV', slug: 'survival' },
  { label: 'CRM', slug: 'murder' },
  { label: 'ACC', slug: 'accident' },
]

function formatTime() {
  const now = new Date()
  return now.toLocaleTimeString('en-GB', { hour12: false })
}

export default function MenuOverlay({ isOpen, onClose, onSelectCategory }) {
  const [timeStr, setTimeStr] = useState(formatTime)

  useEffect(() => {
    if (!isOpen) return undefined
    setTimeStr(formatTime())
    const timer = setInterval(() => setTimeStr(formatTime()), 1000)
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      clearInterval(timer)
      window.removeEventListener('keydown', handleKey)
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Category navigation menu"
          className="fixed inset-0 z-[99]"
        >
          {/* 1. 5-Column Vertical Black Shutter Curtain (z-[99]) */}
          <div
            aria-hidden="true"
            className="fixed inset-0 z-[99] grid grid-cols-5 gap-0 overflow-hidden pointer-events-none"
          >
            {SHUTTER_COLUMNS.map((index) => (
              <motion.div
                key={index}
                initial={{ scaleY: 0 }}
                animate={{
                  scaleY: 1,
                  transition: {
                    duration: 0.42,
                    ease: CURTAIN_EASE,
                    delay: index * 0.04,
                  },
                }}
                exit={{
                  scaleY: 0,
                  transition: {
                    duration: 0.36,
                    ease: CURTAIN_EASE,
                    delay: (4 - index) * 0.04,
                  },
                }}
                style={{ transformOrigin: 'top' }}
                className="relative h-full w-[calc(100%+2px)] -ml-[1px] bg-black border-0 outline-none will-change-transform"
              />
            ))}
          </div>

          {/* 2. Foreground Content Layer (z-[100]) */}
          <div className="fixed inset-0 z-[100] text-white flex flex-col justify-between">
            {/* Top Bar: Brand + Oversized Thin X Close Button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                transition: { duration: 0.3, delay: 0.28 },
              }}
              exit={{
                opacity: 0,
                transition: { duration: 0.15 },
              }}
              className="px-6 md:px-10 pt-4 pb-6 flex items-start justify-between"
            >
              <div className="flex items-start gap-6">
                <X09Logo className="h-9 sm:h-11 w-auto text-white" />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/90 mt-1">
                  EN <span className="text-white/40">/ X09</span>
                </span>
              </div>

              {/* Oversized Thin X Close Button */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="w-16 h-16 sm:w-20 sm:h-20 -mt-2 -mr-2 flex items-center justify-center text-[#FFFFFF] hover:text-[#D3FD50] transition-colors cursor-pointer"
              >
                <svg
                  viewBox="0 0 64 64"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="w-full h-full"
                  aria-hidden="true"
                >
                  <line x1="6" y1="6" x2="58" y2="58" />
                  <line x1="58" y1="6" x2="6" y2="58" />
                </svg>
              </button>
            </motion.div>

            {/* 4 Full-Width Category Rows with 3D Unfold + #D3FD50 Lime-Green Marquee */}
            <nav
              style={{ perspective: '800px' }}
              className="flex-1 flex flex-col justify-center"
            >
              {MENU_ROWS.map((row, rowIndex) => (
                <motion.button
                  key={row.slug}
                  type="button"
                  onClick={() => onSelectCategory(`/category/${row.slug}`)}
                  initial={{ opacity: 0, rotateX: -65, y: 24 }}
                  animate={{
                    opacity: 1,
                    rotateX: 0,
                    y: 0,
                    transition: {
                      duration: 0.45,
                      ease: ROW_EASE,
                      delay: 0.22 + rowIndex * 0.055,
                    },
                  }}
                  exit={{
                    opacity: 0,
                    y: -12,
                    transition: {
                      duration: 0.18,
                      ease: 'easeOut',
                    },
                  }}
                  style={{ transformOrigin: 'top' }}
                  className="group relative w-full border-b border-white/25 first:border-t py-1 sm:py-1.5 overflow-hidden text-center cursor-pointer flex items-center justify-center will-change-transform"
                >
                  {/* Default Clean Sans Title */}
                  <span className="relative z-10 block font-sans font-normal text-5xl sm:text-7xl md:text-[92px] lg:text-[108px] uppercase tracking-[-0.025em] leading-[0.86] text-white transition-opacity duration-200 group-hover:opacity-0">
                    {row.title}
                  </span>

                  {/* #D3FD50 Lime-Green Hover Marquee Band (Top-to-Bottom Slide) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#D3FD50] text-[#000000] flex items-center -translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"
                  >
                    <div className="animate-marquee flex items-center">
                      {[0, 1].map((dup) => (
                        <div key={dup} className="flex items-center shrink-0">
                          {[0, 1, 2].map((item) => (
                            <div
                              key={item}
                              className="flex items-center gap-6 px-6 shrink-0"
                            >
                              <span className="font-sans font-medium text-4xl sm:text-6xl uppercase tracking-[-0.02em] whitespace-nowrap">
                                {row.marquee}
                              </span>
                              <span className="inline-block w-24 h-12 sm:w-32 sm:h-14 rounded-full overflow-hidden bg-black/15 shrink-0">
                                <img
                                  src={item % 2 === 0 ? row.thumb1 : row.thumb2}
                                  alt=""
                                  className="w-full h-full object-cover"
                                />
                              </span>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.button>
              ))}
            </nav>

            {/* Bottom Bar: Live Clock | Legal Micro-Links | Outlined Pill Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                transition: { duration: 0.3, delay: 0.28 },
              }}
              exit={{
                opacity: 0,
                transition: { duration: 0.15 },
              }}
              className="px-6 md:px-10 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              <div className="inline-flex items-center gap-2.5 font-sans text-sm font-semibold uppercase tracking-[0.03em] text-white">
                <Globe className="w-5 h-5 stroke-[1.5] text-white" />
                <span className="tabular-nums">X09_{timeStr}</span>
              </div>

              <div className="hidden md:flex items-center gap-5 font-sans text-[10px] font-semibold uppercase tracking-[0.04em] text-white">
                <span>PRIVACY POLICY</span>
                <span>PRIVACY NOTICE</span>
                <span>ETHICS REPORT</span>
                <span>CONSENT CHOICES</span>
              </div>

              <div className="flex items-center gap-1.5">
                {PILL_LINKS.map((pill) => (
                  <button
                    key={pill.label}
                    type="button"
                    onClick={() => onSelectCategory(`/category/${pill.slug}`)}
                    className="rounded-full border-[1.5px] border-white hover:border-[#D3FD50] hover:text-[#D3FD50] px-3.5 py-0.5 font-sans text-base sm:text-lg font-semibold uppercase tracking-[0.02em] leading-none text-white transition-colors cursor-pointer"
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  )
}
