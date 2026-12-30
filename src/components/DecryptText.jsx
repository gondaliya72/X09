import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

const CIPHER_CHARS = 'X09#_/*'

export default function DecryptText({
  text = '',
  className = '',
  duration = 420,
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.4 })
  const prefersReducedMotion = usePrefersReducedMotion()
  const [displayText, setDisplayText] = useState(text)

  useEffect(() => {
    setDisplayText(text)
  }, [text])

  useEffect(() => {
    if (!isInView || prefersReducedMotion || !text) {
      setDisplayText(text)
      return undefined
    }

    let rafId
    const startTime = performance.now()
    const length = text.length

    const step = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const lockedCount = Math.floor(progress * length)

      let next = ''
      for (let i = 0; i < length; i++) {
        const ch = text[i]
        if (ch === ' ' || ch === '\n') {
          next += ch
        } else if (i < lockedCount) {
          next += ch
        } else {
          next += CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)]
        }
      }

      setDisplayText(next)

      if (progress < 1) {
        rafId = requestAnimationFrame(step)
      } else {
        setDisplayText(text)
      }
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [isInView, text, duration, prefersReducedMotion])

  return (
    <span ref={ref} className={className}>
      {displayText}
    </span>
  )
}
