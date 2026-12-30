import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

export default function MagneticButton({
  children,
  className = '',
  radius = 30,
  as = 'div',
}) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const ref = useRef(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springX = useSpring(x, { stiffness: 260, damping: 20 })
  const springY = useSpring(y, { stiffness: 260, damping: 20 })

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)

    const clampedX = Math.max(-radius, Math.min(radius, relX * 0.35))
    const clampedY = Math.max(-radius, Math.min(radius, relY * 0.35))

    x.set(clampedX)
    y.set(clampedY)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const Component = motion[as] || motion.div

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReducedMotion ? undefined : { x: springX, y: springY }}
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </Component>
  )
}
