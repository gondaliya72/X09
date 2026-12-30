import { useEffect, useRef, useState } from 'react'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

const LOWER_CHARS = 'abcdefghijklmnopqrstuvwxyz'
const UPPER_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

export default function ScrambleLink({
  href,
  children,
  className = '',
  duration = 750,
  stepInterval = 55,
}) {
  const originalText = typeof children === 'string' ? children : ''
  const [displayText, setDisplayText] = useState(originalText)
  const rafRef = useRef(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    setDisplayText(originalText)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [originalText])

  const handleMouseEnter = () => {
    if (prefersReducedMotion || !originalText) return
    if (rafRef.current) cancelAnimationFrame(rafRef.current)

    const startTime = performance.now()
    let lastTick = 0
    const length = originalText.length

    const step = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)

      if (now - lastTick >= stepInterval || progress >= 1) {
        lastTick = now
        const settledCount = Math.floor(progress * length)

        let next = ''
        for (let i = 0; i < length; i++) {
          const ch = originalText[i]
          if (ch === ' ') {
            next += ' '
          } else if (i < settledCount) {
            next += ch
          } else {
            const pool =
              ch >= 'A' && ch <= 'Z' ? UPPER_CHARS : LOWER_CHARS
            next += pool[Math.floor(Math.random() * pool.length)]
          }
        }

        setDisplayText(next)
      }

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step)
      } else {
        setDisplayText(originalText)
      }
    }

    rafRef.current = requestAnimationFrame(step)
  }

  return (
    <a
      href={href}
      onMouseEnter={handleMouseEnter}
      className={`link-underline cursor-pointer ${className}`}
    >
      {displayText}
    </a>
  )
}
