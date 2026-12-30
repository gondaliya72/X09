import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

export default function CustomCursor() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [isFinePointer, setIsFinePointer] = useState(false)
  const [cursorLabel, setCursorLabel] = useState('')
  const [isHovered, setIsHovered] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const mq = window.matchMedia('(pointer: fine)')
    setIsFinePointer(mq.matches)
    const onChange = (e) => setIsFinePointer(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion || !isFinePointer) return undefined
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return undefined

    const xDot = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' })
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' })
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3.out' })
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3.out' })

    const handleMouseMove = (e) => {
      if (!isVisible) setIsVisible(true)
      xDot(e.clientX)
      yDot(e.clientY)
      xRing(e.clientX)
      yRing(e.clientY)

      const target = e.target
      if (!(target instanceof Element)) return

      const interactive = target.closest('.story-card, .index-row, button, a')
      if (interactive) {
        setIsHovered(true)
        if (interactive.closest('#evidence-tapes')) {
          setCursorLabel('PLAY')
        } else if (interactive.classList.contains('story-card') || interactive.classList.contains('index-row')) {
          setCursorLabel('VIEW')
        } else if (interactive.tagName === 'BUTTON') {
          const text = interactive.textContent?.toUpperCase() || ''
          setCursorLabel(text.includes('PLAY') || text.includes('TAPE') ? 'PLAY' : 'VIEW')
        } else {
          setCursorLabel('VIEW')
        }
      } else {
        setIsHovered(false)
        setCursorLabel('')
      }
    }

    const handleMouseLeave = () => setIsVisible(false)

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [prefersReducedMotion, isFinePointer, isVisible])

  if (prefersReducedMotion || !isFinePointer) return null

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 pointer-events-none z-[100] transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Small forensic cyan dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent will-change-transform"
      />

      {/* Larger translucent ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border backdrop-blur-[2px] flex items-center justify-center transition-[width,height,background-color,border-color] duration-200 will-change-transform ${
          isHovered
            ? 'w-16 h-16 bg-accent/20 border-accent'
            : 'w-9 h-9 bg-transparent border-accent/45'
        }`}
      >
        {isHovered && cursorLabel && (
          <span className="font-display text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
            {cursorLabel}
          </span>
        )}
      </div>
    </div>
  )
}
