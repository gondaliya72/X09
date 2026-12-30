import { useEffect, useState } from 'react'
import { Play, Pause } from 'lucide-react'
import ScrambleLink from './ScrambleLink'
import DecryptText from './DecryptText'

const CHAPTERS = [
  { id: 'chapter-01', label: '01 / THE WARNING SIGNS' },
  { id: 'chapter-02', label: '02 / THE NIGHT OF MARCH 31' },
  { id: 'chapter-03', label: '03 / THE AFTERMATH' },
  { id: 'chapter-04', label: '04 / THEORIES & UNRESOLVED FILE' },
  { id: 'chapter-05', label: '05 / AUDIO DISPATCH', hasWave: true },
]

const NAV_ITEMS = [
  { label: 'Stories', href: '/#stories', isCases: false },
  { label: 'Cases', href: '/#cases', isCases: true },
  { label: 'Survival', href: '/#survival', isCases: false },
  { label: 'Evidence', href: '/#evidence', isCases: false },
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

function RedactedBlock({ text }) {
  const [revealed, setRevealed] = useState(false)

  return (
    <div
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
      onClick={() => setRevealed((prev) => !prev)}
      role="button"
      tabIndex={0}
      aria-label="Hover or click to reveal redacted inquest text"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          setRevealed((prev) => !prev)
        }
      }}
      className="relative my-7 rounded-sm border border-[#D8D0C0] overflow-hidden cursor-pointer select-text"
    >
      {/* Revealed Warm Parchment Highlight Layer */}
      <div className="bg-[#EFE3C8] px-5 py-4 font-mono text-xs sm:text-[13px] leading-relaxed text-[#111111]">
        {text}
      </div>

      {/* Solid #111111 Redaction Bar Overlay that smoothly dissolves on hover */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-[#111111] flex items-center justify-between px-5 transition-opacity duration-500 ease-out ${
          revealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F0E6]/65">
          [ REDACTED INQUEST RECORD — HOVER TO DECLASSIFY ]
        </span>
        <span className="w-2 h-2 rounded-full bg-[#9B2C2C]" />
      </div>
    </div>
  )
}

