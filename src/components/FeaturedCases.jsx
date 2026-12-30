import { motion } from 'framer-motion'
import FeaturedCaseRow from './FeaturedCaseRow'
import DecryptText from './DecryptText'
import VelocitySkewWrapper from './VelocitySkewWrapper'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

const FEATURED_ROWS = [
  {
    id: 'bhangarh',
    leftText: 'Bhangarh',
    rightText: 'Fort',
    href: '/case/bhangarh-fort',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'burari',
    leftText: 'Burari',
    rightText: 'Deaths',
    href: '#stories',
    image:
      'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'dyatlov',
    leftText: 'Dyatlov',
    rightText: 'Pass',
    href: '#spotlight',
    image:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'stoneman',
    leftText: 'Stoneman',
    rightText: '',
    href: '#master-index',
    image:
      'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'hinterkaifeck',
    leftText: 'Hinterkaifeck',
    rightText: '',
    href: '#master-index',
    image:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'all-cases',
    leftText: 'All',
    rightText: 'Cases',
    href: '#cases',
    isAction: true,
  },
]

export default function FeaturedCases({ onNavigate }) {
  const prefersReducedMotion = usePrefersReducedMotion()

  return (
    <section
      aria-label="Featured cases"
      className="w-full bg-[#0A0909] text-[#F5F2EE] px-6 md:px-10 pt-10 sm:pt-12 pb-24 sm:pb-32"
    >
      <div className="w-full max-w-[1440px] mx-auto">
        {/* Top Header Row: Featured cases (left) + ATTACKS & COUNTRIES (center) + Explore The Archive (right) */}
        <div className="pb-6 border-b border-[#2A2020] flex flex-wrap items-center justify-between gap-4">
          <span className="font-sans text-[12px] font-medium tracking-[0.02em] text-[#9A8F8F] shrink-0">
            <DecryptText text="Featured cases" />
          </span>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center justify-center gap-3 md:gap-5"
          >
            <button
              type="button"
              onClick={() => onNavigate?.('/category/operations')}
              className="inline-flex items-center justify-center min-w-[200px] md:min-w-[280px] rounded-full border-[2px] md:border-[2.5px] border-white/90 bg-transparent text-white px-8 md:px-10 py-3 md:py-4 font-sans font-medium uppercase tracking-tight leading-none text-[clamp(1.6rem,3.6vw,3.1rem)] cursor-pointer transition-colors duration-200 ease-out hover:bg-transparent hover:border-[#E63946] hover:text-[#E63946]"
            >
              ATTACKS
            </button>

            <button
              type="button"
              onClick={() => onNavigate?.('/category/nations')}
              className="inline-flex items-center justify-center min-w-[200px] md:min-w-[280px] rounded-full border-[2px] md:border-[2.5px] border-white/90 bg-transparent text-white px-8 md:px-10 py-3 md:py-4 font-sans font-medium uppercase tracking-tight leading-none text-[clamp(1.6rem,3.6vw,3.1rem)] cursor-pointer transition-colors duration-200 ease-out hover:bg-transparent hover:border-[#E63946] hover:text-[#E63946]"
            >
              COUNTRIES
            </button>
          </motion.div>

          <a
            href="/category/horror"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault()
                onNavigate('/category/horror')
              }
            }}
            className="link-underline text-xs sm:text-sm font-medium tracking-[0.02em] text-[#9A8F8F] hover:text-[#E63946] transition-colors cursor-pointer shrink-0"
          >
            Explore X09 &rarr;
          </a>
        </div>

        {/* 6 Full-Width Horizontal Rows with Lenis Velocity Skew */}
        <VelocitySkewWrapper>
          {FEATURED_ROWS.map((row) => (
            <FeaturedCaseRow
              key={row.id}
              leftText={row.leftText}
              rightText={row.rightText}
              image={row.image}
              href={row.href}
              isAction={row.isAction}
              onNavigate={onNavigate}
            />
          ))}
        </VelocitySkewWrapper>

        {/* Editorial Statement Below All Cases */}
        <div className="mt-16 sm:mt-24 max-w-4xl flex flex-col items-start gap-6">
          <span className="inline-block border border-[#262626] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8A8A8E]">
            <DecryptText text="[X09]" />
          </span>
          <p
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="text-2xl sm:text-4xl md:text-[42px] font-normal leading-[1.18] tracking-[-0.015em] text-[#F4F4F0]"
          >
            Documenting the unexplained, the unsolved, and the extraordinary. Every dossier is archived from real events.
          </p>
        </div>
      </div>
    </section>
  )
}
