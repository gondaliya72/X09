import { useEffect, useState } from 'react'
import { Play, Pause } from 'lucide-react'
import ScrambleLink from './ScrambleLink'
import DecryptText from './DecryptText'

const CHAPTERS = [
  { id: 'chapter-01', label: '01 / THE DEPARTURE' },
  { id: 'chapter-02', label: '02 / ADRIFT IN THE PACIFIC' },
  { id: 'chapter-03', label: '03 / 438 DAYS & LANDFALL' },
  { id: 'chapter-04', label: '04 / THE AFTERMATH & VERIFICATION' },
  { id: 'chapter-05', label: '05 / AUDIO DISPATCH', hasWave: true },
]

const NAV_ITEMS = [
  { label: 'Stories', href: '/#stories', isActive: false },
  { label: 'Cases', href: '/#cases', isActive: false },
  { label: 'Survival', href: '/#survival', isActive: true },
  { label: 'Evidence', href: '/#evidence', isActive: false },
]

const AUDIO_BARS = [35, 70, 50, 92, 60, 84, 42, 95, 68, 52, 80, 44]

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

function OceanRevealBlock({ text }) {
  const [revealed, setRevealed] = useState(false)

  return (
    <div
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
      onClick={() => setRevealed((prev) => !prev)}
      role="button"
      tabIndex={0}
      aria-label="Hover or click to reveal survival witness quote"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          setRevealed((prev) => !prev)
        }
      }}
      className="relative my-7 rounded-sm border border-[#CBD8E0] overflow-hidden cursor-pointer select-text"
    >
      {/* Revealed Sunlit Aqua Highlight Layer */}
      <div className="bg-[#DFF1F2] px-5 py-4 font-mono text-xs sm:text-[13px] leading-relaxed text-[#0F222E]">
        {text}
      </div>

      {/* Deep Ocean Slate Bar Overlay that smoothly dissolves on hover */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-[#0F222E] flex items-center justify-between px-5 transition-opacity duration-500 ease-out ${
          revealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F4F8FA]/75">
          [ MARITIME LOG EXCERPT — HOVER TO REVEAL ]
        </span>
        <span className="w-2 h-2 rounded-full bg-[#0E7C7B]" />
      </div>
    </div>
  )
}

