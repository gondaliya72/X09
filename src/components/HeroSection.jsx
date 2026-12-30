import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

const HERO_VIDEO_URL = '/videos/video_1.mp4'
const HERO_EASE = [0.22, 1, 0.36, 1]

export default function HeroSection() {
  const bgVideoRef = useRef(null)
  const pillVideoRef = useRef(null)
  const prefersReducedMotion = usePrefersReducedMotion()
  const [reloadBarDone, setReloadBarDone] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setReloadBarDone(true), 450)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      id="top"
      className="relative w-full min-h-screen overflow-hidden flex flex-col justify-between bg-[#0A0909] select-none"
    >
      {/* 1. Full-Bleed Background Video Layer (z-0) with Smooth Reload Fade-In */}
      <motion.video
        ref={bgVideoRef}
        src={HERO_VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: HERO_EASE }}
        onPlay={() => pillVideoRef.current?.play().catch(() => { })}
        onTimeUpdate={(e) => {
          const bg = e.currentTarget
          const pill = pillVideoRef.current
          if (pill && Math.abs(pill.currentTime - bg.currentTime) > 0.15) {
            pill.currentTime = bg.currentTime
          }
        }}
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Light Gradient Overlay (z-[1]) */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#2A0606]/45 via-black/20 to-[#0A0909]/80 pointer-events-none" />

      {/* Minimal Reload Bar (Bottom-Right, #E63946 / white) */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: reloadBarDone ? 0 : 1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="absolute bottom-6 right-6 z-20 pointer-events-none w-24 h-[2px] bg-white/15 overflow-hidden"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.42, ease: HERO_EASE }}
            className="w-full h-full bg-[#E63946] origin-left"
          />
        </motion.div>
      )}

      {/* Centered Hero Content (z-10) — Giant 3-Line K72 Stacked Structure */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center w-full min-h-screen px-4 sm:px-8 pt-12 text-[#F5F2EE] drop-shadow-[0_2px_16px_rgba(0,0,0,0.65)]">
        {/* Small Top Badge Row (Masked Line-by-Line Reveal) */}
        <div className="mb-3 overflow-hidden py-1">
          <motion.div
            initial={prefersReducedMotion ? false : { y: '110%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.28, ease: HERO_EASE }}
            className="flex items-center justify-center gap-3"
          >
            <div className="inline-flex items-stretch border border-white/60 text-white text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.12em] leading-none">
              <span className="flex items-center justify-center px-2 py-1.5 border-r border-white/60">
                HOR
              </span>
              <div className="flex flex-col">
                <span className="px-2 py-0.5 border-b border-white/60 text-center">
                  CRM
                </span>
                <span className="px-2 py-0.5 text-center">SRV</span>
              </div>
            </div>
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/85 border-b border-white/70 pb-0.5">
              X09 // [FILE]
            </span>
          </motion.div>
        </div>

        {/* Giant 3-Line Stacked Uppercase Display */}
        <h1 className="w-full font-sans font-normal uppercase text-[11.5vw] sm:text-[9.5vw] lg:text-[8.6vw] leading-[0.88] tracking-[-0.02em] text-white flex flex-col items-center">
          {/* Line 1 */}
          <span className="block overflow-hidden py-1">
            <motion.span
              initial={prefersReducedMotion ? false : { y: '110%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.32, ease: HERO_EASE }}
              className="block"
            >
              REAL-LIFE
            </motion.span>
          </span>

          {/* Line 2: HORROR [PILL VIDEO] CRIME */}
          <span className="block overflow-hidden py-1">
            <motion.span
              initial={prefersReducedMotion ? false : { y: '110%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.37, ease: HERO_EASE }}
              className="flex items-center justify-center flex-wrap gap-x-2 sm:gap-x-4"
            >
              <span>HORROR</span>
              <motion.span
                initial={prefersReducedMotion ? false : { scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.4, ease: HERO_EASE }}
                className="inline-flex items-center justify-center overflow-hidden rounded-full border border-white/35 align-middle h-[0.82em] w-[2.1em] sm:w-[2.4em] shadow-xl bg-black/40 my-1"
              >
                <video
                  ref={pillVideoRef}
                  src={HERO_VIDEO_URL}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover scale-[1.15] pointer-events-none opacity-100"
                />
              </motion.span>
              <span>CRIME</span>
            </motion.span>
          </span>

          {/* Line 3: ARCHIVE with subtle oval highlight */}
          <span className="block overflow-hidden px-8 sm:px-14 py-3 mt-1">
            <motion.span
              initial={prefersReducedMotion ? false : { y: '110%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.42, ease: HERO_EASE }}
              className="relative inline-block px-8 sm:px-12 py-2"
            >
              <span>X09</span>
              <svg
                viewBox="0 0 400 120"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full text-[#E63946]/85"
              >
                <ellipse
                  cx="200"
                  cy="60"
                  rx="194"
                  ry="54"
                  stroke="currentColor"
                  strokeWidth="2.5"
                />
              </svg>
            </motion.span>
          </span>
        </h1>
      </div>
    </section>
  )
}
