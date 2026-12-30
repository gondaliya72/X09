import { useState } from 'react'
import { motion } from 'framer-motion'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

const COLUMNS = [0, 1, 2, 3, 4]
const SHUTTER_EASE = [0.76, 0, 0.24, 1]

export default function InitialShutterReveal() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [isVisible, setIsVisible] = useState(!prefersReducedMotion)

  if (!isVisible || prefersReducedMotion) return null

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[200] grid grid-cols-5 gap-0 overflow-hidden pointer-events-none"
    >
      {COLUMNS.map((index) => (
        <motion.div
          key={index}
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{
            duration: 0.42,
            ease: SHUTTER_EASE,
            delay: 0.15 + (4 - index) * 0.04,
          }}
          onAnimationComplete={() => {
            if (index === 0) setIsVisible(false)
          }}
          style={{ transformOrigin: 'top' }}
          className="relative h-full w-[calc(100%+2px)] -ml-[1px] bg-black border-0 outline-none will-change-transform"
        />
      ))}
    </div>
  )
}