export default function SurvivalDossierPage({ onBack, lenisRef }) {
  const [activeChapter, setActiveChapter] = useState('chapter-01')
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.id)
          }
        })
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 }
    )

    CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToChapter = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(el, { offset: -96 })
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setActiveChapter(id)
  }

  return (
    <div className="min-h-screen bg-[#F4F8FA] text-[#0F222E] font-sans">
      {/* Fixed Sea-Mist Daylight Top Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#F4F8FA]/95 backdrop-blur-md border-b border-[#CBD8E0]">
        <div className="w-full max-w-[1440px] mx-auto h-full px-6 md:px-10 flex items-center justify-between gap-4">
          {/* Left: ARCHIVE® + asterisk + [ SURVIVAL LOG ] */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 font-display text-xl font-bold uppercase tracking-[0.06em] text-[#0F222E] cursor-pointer"
            >
              <span>X09</span>
              <GeometricAsterisk className="w-3.5 h-3.5" />
            </button>
            <span className="hidden sm:inline-flex items-center border border-[#0E7C7B] text-[#0E7C7B] rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
              [ SURVIVAL LOG ]
            </span>
          </div>

          {/* Center: Stories, Cases, Survival (1px teal underline), Evidence */}
          <nav
            aria-label="Survival dossier navigation"
            className="hidden md:flex items-center text-sm font-medium text-[#0F222E]"
          >
            {NAV_ITEMS.map((item, idx) => (
              <span key={item.label} className="inline-flex items-center">
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    onBack()
                  }}
                  className={`cursor-pointer transition-colors hover:text-[#0E7C7B] ${
                    item.isActive
                      ? 'border-b border-[#0E7C7B] pb-0.5 text-[#0F222E]'
                      : 'link-underline'
                  }`}
                >
                  {item.label}
                </a>
                {idx < NAV_ITEMS.length - 1 && (
                  <span className="mr-2 select-none">,</span>
                )}
              </span>
            ))}
          </nav>

          {/* Right: + Submit Case */}
          <button
            type="button"
            onClick={onBack}
            className="border border-[#CBD8E0] hover:border-[#0E7C7B] hover:text-[#0E7C7B] px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#0F222E] transition-colors cursor-pointer"
          >
            <ScrambleLink href="#submit">+ Submit Case</ScrambleLink>
          </button>
        </div>
      </header>

      {/* Two-Column Dossier Layout */}
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-10 pt-24 pb-24 flex flex-col lg:flex-row items-start gap-10 lg:gap-14">
        {/* Left Sticky Metadata Column */}
        <aside className="w-full lg:w-72 shrink-0 lg:sticky lg:top-24 lg:border-r lg:border-[#CBD8E0] lg:pr-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#567080] hover:text-[#0E7C7B] transition-colors mb-5 cursor-pointer"
          >
            &larr; Back to X09
          </button>

          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0E7C7B] pb-3 border-b border-[#CBD8E0]">
            <DecryptText text="[ DOSSIER FILE // ARC-007 ]" />
          </div>

          {/* Metadata Rows */}
          <dl className="divide-y divide-[#CBD8E0] text-[11px]">
            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#567080]">
                YEAR
              </dt>
              <dd className="flex items-center gap-2 font-medium text-[#0F222E]">
                <span>2012&ndash;2014</span>
                <span className="font-mono text-[10px] text-[#567080]">
                  NOV &apos;12 &ndash; JAN &apos;14
                </span>
              </dd>
            </div>

            <div className="py-2.5 flex flex-col gap-1">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#567080]">
                LOCATION
              </dt>
              <dd className="font-medium text-[#0F222E]">
                COSTA AZUL, MEXICO &rarr; EBON ATOLL, MARSHALL ISLANDS
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#567080]">
                STATUS
              </dt>
              <dd className="inline-flex items-center gap-1.5 rounded-full bg-[#1E8E6E]/10 border border-[#1E8E6E]/30 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1E8E6E]">
                <span>&bull;</span>
                <span>SURVIVED</span>
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#567080]">
                DURATION
              </dt>
              <dd className="font-mono font-medium text-[#0F222E]">
                438 DAYS ADRIFT
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#567080]">
                DISTANCE
              </dt>
              <dd className="font-mono font-medium text-[#0F222E] text-right">
                ~6,700 MILES (~10,800 KM)
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#567080]">
                CATEGORY
              </dt>
              <dd className="font-mono font-medium text-[#0F222E]">
                [ SRV ]
              </dd>
            </div>

            <div className="py-2.5 flex flex-col gap-1">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#567080]">
                FILE TYPE
              </dt>
              <dd className="font-medium text-[#0F222E]">
                MARITIME SURVIVAL RECORD / WITNESS ACCOUNT
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#567080]">
                READING TIME
              </dt>
              <dd className="font-mono font-medium text-[#0F222E]">
                ~5 MIN READ
              </dd>
            </div>
          </dl>

          {/* Scroll-Linked Chapter Index */}
          <div className="mt-6 pt-5 border-t border-[#CBD8E0]">
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#567080] mb-3">
              CHAPTER INDEX
            </span>
            <ul className="flex flex-col gap-1.5">
              {CHAPTERS.map((ch) => {
                const isActive = activeChapter === ch.id
                return (
                  <li key={ch.id}>
                    <button
                      type="button"
                      onClick={() => scrollToChapter(ch.id)}
                      className={`w-full text-left pl-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] transition-all cursor-pointer flex items-center justify-between gap-2 ${
                        isActive
                          ? 'border-l-2 border-[#0E7C7B] font-bold text-[#0F222E]'
                          : 'border-l-2 border-transparent text-[#567080] hover:text-[#0F222E]'
                      }`}
                    >
                      <span>{ch.label}</span>
                      {ch.hasWave && (
                        <span className="inline-flex items-end gap-[2px] h-2.5 text-[#0E7C7B]">
                          <span className="w-[1.5px] h-1.5 bg-current" />
                          <span className="w-[1.5px] h-2.5 bg-current" />
                          <span className="w-[1.5px] h-1 bg-current" />
                        </span>
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Bottom-left bordered badge */}
          <div className="mt-8 pt-4 border-t border-[#CBD8E0]">
            <span className="inline-block border border-[#CBD8E0] bg-[#FFFFFF] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0F222E]">
              [ UNIT / X09 ]
            </span>
          </div>
        </aside>

        {/* Main Reading Column */}
        <article className="flex-1 max-w-3xl mx-auto w-full">
          {/* Micro-label */}
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#567080] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#0E7C7B]" />
            <span>CASE DOSSIER 007 // SURVIVAL RECORD</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-[#0F222E]">
            LOST AT SEA: 438 DAYS
          </h1>

          {/* Subheadline */}
          <p
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="mt-5 text-xl sm:text-2xl italic leading-snug text-[#0F222E]/85"
          >
            &ldquo;A two-day fishing trip off Mexico turned into a 6,700-mile drift across the Pacific Ocean. Only one man made it back to land.&rdquo;
          </p>

          {/* Hero Case Photo */}
          <figure className="mt-8 mb-12 bg-[#FFFFFF] p-2.5 border border-[#CBD8E0] shadow-sm">
            <img
              src="/images/alvarenga-boat.webp"
              alt="José Salvador Alvarenga aboard an open blue fiberglass fishing skiff"
              className="w-full h-auto max-h-[480px] object-cover object-top"
            />
            <figcaption className="mt-2.5 px-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#567080]">
              <span>FIG 01 // 23-FT OPEN FIBERGLASS SKIFF</span>
              <span>NORTH EQUATORIAL CURRENT</span>
            </figcaption>
          </figure>

          {/* Body Chapters */}
          <div
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="space-y-12 text-lg sm:text-[19px] leading-[1.75] text-[#0F222E]/90"
          >
            <section id="chapter-01" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0E7C7B] mb-3">
                01 / THE DEPARTURE
              </h2>
              <p>
                On November 17, 2012, 36-year-old fisherman Jos&eacute; Salvador Alvarenga left the small coastal village of Costa Azul in Chiapas, Mexico, on a routine two-day deep-sea shark-fishing trip. With him was a 22-year-old deckhand, Ezequiel C&oacute;rdoba. Their boat was a 23-foot open fiberglass skiff&mdash;no cabin, no GPS, and a single outboard motor. Hours after leaving shore, a massive five-day storm rolled in off the Pacific. The waves tore off their radio antenna, flooded the boat, and killed the engine. As winds pushed them farther west past the edge of the shipping lanes, the pair tossed most of their gear overboard to keep from capsizing. By the time the sky cleared, Mexico was gone from the horizon.
              </p>
            </section>

            <section id="chapter-02" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0E7C7B] mb-3">
                02 / ADRIFT IN THE PACIFIC
              </h2>
              <p>
                With no oars, sail, or compass, the boat was completely at the mercy of the North Equatorial Current. Alvarenga and C&oacute;rdoba survived by catching small fish with their bare hands, scooping up rainwater in an icebox lid, and drinking turtle blood when the rain stopped for weeks at a time. Seabirds occasionally landed on the stern, providing both food and scraps of feathers they tried to use for warmth. After about four months at sea, C&oacute;rdoba stopped eating and slipped into severe depression. Despite Alvarenga&rsquo;s attempts to keep him talking and hydrated, C&oacute;rdoba died in early 2013&mdash;leaving Alvarenga completely alone in the middle of the Pacific Ocean for the next ten months.
              </p>
            </section>

            <section id="chapter-03" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0E7C7B] mb-3">
                03 / 438 DAYS &amp; LANDFALL
              </h2>
              <p>
                Alvarenga kept track of time by counting the phases of the moon&mdash;more than fourteen full cycles in total. On the morning of January 30, 2014, he spotted a faint dark line on the horizon: palm trees. He had drifted all the way across the Pacific to Ebon Atoll, a remote coral ring in the Marshall Islands.
              </p>

              <OceanRevealBlock text="When I finally saw the reef breaking white in the distance, I couldn't let the boat drift past it. I climbed over the side and swam with everything I had left—dragging myself through the surf until my knees hit real sand." />

              <p>
                A local couple living on a small islet heard him shouting and pulled him ashore. He was swollen, badly sunburned, and barely able to walk&mdash;yet alive after 438 days, believed to be the longest documented solo survival drift in a small open boat.
              </p>

              <figure className="mt-8 bg-[#FFFFFF] p-2.5 border border-[#CBD8E0] shadow-sm">
                <img
                  src="/images/alvarenga-rescue.jpg"
                  alt="José Salvador Alvarenga assisted ashore in the Marshall Islands after 438 days adrift"
                  className="w-full h-auto max-h-[440px] object-cover object-top"
                />
                <figcaption className="mt-2.5 px-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#567080]">
                  <span>FIG 02 // MARSHALL ISLANDS LANDFALL</span>
                  <span>JANUARY 30, 2014</span>
                </figcaption>
              </figure>
            </section>

            <section id="chapter-04" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0E7C7B] mb-3">
                04 / THE AFTERMATH &amp; VERIFICATION
              </h2>
              <p>
                Because his story sounded nearly impossible, investigators, journalists, and maritime scientists carefully verified the details. Meteorologists confirmed the exact storm that hit Chiapas in November 2012, oceanographers modeled the Pacific drift currents matching his 6,700-mile route to Ebon Atoll, and fishermen back in Costa Azul confirmed he and C&oacute;rdoba had vanished that exact weekend.
              </p>

              <OceanRevealBlock text="After returning home to El Salvador, Alvarenga suffered severe insomnia and aquaphobia—unable to sleep near the sound of running water or even walk back onto a beach for years." />
            </section>

            {/* 05 / AUDIO DISPATCH */}
            <section
              id="chapter-05"
              className="scroll-mt-24 pt-6 border-t border-[#CBD8E0]"
            >
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0E7C7B] mb-4">
                05 / AUDIO DISPATCH
              </h2>

              <div className="border border-[#CBD8E0] bg-[#FFFFFF] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? 'Pause audio dispatch' : 'Play audio dispatch'}
                    className="w-10 h-10 rounded-full bg-[#0F222E] text-[#F4F8FA] flex items-center justify-center shrink-0 hover:bg-[#0E7C7B] transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    )}
                  </button>

                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#0F222E]">
                      05 / PACIFIC DRIFT &amp; OPEN HULL &mdash; 2013
                    </p>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#567080] mt-0.5">
                      [ TAPE #024 // NORTH EQUATORIAL CURRENT ]
                    </span>
                  </div>
                </div>

                {/* Minimalist Teal Vertical-Bar Waveform */}
                <div
                  className="flex items-end gap-1 h-7 self-end sm:self-center"
                  aria-hidden="true"
                >
                  {AUDIO_BARS.map((height, idx) => (
                    <span
                      key={idx}
                      className={`w-[2px] bg-[#0E7C7B] rounded-full ${
                        isPlaying ? 'wave-bar opacity-95' : 'opacity-45'
                      }`}
                      style={{
                        height: `${height}%`,
                        animationDelay: `${idx * 90}ms`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </section>
          </div>
        </article>
      </div>
    </div>
  )
}