export default function CaseDossierPage({ onBack, lenisRef }) {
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
    <div className="min-h-screen bg-[#F5F0E6] text-[#111111] font-sans">
      {/* Fixed Warm Parchment Top Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#F5F0E6]/95 backdrop-blur-md border-b border-[#D8D0C0]">
        <div className="w-full max-w-[1440px] mx-auto h-full px-6 md:px-10 flex items-center justify-between gap-4">
          {/* Left: ARCHIVE® + asterisk + [ CLASSIFIED ] */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 font-display text-xl font-bold uppercase tracking-[0.06em] text-[#111111] cursor-pointer"
            >
              <span>X09</span>
              <GeometricAsterisk className="w-3.5 h-3.5" />
            </button>
            <span className="hidden sm:inline-flex items-center border border-[#9B2C2C] text-[#9B2C2C] rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
              [ CLASSIFIED ]
            </span>
          </div>

          {/* Center: Stories, Cases (1px red underline), Survival, Evidence */}
          <nav
            aria-label="Dossier navigation"
            className="hidden md:flex items-center text-sm font-medium text-[#111111]"
          >
            {NAV_ITEMS.map((item, idx) => (
              <span key={item.label} className="inline-flex items-center">
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    onBack()
                  }}
                  className={`cursor-pointer transition-colors hover:text-[#9B2C2C] ${
                    item.isCases
                      ? 'border-b border-[#9B2C2C] pb-0.5 text-[#111111]'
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
            className="border border-[#111111]/30 hover:border-[#9B2C2C] hover:text-[#9B2C2C] px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#111111] transition-colors cursor-pointer"
          >
            <ScrambleLink href="#submit">+ Submit Case</ScrambleLink>
          </button>
        </div>
      </header>

      {/* Two-Column Dossier Layout */}
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-10 pt-24 pb-24 flex flex-col lg:flex-row items-start gap-10 lg:gap-14">
        {/* Left Sticky Metadata Column */}
        <aside className="w-full lg:w-72 shrink-0 lg:sticky lg:top-24 lg:border-r lg:border-[#D8D0C0] lg:pr-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#111111]/75 hover:text-[#9B2C2C] transition-colors mb-5 cursor-pointer"
          >
            &larr; Back to X09
          </button>

          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9B2C2C] pb-3 border-b border-[#D8D0C0]">
            <DecryptText text="[ DOSSIER FILE // ARC-006 ]" />
          </div>

          {/* Metadata Rows */}
          <dl className="divide-y divide-[#D8D0C0] text-[11px]">
            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#111111]/55">
                YEAR
              </dt>
              <dd className="flex items-center gap-2 font-medium text-[#111111]">
                <span>1922</span>
                <span className="font-mono text-[10px] text-[#111111]/55">
                  MAR 1922
                </span>
              </dd>
            </div>

            <div className="py-2.5 flex flex-col gap-1">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#111111]/55">
                LOCATION
              </dt>
              <dd className="font-medium text-[#111111]">
                GR&Ouml;BERN / WAIDHOFEN, BAVARIA, GERMANY
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#111111]/55">
                STATUS
              </dt>
              <dd className="inline-flex items-center gap-1.5 rounded-full bg-[#9B2C2C]/10 border border-[#9B2C2C]/30 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9B2C2C]">
                <span>&#9650;</span>
                <span>UNSOLVED</span>
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#111111]/55">
                VICTIMS
              </dt>
              <dd className="font-medium text-[#111111] text-right">
                6 (GRUBER FAMILY &amp; MAID)
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#111111]/55">
                CATEGORY
              </dt>
              <dd className="font-mono font-medium text-[#111111]">
                [ CRM / HOR ]
              </dd>
            </div>

            <div className="py-2.5 flex flex-col gap-1">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#111111]/55">
                FILE TYPE
              </dt>
              <dd className="font-medium text-[#111111]">
                BAVARIAN POLICE INQUEST / ARCHIVAL RECORD
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#111111]/55">
                READING TIME
              </dt>
              <dd className="font-mono font-medium text-[#111111]">
                ~5 MIN READ
              </dd>
            </div>
          </dl>

          {/* Scroll-Linked Chapter Index */}
          <div className="mt-6 pt-5 border-t border-[#D8D0C0]">
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#111111]/55 mb-3">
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
                          ? 'border-l-2 border-[#111111] font-bold text-[#111111]'
                          : 'border-l-2 border-transparent text-[#111111]/60 hover:text-[#111111]'
                      }`}
                    >
                      <span>{ch.label}</span>
                      {ch.hasWave && (
                        <span className="inline-flex items-end gap-[2px] h-2.5">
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
          <div className="mt-8 pt-4 border-t border-[#D8D0C0]">
            <span className="inline-block border border-[#111111]/40 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#111111]">
              [ UNIT / X09 ]
            </span>
          </div>
        </aside>

        {/* Main Reading Column */}
        <article className="flex-1 max-w-3xl mx-auto w-full">
          {/* Micro-label */}
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#111111]/75 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#9B2C2C]" />
            <span>CASE DOSSIER 006 // CHAPTER 01</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-[#111111]">
            THE HINTERKAIFECK MURDERS
          </h1>

          {/* Subheadline */}
          <p
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="mt-5 text-xl sm:text-2xl italic leading-snug text-[#111111]/85"
          >
            &ldquo;Six people murdered on an isolated Bavarian farm. Footprints leading into the barn&mdash;and none leading back out.&rdquo;
          </p>

          {/* Hero Case Photo */}
          <figure className="mt-8 mb-12 bg-[#FAF7F0] p-2.5 border border-[#D8D0C0] shadow-md">
            <img
              src="/images/hinterkaifeck-farm.jpg"
              alt="Historical 1922 photograph of the Hinterkaifeck farmstead in Bavaria"
              className="w-full h-auto max-h-[460px] object-cover grayscale contrast-110"
            />
            <figcaption className="mt-2.5 px-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#111111]/60">
              <span>FIG 01 // HINTERKAIFECK FARMSTEAD, BAVARIA</span>
              <span>ARCHIVE PHOTO 1922</span>
            </figcaption>
          </figure>

          {/* Body Chapters */}
          <div
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="space-y-12 text-lg sm:text-[19px] leading-[1.75] text-[#111111]/90"
          >
            <section id="chapter-01" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#9B2C2C] mb-3">
                01 / THE WARNING SIGNS
              </h2>
              <p>
                In late March 1922, Andreas Gruber lived on a secluded farmstead north of Munich called Hinterkaifeck, roughly a kilometer from the nearest forest. Weeks before the murders, strange things began happening around the property. Gruber told neighbors he had discovered footprints in the fresh snow leading from the edge of the woods straight to the farm&apos;s back door&mdash;with no tracks returning to the forest. Soon after, he heard footsteps moving in the attic above the bedrooms. A newspaper from Munich&mdash;which nobody in the family read&mdash;turned up inside the house, and the family&rsquo;s house keys went missing without explanation. Despite these warnings, Andreas never reported them to the police. Even the previous maid had quit months earlier, insisting the farmhouse was haunted by strange sounds from the roof.
              </p>
            </section>

            <section id="chapter-02" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#9B2C2C] mb-3">
                02 / THE NIGHT OF MARCH 31
              </h2>
              <p>
                On the evening of Friday, March 31, 1922, a new maid, Maria Baumgartner, arrived for her first day of work. Later that night, the family&mdash;Andreas (63), his wife C&auml;zilia (72), their widowed daughter Viktoria (35), her children C&auml;zilia (7) and Josef (2), and the new maid&mdash;were lured one by one into the barn and killed with a mattock (a heavy pickaxe-like farm tool). Only the two-year-old Josef and the new maid were found inside the living quarters. The killer then covered the four bodies in the barn with hay and shut the heavy wooden doors.
              </p>

              <figure className="mt-8 bg-[#FAF7F0] p-2.5 border border-[#D8D0C0] shadow-md">
                <img
                  src="/images/hinterkaifeck-card.jpg"
                  alt="Historical archival portrait of the Gruber family at Hinterkaifeck"
                  className="w-full h-auto max-h-[460px] object-contain bg-[#111111] grayscale contrast-110"
                />
                <figcaption className="mt-2.5 px-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#111111]/60">
                  <span>FIG 02 // THE GRUBER FAMILY, HINTERKAIFECK</span>
                  <span>ARCHIVE RECORD 1922</span>
                </figcaption>
              </figure>
            </section>

            <section id="chapter-03" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#9B2C2C] mb-3">
                03 / THE AFTERMATH
              </h2>
              <p>
                What turned Hinterkaifeck from a brutal crime into a real-life horror story was what happened after the murders. Neighbors didn&apos;t discover the bodies until four days later, on Tuesday, April 4.
              </p>

              <RedactedBlock text="Police inquest notes confirmed that smoke had been seen rising from the chimney over the weekend, the cattle had been fed and milked, and freshly cut bread was found in the kitchen. Someone lived inside the house with the dead bodies for several days." />
            </section>

            <section id="chapter-04" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#9B2C2C] mb-3">
                04 / THEORIES &amp; UNRESOLVED FILE
              </h2>
              <p>
                More than 100 suspects were questioned over the following decades, and the investigation remained officially open until 1955. The case was briefly re-examined by police academy students in 2007 using modern forensic methods, though they withheld their final conclusion out of respect for surviving descendants.
              </p>

              <RedactedBlock text="A missing sum of money was never taken from the house—strongly suggesting the motive was not robbery, but something far more personal." />
            </section>

            {/* 05 / AUDIO DISPATCH */}
            <section
              id="chapter-05"
              className="scroll-mt-24 pt-6 border-t border-[#D8D0C0]"
            >
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#9B2C2C] mb-4">
                05 / AUDIO DISPATCH
              </h2>

              <div className="border border-[#D8D0C0] bg-[#FAF7F0] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? 'Pause audio dispatch' : 'Play audio dispatch'}
                    className="w-10 h-10 rounded-full bg-[#111111] text-[#F5F0E6] flex items-center justify-center shrink-0 hover:bg-[#9B2C2C] transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    )}
                  </button>

                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#111111]">
                      04 / BAVARIAN WIND &amp; CREAKING BARN &mdash; 1922
                    </p>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#111111]/60 mt-0.5">
                      [ TAPE #019 // GR&Ouml;BERN ]
                    </span>
                  </div>
                </div>

                {/* Minimalist Monochrome Vertical-Bar Waveform */}
                <div
                  className="flex items-end gap-1 h-7 self-end sm:self-center"
                  aria-hidden="true"
                >
                  {AUDIO_BARS.map((height, idx) => (
                    <span
                      key={idx}
                      className={`w-[2px] bg-[#111111] rounded-full ${
                        isPlaying ? 'wave-bar opacity-90' : 'opacity-40'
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
