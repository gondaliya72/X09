import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const TICKER_TEXT =
  'TRUE STORIES • REAL LIFE HORROR • TRUE CRIME INVESTIGATIONS • EXTRAORDINARY SURVIVAL • ARCHIVED 2018–2026'

export default function MarqueeTicker() {
  const trackRef = useRef(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion || !trackRef.current) return undefined

    const ctx = gsap.context(() => {
      const marqueeTween = gsap.to(trackRef.current, {
        xPercent: -50,
        repeat: -1,
        duration: 28,
        ease: 'none',
      })

      let resetTween
      ScrollTrigger.create({
        onUpdate: (self) => {
          const velocity = self.getVelocity()
          const absVelocity = Math.abs(velocity)
          const boost = 1 + Math.min(absVelocity / 800, 2.5)
          const skewAngle = gsap.utils.clamp(-6, 6, velocity / 280)

          marqueeTween.timeScale(boost)
          gsap.to(trackRef.current, {
            skewX: skewAngle,
            duration: 0.25,
            ease: 'power2.out',
            overwrite: 'auto',
          })

          if (resetTween) resetTween.kill()
          resetTween = gsap.to(
            {},
            {
              duration: 0.45,
              onComplete: () => {
                gsap.to(marqueeTween, {
                  timeScale: 1,
                  duration: 0.5,
                  ease: 'power2.out',
                })
                gsap.to(trackRef.current, {
                  skewX: 0,
                  duration: 0.5,
                  ease: 'power2.out',
                })
              },
            }
          )
        },
      })
    }, trackRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section
      aria-label="Archive highlights ticker"
      className="w-full border-y border-hairline bg-[#0C1118]/90 overflow-hidden py-3.5 md:pl-12"
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {[0, 1, 2].map((item) => (
              <span
                key={item}
                className="font-display text-sm sm:text-base font-bold uppercase tracking-[0.16em] text-primary/90 whitespace-nowrap px-6"
              >
                {TICKER_TEXT}
                <span className="ml-6 text-accent">&bull;</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
