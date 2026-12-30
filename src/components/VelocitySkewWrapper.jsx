import { useEffect, useRef } from 'react'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

export default function VelocitySkewWrapper({ children, className = '' }) {
  const ref = useRef(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion || !ref.current) return undefined

    let resetTimer = null
    const el = ref.current

    const handleVelocity = (e) => {
      const velocity = e.detail?.velocity || 0
      const clamped = Math.max(-2, Math.min(2, velocity * 0.06))
      el.style.transform = `skewY(${clamped.toFixed(3)}deg)`

      if (resetTimer) clearTimeout(resetTimer)
      resetTimer = setTimeout(() => {
        if (el) el.style.transform = 'skewY(0deg)'
      }, 90)
    }

    window.addEventListener('archive:lenis-velocity', handleVelocity)
    return () => {
      window.removeEventListener('archive:lenis-velocity', handleVelocity)
      if (resetTimer) clearTimeout(resetTimer)
      if (el) el.style.transform = 'skewY(0deg)'
    }
  }, [prefersReducedMotion])

  return (
    <div
      ref={ref}
      className={`transition-transform duration-150 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  )
}
