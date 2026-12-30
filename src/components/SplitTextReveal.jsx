import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export default function SplitTextReveal({
  lines,
  as: Tag = 'h2',
  className = '',
  immediate = false,
}) {
  const containerRef = useRef(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return undefined

    const ctx = gsap.context(() => {
      const lineEls = gsap.utils.toArray('.split-line-inner')
      gsap.set(lineEls, { yPercent: 110, opacity: 0 })

      const animConfig = {
        yPercent: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power4.out',
        stagger: 0.08,
      }

      if (immediate) {
        gsap.to(lineEls, animConfig)
      } else {
        gsap.to(lineEls, {
          ...animConfig,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 88%',
            once: true,
          },
        })
      }
    }, containerRef)

    return () => ctx.revert()
  }, [prefersReducedMotion, immediate])

  return (
    <Tag ref={containerRef} className={className}>
      {lines.map((line, idx) => (
        <span key={idx} className="block overflow-hidden">
          <span
            className={`split-line-inner block will-change-transform ${
              line.className || ''
            }`}
          >
            {line.content ?? line}
          </span>
        </span>
      ))}
    </Tag>
  )
}
