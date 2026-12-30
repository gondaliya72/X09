import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'
import SplitTextReveal from './SplitTextReveal'
import MagneticButton from './MagneticButton'

gsap.registerPlugin(ScrollTrigger)

export default function DyatlovSpotlight() {
  const sectionRef = useRef(null)
  const curtainRef = useRef(null)
  const imageRef = useRef(null)
  const parallaxWrapRef = useRef(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (
      prefersReducedMotion ||
      !sectionRef.current ||
      !curtainRef.current ||
      !imageRef.current
    ) {
      return undefined
    }

    const ctx = gsap.context(() => {
      gsap.set(curtainRef.current, { clipPath: 'inset(100% 0% 0% 0%)' })
      gsap.set(imageRef.current, { scale: 1.15 })

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 82%',
        once: true,
        onEnter: () => {
          gsap.to(curtainRef.current, {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.15,
            ease: 'power3.out',
          })
          gsap.to(imageRef.current, {
            scale: 1.0,
            duration: 1.35,
            ease: 'power3.out',
          })
        },
      })

      if (parallaxWrapRef.current) {
        gsap.fromTo(
          parallaxWrapRef.current,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section
      ref={sectionRef}
      id="spotlight"
      className="max-w-[1440px] mx-auto px-6 md:pl-[72px] md:pr-10 py-16 lg:py-24"
    >
      {/* Hidden SVG clip-path for vertical wavy right border */}
      <svg
        width="0"
        height="0"
        className="absolute pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <clipPath id="dyatlov-wavy-right" clipPathUnits="objectBoundingBox">
            <path d="M 0,0 L 0.95,0 C 1.00,0.18 0.91,0.34 0.96,0.50 C 1.00,0.68 0.92,0.84 0.96,1 L 0,1 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Section Label */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-10 border-b border-hairline">
        <div>
          <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-accent mb-2">
            02 / FEATURED SPOTLIGHT
          </span>
          <SplitTextReveal
            as="h2"
            lines={['FLUID SCROLLTRIGGER']}
            className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-primary"
          />
        </div>
        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
          NORTHERN URALS &bull; 1959
        </span>
      </div>

      {/* Wide 2-Column Split: 52% Left / 48% Right */}
      <div className="flex flex-col lg:flex-row items-stretch gap-6 lg:gap-8">
        {/* Left (52%): Snowy Ural Mountains expedition photo with wavy right edge + cold duotone */}
        <div className="w-full lg:w-[52%] relative min-h-[380px] sm:min-h-[460px] lg:min-h-[520px]">
          <div
            className="w-full h-full rounded-l-2xl overflow-hidden bg-surface relative"
            style={{ clipPath: 'url(#dyatlov-wavy-right)' }}
          >
            <div
              ref={curtainRef}
              className="w-full h-full will-change-[clip-path]"
            >
              <div
                ref={parallaxWrapRef}
                className="w-full h-full scale-110 will-change-transform"
              >
                <img
                  ref={imageRef}
                  src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=80"
                  alt="Snowy Ural Mountains night expedition ridge"
                  className="w-full h-full object-cover will-change-transform"
                />
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#0C1118]/45 via-transparent to-[#0C1118]/65 pointer-events-none" />
            <div className="absolute bottom-6 left-6 bg-[#0C1118]/80 backdrop-blur-md border border-hairline rounded-full px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-primary">
              61.7547&deg; N, 59.4628&deg; E &bull; KHOLAT SYAKHL
            </div>
          </div>
        </div>

        {/* Right (48%): Elevated steel card */}
        <div className="w-full lg:w-[48%] bg-surface border border-hairline rounded-2xl p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
          <div>
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-accent mb-5">
              CASE FILE ARC-014 &bull; UNSOLVED
            </span>
            <SplitTextReveal
              as="h3"
              lines={['THE DYATLOV', 'PASS INCIDENT']}
              className="font-display text-[44px] sm:text-[54px] xl:text-[64px] font-bold uppercase leading-[0.95] tracking-tight text-primary"
            />
            <p className="mt-6 text-sm sm:text-base text-muted leading-relaxed line-clamp-2 max-w-lg">
              Nine experienced ski mountaineers cut their way out of their canvas tent in sub-zero darkness, leaving behind boots, coats, and unanswered forensic anomalies.
            </p>
          </div>

          <div className="mt-10 pt-8 border-t border-hairline flex items-center gap-4">
            <MagneticButton radius={30}>
              <button
                type="button"
                aria-label="Read Chapter 1"
                className="group inline-flex items-center gap-4 text-left"
              >
                <span className="w-12 h-12 rounded-full bg-accent text-canvas flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                  <ArrowUpRight className="w-5 h-5 stroke-[2.25] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span className="font-display text-lg font-bold uppercase tracking-[0.12em] text-primary group-hover:text-accent transition-colors">
                  READ CHAPTER 1
                </span>
              </button>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  )
}
