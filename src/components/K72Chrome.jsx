import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'
import X09Logo from './X09Logo'

const RETRACT_EASE = [0.76, 0, 0.24, 1]

const MOBILE_DRAWER_LINKS = [
  { label: 'ATTACKS', slug: 'operations', countKey: 'ops' },
  { label: 'COUNTRIES', slug: 'nations', countKey: 'nations' },
  { label: 'HORROR', slug: 'horror' },
  { label: 'SURVIVAL', slug: 'survival' },
  { label: 'MURDER', slug: 'murder' },
  { label: 'ACCIDENT', slug: 'accident' },
]

const FOOTER_PILLS = [
  { label: 'HOR', slug: 'horror' },
  { label: 'SRV', slug: 'survival' },
  { label: 'CRM', slug: 'murder' },
  { label: 'OPS', slug: 'operations' },
]

export function K72HeaderNav({
  operationsCount = 6,
  nationsCount = 6,
  onNavigate,
  onOpenMenu,
}) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const opsCountStr = String(operationsCount).padStart(2, '0')
  const nationsCountStr = String(nationsCount).padStart(2, '0')

  return (
    <>
      {/* Razor-Thin Right-Edge Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="fixed right-0 top-0 w-[2px] md:w-[3px] h-full z-[70] pointer-events-none bg-transparent"
      >
        <motion.div
          className="w-full h-full bg-[#D3FD50] origin-top will-change-transform"
          style={{ scaleY: prefersReducedMotion ? scrollYProgress : scaleY }}
        />
      </div>

      {/* Top-Left Crisp Black X09 Logo */}
      <header className="fixed top-4 left-4 md:top-0 md:left-0 z-50 md:h-14 md:pl-4 flex items-center">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault()
            onNavigate?.('/')
          }}
          className="inline-flex items-center text-[#000000] cursor-pointer"
        >
          <X09Logo className="h-5 md:h-9 w-auto" />
        </a>
      </header>

      {/* Mobile Touch-Friendly MENU Trigger (< 768px) */}
      <button
        type="button"
        onClick={() => setMobileMenuOpen(true)}
        aria-label="Open mobile category menu"
        className="md:hidden fixed top-3 right-3 z-[60] min-h-[44px] min-w-[44px] px-3.5 bg-black text-white flex items-center justify-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider cursor-pointer active:bg-[#D3FD50] active:text-black transition-colors"
      >
        <span>MENU</span>
        <span className="flex flex-col gap-[3.5px] items-end" aria-hidden="true">
          <span className="w-4 h-[1.5px] bg-current" />
          <span className="w-2.5 h-[1.5px] bg-current" />
        </span>
      </button>

      {/* Always-Pinned Compact 2-Line Hamburger Trigger (Desktop >= 768px) */}
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label="Open category menu"
        className="hidden md:flex fixed top-0 right-0 z-[60] w-[160px] h-[42px] bg-black px-4 items-center justify-end cursor-pointer group overflow-hidden"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#D3FD50] -translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] z-0"
        />
        <span className="relative z-10 flex flex-col gap-[4px] items-end" aria-hidden="true">
          <span className="w-8 h-[1.5px] bg-white transition-colors duration-200 group-hover:bg-black" />
          <span className="w-5 h-[1.5px] bg-white transition-colors duration-200 group-hover:bg-black" />
        </span>
      </button>

      {/* 3-Step Descending Staircase Navigation (Desktop >= 768px) */}
      <nav
        aria-label="Archive category switcher"
        className={`hidden md:flex fixed top-0 right-0 z-50 flex-col items-end ${
          isScrolled ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
      >
        {/* Step 1: Top row — widest */}
        <motion.button
          type="button"
          onClick={() => onNavigate?.('/category/operations')}
          initial={false}
          animate={
            isScrolled
              ? { scaleY: 0, opacity: 0 }
              : { scaleY: 1, opacity: 1 }
          }
          transition={{
            duration: 0.35,
            ease: RETRACT_EASE,
            delay: isScrolled ? 0 : 0.08,
          }}
          style={{ transformOrigin: 'top' }}
          className="group relative w-[86vw] md:w-[68vw] max-w-[980px] h-[38px] md:h-[42px] bg-black text-white flex items-center justify-between px-3 md:px-4 text-xs md:text-sm font-medium uppercase tracking-wide overflow-hidden cursor-pointer will-change-transform"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#E63946] -translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] z-0"
          />
          <span className="relative z-10 transition-colors duration-200 group-hover:text-white">
            ATTACKS ({opsCountStr})
          </span>
        </motion.button>

        {/* Step 2: Middle row — stepped down, medium width */}
        <motion.button
          type="button"
          onClick={() => onNavigate?.('/category/nations')}
          initial={false}
          animate={
            isScrolled
              ? { scaleY: 0, opacity: 0 }
              : { scaleY: 1, opacity: 1 }
          }
          transition={{
            duration: 0.35,
            ease: RETRACT_EASE,
            delay: 0.04,
          }}
          style={{ transformOrigin: 'top' }}
          className="group relative w-[56vw] md:w-[46vw] max-w-[660px] h-[38px] md:h-[42px] bg-black text-white flex items-center justify-between px-3 md:px-4 text-xs md:text-sm font-medium uppercase tracking-wide overflow-hidden cursor-pointer will-change-transform"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#E63946] -translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] z-0"
          />
          <span className="relative z-10 transition-colors duration-200 group-hover:text-white">
            COUNTRIES ({nationsCountStr})
          </span>
        </motion.button>

        {/* Step 3: Bottom row — stepped down, narrowest, flush right */}
        <motion.button
          type="button"
          onClick={onOpenMenu}
          aria-label="Open category menu"
          initial={false}
          animate={
            isScrolled
              ? { scaleY: 0, opacity: 0 }
              : { scaleY: 1, opacity: 1 }
          }
          transition={{
            duration: 0.35,
            ease: RETRACT_EASE,
            delay: isScrolled ? 0.08 : 0,
          }}
          style={{ transformOrigin: 'top' }}
          className="group relative w-[28vw] md:w-[16vw] max-w-[230px] h-[38px] md:h-[42px] bg-black text-white flex items-center justify-between px-3 md:px-4 text-xs md:text-sm font-medium uppercase tracking-wide overflow-hidden cursor-pointer will-change-transform"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#E63946] -translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] z-0"
          />
          <span className="relative z-10 transition-colors duration-200 group-hover:text-white">
            MENU
          </span>
        </motion.button>
      </nav>

      {/* Full-Screen Mobile Drawer (< 768px) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed inset-0 z-[120] bg-black text-white flex flex-col justify-between p-5 overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false)
                  onNavigate?.('/')
                }}
                className="text-white cursor-pointer"
              >
                <X09Logo className="h-6 w-auto" />
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] px-4 border border-white/25 text-white font-mono text-xs font-semibold uppercase tracking-wider active:bg-[#D3FD50] active:text-black transition-colors cursor-pointer"
              >
                CLOSE
              </button>
            </div>

            <div className="my-auto py-8 flex flex-col divide-y divide-white/15 border-t border-b border-white/15">
              {MOBILE_DRAWER_LINKS.map((item) => {
                const count =
                  item.countKey === 'ops'
                    ? opsCountStr
                    : item.countKey === 'nations'
                    ? nationsCountStr
                    : null
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false)
                      onNavigate?.(`/category/${item.slug}`)
                    }}
                    className="w-full py-4 flex items-baseline justify-between text-left text-white active:text-[#D3FD50] transition-colors cursor-pointer"
                  >
                    <span className="text-3xl font-normal uppercase tracking-tight">
                      {item.label}
                    </span>
                    {count && (
                      <span className="font-mono text-xs text-white/60">
                        ({count})
                      </span>
                    )}
                  </button>
                )
              })}
            </div>

            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">
              <span>X09 // ARCHIVE</span>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false)
                  onNavigate?.('/')
                }}
                className="text-white active:text-[#D3FD50] cursor-pointer"
              >
                HOME ↗
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export function K72Footer({ onNavigate }) {
  return (
    <footer className="bg-black text-white w-full px-4 py-8 mt-16">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="flex flex-wrap items-center gap-2">
          {FOOTER_PILLS.map((pill) => (
            <button
              key={pill.slug}
              type="button"
              onClick={() => onNavigate?.(`/category/${pill.slug}`)}
              className="rounded-full border border-white/80 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white hover:border-[#D3FD50] hover:text-[#D3FD50] transition-colors cursor-pointer"
            >
              {pill.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onNavigate?.('/')}
          className="w-full md:w-auto text-center inline-flex items-center justify-center rounded-full border-[2px] border-white bg-transparent text-white px-7 py-2.5 font-sans font-medium uppercase tracking-tight leading-none text-2xl sm:text-3xl cursor-pointer transition-colors duration-200 ease-out hover:border-[#D3FD50] hover:text-[#D3FD50]"
        >
          X09
        </button>
      </div>

      <div className="mt-8 pt-4 border-t border-white/15 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-white/75">
        <span>X09 // 2026</span>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="hover:text-[#E63946] transition-colors cursor-pointer"
        >
          BACK TO TOP
        </button>
      </div>
    </footer>
  )
}
