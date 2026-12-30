import { useEffect, useState } from 'react'
import ScrambleLink from './ScrambleLink'
import X09Logo from './X09Logo'

const NAV_LINKS = [
  { label: 'Stories', href: '#stories' },
  { label: 'Cases', href: '#cases' },
  { label: 'Survival', href: '#master-index' },
  { label: 'Evidence', href: '#evidence-tapes' },
]

function GeometricAsterisk({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className={className}
      aria-hidden="true"
    >
      <line x1="12" y1="2" x2="12" y2="22" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
      <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
    </svg>
  )
}

export default function Navbar({ onOpenMenu }) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Left Brand & Center Links */}
      <header
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        className={`fixed top-0 left-0 right-0 z-50 h-14 text-[#F5F2EE] transition-colors duration-300 ${isScrolled
          ? 'bg-[#0A0909]/80 backdrop-blur-md border-b border-[#2A2020]'
          : 'bg-transparent'
          }`}
      >
        <div className="relative w-full h-full pl-6 md:pl-10 pr-40 sm:pr-56 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="inline-flex items-center gap-3 text-[#F5F2EE] cursor-pointer shrink-0"
          >
            <X09Logo className="h-7 md:h-9 w-auto" />
            <GeometricAsterisk className="w-4 h-4" />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex md:absolute md:left-1/2 md:-translate-x-1/2 items-center text-sm sm:text-lg lg:text-xl font-normal tracking-[-0.01em] whitespace-nowrap text-[#F5F2EE]"
          >
            {NAV_LINKS.map((item, idx) => (
              <span key={item.label} className="inline-flex items-center">
                <ScrambleLink
                  href={item.href}
                  className="hover:text-[#E63946] transition-colors"
                >
                  {item.label}
                </ScrambleLink>
                {idx < NAV_LINKS.length - 1 && (
                  <span className="mr-1.5 sm:mr-2 select-none text-[#9A8F8F]">
                    ,
                  </span>
                )}
              </span>
            ))}
          </nav>
        </div>
      </header>

      {/* Solid Black Rectangular Menu Trigger Box (Flush Top-Right, #E63946 Top-to-Bottom Hover) */}
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label="Open category menu"
        className="group fixed top-0 right-0 z-[55] bg-[#000000] w-[210px] h-[44px] px-5 flex items-center justify-end overflow-hidden cursor-pointer"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[#E63946] -translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"
        />
        <span className="relative z-10 flex flex-col gap-[5px] w-7" aria-hidden="true">
          <span className="block h-[1.5px] w-full bg-[#FFFFFF] transition-colors duration-300" />
          <span className="block h-[1.5px] w-4 ml-auto bg-[#FFFFFF] transition-colors duration-300" />
        </span>
      </button>
    </>
  )
}
