import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

export default function ScrollProgressBar({ showReadout = false }) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })
  const [percent, setPercent] = useState(0)

  useEffect(() => {
    if (!showReadout) return undefined
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      setPercent(Math.min(100, Math.max(0, Math.round(latest * 100))))
    })
    return () => unsubscribe()
  }, [scrollYProgress, showReadout])

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[90] pointer-events-none bg-transparent"
      >
        <motion.div
          className="w-full h-full bg-[#D3FD50] origin-left will-change-transform"
          style={{
            scaleX: prefersReducedMotion ? scrollYProgress : scaleX,
          }}
        />
      </div>

      {showReadout && (
        <div
          aria-hidden="true"
          className="fixed bottom-4 right-4 z-[90] pointer-events-none bg-[#0A0A0A]/80 backdrop-blur-sm border border-[#262626] px-2.5 py-1 text-[11px] font-mono text-[#D3FD50] tabular-nums"
        >
          READING // {percent}%
        </div>
      )}
    </>
  )
}
