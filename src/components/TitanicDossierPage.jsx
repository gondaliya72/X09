import { useEffect, useRef, useState } from 'react'
import { Play, Pause } from 'lucide-react'
import ScrambleLink from './ScrambleLink'
import DecryptText from './DecryptText'

const CHAPTERS = [
  { id: 'chapter-01', label: '01 / THE SHIP OF DREAMS' },
  { id: 'chapter-02', label: '02 / IGNORED ICE WARNINGS' },
  { id: 'chapter-03', label: '03 / 11:40 PM — THE COLLISION' },
  { id: 'chapter-04', label: '04 / LIFEBOATS & DISTRESS CALLS' },
  { id: 'chapter-05', label: '05 / 02:20 AM — THE BREAKUP' },
  { id: 'chapter-06', label: '06 / DISCOVERY & AFTERMATH' },
  { id: 'chapter-07', label: '07 / FINAL HOURS LOG (REDACTED)' },
  { id: 'chapter-08', label: '08 / AUDIO DISPATCH', hasWave: true },
]

const NAV_ITEMS = [
  { label: 'Stories', href: '/#stories', isActive: false },
  { label: 'Cases', href: '/#cases', isActive: true },
  { label: 'Survival', href: '/#survival', isActive: false },
  { label: 'Evidence', href: '/#evidence', isActive: false },
]

const FINAL_HOURS_ROWS = [
  {
    time: '11:40 PM',
    event: 'Lookout spots iceberg dead ahead; starboard hull scraped across 6 compartments.',
  },
  {
    time: '12:00 AM',
    event: 'Thomas Andrews estimates ship has 1.5 to 2 hours before sinking.',
  },
  {
    time: '12:15 AM',
    event: 'First wireless distress calls (CQD / SOS) transmitted into the North Atlantic.',
  },
  {
    time: '12:40 AM',
    event: 'Lifeboat 7 launched with 28 aboard (capacity: 65).',
  },
  {
    time: '01:40 AM',
    event: 'First distress rocket seen faintly on the horizon; Carpathia racing at 17 knots.',
  },
  {
    time: '02:05 AM',
    event: 'Last standard lifeboat launched; water reaches the bridge roof.',
  },
  {
    time: '02:18 AM',
    event: "Ship's lights extinguish permanently; hull fractures near the third funnel.",
  },
  {
    time: '02:20 AM',
    event: 'Stern slips silently beneath the surface; ~1,500 remain in freezing water.',
  },
  {
    time: '04:10 AM',
    event: 'RMS Carpathia arrives at the scene and recovers the first lifeboat.',
  },
]

const AUDIO_BARS = [35, 70, 50, 92, 60, 84, 42, 95, 68, 52, 80, 44]
const OCEAN_VIDEO_URL =
  'https://assets.mixkit.co/videos/preview/mixkit-dark-ocean-waves-at-night-40905-large.mp4'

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

function BrassRedactedBlock({ text }) {
  const [revealed, setRevealed] = useState(false)

  return (
    <div
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
      onClick={() => setRevealed((prev) => !prev)}
      role="button"
      tabIndex={0}
      aria-label="Hover or click to reveal redacted Marconi wireless log"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          setRevealed((prev) => !prev)
        }
      }}
      className="relative my-7 rounded-sm border border-[#C7CDD9] overflow-hidden cursor-pointer select-text"
    >
      {/* Revealed Aged Telegram Parchment Highlight */}
      <div className="bg-[#EFE6D5] px-5 py-4 font-mono text-xs sm:text-[13px] leading-relaxed text-[#16213E]">
        {text}
      </div>

      {/* Solid Deep Navy Bar (#16213E) that wipes open on hover */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-[#16213E] flex items-center justify-between px-5 transition-opacity duration-500 ease-out ${
          revealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#EEF0F4]/75">
          [ MARCONI WIRELESS LOG // 10:55 PM &mdash; HOVER TO REVEAL ]
        </span>
        <span className="w-2 h-2 rounded-full bg-[#A67C52]" />
      </div>
    </div>
  )
}

function FinalHoursRedactedRow({ row }) {
  const [revealed, setRevealed] = useState(false)

  return (
    <tr
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
      onClick={() => setRevealed((prev) => !prev)}
      className="border-t border-[#C7CDD9] cursor-pointer"
    >
      <td className="px-4 py-3.5 align-top font-mono text-xs font-semibold text-[#16213E] whitespace-nowrap bg-[#F9FAFC] border-r border-[#C7CDD9]">
        {row.time}
      </td>
      <td className="relative p-0 align-top">
        <div
          className={`px-4 py-3.5 font-mono text-xs leading-relaxed text-[#16213E] transition-colors duration-300 ${
            revealed ? 'bg-[#EFE6D5]' : 'bg-[#F9FAFC]'
          }`}
        >
          {row.event}
        </div>

        {/* Deep Navy Reveal Bar (#16213E) that wipes open on hover */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-[#16213E] flex items-center justify-between px-4 transition-all duration-400 ease-out origin-right ${
            revealed
              ? 'opacity-0 scale-x-0 pointer-events-none'
              : 'opacity-100 scale-x-100'
          }`}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#EEF0F4]/75">
            [ DECK LOG // {row.time} &mdash; HOVER TO REVEAL ]
          </span>
          <span className="w-2 h-2 rounded-full bg-[#A67C52]" />
        </div>
      </td>
    </tr>
  )
}

export default function TitanicDossierPage({ onBack, lenisRef }) {
  const [activeChapter, setActiveChapter] = useState('chapter-01')
  const [isPlaying, setIsPlaying] = useState(false)
  const [bgVideoOn, setBgVideoOn] = useState(true)
  const videoRef = useRef(null)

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

  useEffect(() => {
    if (!videoRef.current) return
    if (bgVideoOn) {
      videoRef.current.play().catch(() => {})
    } else {
      videoRef.current.pause()
    }
  }, [bgVideoOn])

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
    <div className="min-h-screen bg-[#EEF0F4] text-[#16213E] font-sans relative">
      {/* Subtle Ambient Looping Background Video behind Top Hero Header */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-[560px] overflow-hidden z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          poster="/images/titanic-ocean.jpg"
          className={`w-full h-full object-cover grayscale contrast-110 transition-opacity duration-500 ${
            bgVideoOn ? 'opacity-20' : 'opacity-10'
          }`}
        >
          <source src={OCEAN_VIDEO_URL} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#EEF0F4]/60 to-[#EEF0F4]" />
      </div>

      {/* Fixed North Atlantic Ice-Gray Top Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#EEF0F4]/90 backdrop-blur-md border-b border-[#C7CDD9]">
        <div className="w-full max-w-[1440px] mx-auto h-full px-6 md:px-10 flex items-center justify-between gap-4">
          {/* Left: ARCHIVE® + asterisk + [ MARITIME ARCHIVE ] */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 font-display text-xl font-bold uppercase tracking-[0.06em] text-[#16213E] cursor-pointer"
            >
              <span>X09</span>
              <GeometricAsterisk className="w-3.5 h-3.5" />
            </button>
            <span className="hidden sm:inline-flex items-center border border-[#A67C52] text-[#7D5B39] rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
              [ MARITIME ARCHIVE ]
            </span>
          </div>

          {/* Center: Stories, Cases (1px brass underline), Survival, Evidence */}
          <nav
            aria-label="Titanic dossier navigation"
            className="hidden md:flex items-center text-sm font-medium text-[#16213E]"
          >
            {NAV_ITEMS.map((item, idx) => (
              <span key={item.label} className="inline-flex items-center">
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    onBack()
                  }}
                  className={`cursor-pointer transition-colors hover:text-[#7D5B39] ${
                    item.isActive
                      ? 'border-b border-[#A67C52] pb-0.5 text-[#16213E]'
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
            className="border border-[#C7CDD9] hover:border-[#A67C52] hover:text-[#7D5B39] px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#16213E] transition-colors cursor-pointer"
          >
            <ScrambleLink href="#submit">+ Submit Case</ScrambleLink>
          </button>
        </div>
      </header>

      {/* Two-Column Dossier Layout */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-10 pt-24 pb-24 flex flex-col lg:flex-row items-start gap-10 lg:gap-14">
        {/* Left Sticky Metadata Column */}
        <aside className="w-full lg:w-72 shrink-0 lg:sticky lg:top-24 lg:border-r lg:border-[#C7CDD9] lg:pr-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#4E5A73] hover:text-[#7D5B39] transition-colors mb-5 cursor-pointer"
          >
            &larr; Back to X09
          </button>

          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7D5B39] pb-3 border-b border-[#C7CDD9]">
            <DecryptText text="[ DOSSIER FILE // ARC-010 ]" />
          </div>

          {/* Metadata Rows */}
          <dl className="divide-y divide-[#C7CDD9] text-[11px]">
            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#4E5A73]">
                DATE
              </dt>
              <dd className="flex items-center gap-2 font-medium text-[#16213E]">
                <span>APRIL 14&ndash;15, 1912</span>
                <span className="font-mono text-[10px] text-[#4E5A73]">
                  23:40 &ndash; 02:20
                </span>
              </dd>
            </div>

            <div className="py-2.5 flex flex-col gap-1">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#4E5A73]">
                LOCATION
              </dt>
              <dd className="font-mono font-medium text-[#16213E]">
                NORTH ATLANTIC (41&deg;43&prime;N 49&deg;56&prime;W)
              </dd>
            </div>

            <div className="py-2.5 flex flex-col gap-1">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#4E5A73]">
                VESSEL
              </dt>
              <dd className="font-medium text-[#16213E]">
                RMS TITANIC (WHITE STAR LINE)
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#4E5A73]">
                STATUS
              </dt>
              <dd className="inline-flex items-center gap-1.5 rounded-full bg-[#A67C52]/15 border border-[#A67C52]/40 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7D5B39]">
                <span>&bull;</span>
                <span>LOST AT SEA</span>
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#4E5A73]">
                ABOARD
              </dt>
              <dd className="font-mono font-medium text-[#16213E]">
                ~2,224 PASSENGERS &amp; CREW
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#4E5A73]">
                FATALITIES
              </dt>
              <dd className="font-mono font-medium text-[#16213E] text-right">
                ~1,500 LOST / ~705 SURVIVED
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#4E5A73]">
                DEPTH
              </dt>
              <dd className="font-mono font-medium text-[#16213E]">
                ~12,500 FT (~3,800 M)
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#4E5A73]">
                CATEGORY
              </dt>
              <dd className="font-mono font-medium text-[#16213E]">
                [ HIST / MARITIME ]
              </dd>
            </div>

            <div className="py-2.5 flex flex-col gap-1">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#4E5A73]">
                FILE TYPE
              </dt>
              <dd className="font-medium text-[#16213E]">
                BOARD OF TRADE INQUIRY / MARCONI LOG
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#4E5A73]">
                READING TIME
              </dt>
              <dd className="font-mono font-medium text-[#16213E]">
                ~11 MIN READ
              </dd>
            </div>
          </dl>

          {/* Scroll-Linked Chapter Index */}
          <div className="mt-6 pt-5 border-t border-[#C7CDD9]">
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#4E5A73] mb-3">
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
                          ? 'border-l-2 border-[#A67C52] font-bold text-[#16213E]'
                          : 'border-l-2 border-transparent text-[#4E5A73] hover:text-[#16213E]'
                      }`}
                    >
                      <span>{ch.label}</span>
                      {ch.hasWave && (
                        <span className="inline-flex items-end gap-[2px] h-2.5 text-[#A67C52]">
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
          <div className="mt-8 pt-4 border-t border-[#C7CDD9]">
            <span className="inline-block border border-[#C7CDD9] bg-[#F9FAFC] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#16213E]">
              [ UNIT / X09 ]
            </span>
          </div>
        </aside>

        {/* Main Reading Column */}
        <article className="flex-1 max-w-3xl mx-auto w-full">
          {/* Top Hero Micro-label + BG Video Toggle */}
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#4E5A73]">
              <span className="w-2 h-2 rounded-full bg-[#A67C52]" />
              <span>CASE DOSSIER 010 // MARITIME INQUIRY RECORD</span>
            </div>

            <button
              type="button"
              onClick={() => setBgVideoOn((prev) => !prev)}
              className="border border-[#C7CDD9] bg-[#F9FAFC]/80 hover:border-[#A67C52] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#16213E] transition-colors cursor-pointer"
            >
              [ BG VIDEO: {bgVideoOn ? 'ON' : 'OFF'} ]
            </button>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-[#16213E]">
            RMS TITANIC: 11:40 PM
          </h1>

          {/* Subheadline */}
          <p
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="mt-5 text-xl sm:text-2xl italic leading-snug text-[#16213E]/85"
          >
            &ldquo;On a moonless, freezing Atlantic night, the largest moving object ever built scraped an iceberg&mdash;and revealed how quickly human certainty could sink.&rdquo;
          </p>

          {/* Hero Case Photo */}
          <figure className="mt-8 mb-12 bg-[#F9FAFC] p-2.5 border border-[#C7CDD9] shadow-sm">
            <img
              src="/images/titanic-ocean.jpg"
              alt="RMS Titanic listing in the freezing North Atlantic night"
              className="w-full h-auto max-h-[460px] object-cover grayscale contrast-115"
            />
            <figcaption className="mt-2.5 px-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#4E5A73]">
              <span>FIG 01 // NORTH ATLANTIC &mdash; APRIL 14&ndash;15, 1912</span>
              <span>41&deg;43&prime;N 49&deg;56&prime;W</span>
            </figcaption>
          </figure>

          {/* Body Chapters */}
          <div
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="space-y-12 text-lg sm:text-[19px] leading-[1.75] text-[#16213E]/90"
          >
            <section id="chapter-01" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#7D5B39] mb-3">
                01 / THE SHIP OF DREAMS (APRIL 10, 1912)
              </h2>
              <p>
                Built by Harland &amp; Wolff in Belfast for the White Star Line, the RMS Titanic stretched 882 feet from bow to stern and weighed more than 46,000 tons. She carried a grand staircase, a Turkish bath, a saltwater swimming pool, and 16 watertight compartments sealed by electric bulkhead doors. Newspapers hailed her as a marvel of Edwardian engineering&mdash;practically unsinkable. On April 10, 1912, she departed Southampton, England, on her maiden voyage to New York City, carrying roughly 2,224 passengers and crew&mdash;ranging from industrialists and aristocrats in First Class to immigrants seeking a new life in Steerage.
              </p>
            </section>

            <section id="chapter-02" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#7D5B39] mb-3">
                02 / IGNORED ICE WARNINGS (APRIL 14, 1912)
              </h2>
              <p>
                By Sunday, April 14, the Titanic was racing across a calm, glassy North Atlantic at nearly 22.5 knots (about 26 mph). Throughout the day, the ship&rsquo;s Marconi wireless room received at least six separate ice warnings from nearby vessels reporting massive bergs and pack ice directly ahead. However, senior radio operator Jack Phillips was overwhelmed clearing a backlog of personal telegrams from wealthy passengers to Cape Race, Newfoundland.
              </p>

              <BrassRedactedBlock text="At 10:55 PM, the nearby SS Californian radioed to warn that it had stopped completely in heavy ice. Exhausted from handling passenger messages, Titanic's operator snapped back: 'Shut up, shut up, I am busy!' The Californian's operator shut off his wireless set and went to bed minutes later." />

              <p>
                Because the night was pitch black and completely windless, there were no breaking waves to expose the base of any iceberg in the darkness.
              </p>
            </section>

            <section id="chapter-03" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#7D5B39] mb-3">
                03 / 11:40 PM &mdash; THE COLLISION
              </h2>
              <p>
                At 11:40 PM, lookout Frederick Fleet spotted a dark shape dead ahead from the crow&rsquo;s nest. He rang the warning bell three times and phoned the bridge: &ldquo;Iceberg, right ahead!&rdquo; First Officer William Murdoch ordered the wheel turned hard to starboard and the engines reversed. For 37 agonizing seconds, the giant liner turned slowly. She nearly cleared it&mdash;until a jagged underwater spur scraped along the starboard hull for roughly 300 feet, popping rivets and opening slender gaps across six forward watertight compartments. The ship had been designed to stay afloat with any four flooded, but never six. When naval architect Thomas Andrews inspected the lower decks, he gave Captain Edward Smith a devastating calculation: the Titanic had less than two hours left to live.
              </p>
            </section>

            <section id="chapter-04" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#7D5B39] mb-3">
                04 / LIFEBOATS &amp; DISTRESS CALLS (12:00 &ndash; 01:40 AM)
              </h2>
              <p>
                The Titanic carried only 20 lifeboats&mdash;enough for roughly 1,178 people, barely half of those aboard. That shortfall was completely legal under outdated 1894 maritime regulations. Because the ship initially felt steady and level, many passengers refused to leave the warmth of the decks. The first lifeboat, Boat 7, was lowered at 12:40 AM with just 28 people inside despite a capacity of 65. Meanwhile, wireless operators began tapping out both the older distress call CQD and the newer SOS, while distress rockets burst silently into the freezing sky. Fifty-eight miles away, the passenger liner RMS Carpathia received the call, turned around immediately, and pushed its engines to full speed through the ice field&mdash;though it was still nearly four hours away.
              </p>
            </section>

            <section id="chapter-05" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#7D5B39] mb-3">
                05 / 02:20 AM &mdash; THE BREAKUP
              </h2>
              <p>
                As icy water spilled over the tops of the internal bulkheads from one compartment to the next, the bow dragged steadily under while the stern tilted high into the night air. Panic finally broke over the sloped decks. The ship&rsquo;s band continued playing to calm the crowd while crew members fought to launch the final collapsible boats. Around 02:18 AM, the electrical lights flickered out permanently. Under immense structural strain, the massive steel hull fractured between the third and fourth funnels. The bow plunged downward, while the stern briefly settled upright before slipping beneath the surface at 02:20 AM. Roughly 1,500 people were left in 28&deg;F (&minus;2&deg;C) ocean water, where hypothermia claimed most lives in under 30 minutes.
              </p>
            </section>

            <section id="chapter-06" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#7D5B39] mb-3">
                06 / DISCOVERY &amp; AFTERMATH (1912&ndash;PRESENT)
              </h2>
              <p>
                At dawn on April 15, the RMS Carpathia pulled ~705 survivors from the drifting lifeboats. The disaster triggered an immediate overhaul of global maritime law, leading to the 1914 SOLAS Convention (Safety of Life at Sea), which mandated lifeboat capacity for every person aboard, 24-hour radio watches, and the creation of the International Ice Patrol. For 73 years, the wreck sat untouched in total darkness until September 1, 1985, when oceanographer Robert Ballard and Jean-Louis Michel located the split hull resting 12,500 feet (3,800 m) beneath the Atlantic surface&mdash;slowly being consumed by iron-eating bacteria to this day.
              </p>
            </section>

            {/* 07 / FINAL HOURS — INTERACTIVE REDACTED LOG */}
            <section id="chapter-07" className="scroll-mt-24">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#7D5B39]">
                  07 / FINAL HOURS &mdash; INTERACTIVE REDACTED LOG
                </h2>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4E5A73]">
                  HOVER ROWS TO DECLASSIFY
                </span>
              </div>

              <div className="border border-[#C7CDD9] bg-[#F9FAFC] overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#EEF0F4] border-b border-[#C7CDD9] font-mono text-[10px] uppercase tracking-[0.14em] text-[#4E5A73]">
                      <th className="px-4 py-3 border-r border-[#C7CDD9] w-36">
                        Time (Ship&apos;s Clock)
                      </th>
                      <th className="px-4 py-3">Logged Event</th>
                    </tr>
                  </thead>
                  <tbody>
                    {FINAL_HOURS_ROWS.map((row) => (
                      <FinalHoursRedactedRow key={row.time} row={row} />
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 08 / AUDIO DISPATCH */}
            <section
              id="chapter-08"
              className="scroll-mt-24 pt-6 border-t border-[#C7CDD9]"
            >
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#7D5B39] mb-4">
                08 / AUDIO DISPATCH
              </h2>

              <div className="border border-[#C7CDD9] bg-[#F9FAFC] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? 'Pause audio dispatch' : 'Play audio dispatch'}
                    className="w-10 h-10 rounded-full bg-[#16213E] text-[#EEF0F4] flex items-center justify-center shrink-0 hover:bg-[#A67C52] transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    )}
                  </button>

                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#16213E]">
                      08 / MARCONI WIRELESS SOS &amp; COLD ATLANTIC &mdash; 1912
                    </p>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#4E5A73] mt-0.5">
                      [ TAPE #051 // 41&deg;43&prime;N 49&deg;56&prime;W ]
                    </span>
                  </div>
                </div>

                {/* Minimalist Antique-Brass Vertical-Bar Waveform */}
                <div
                  className="flex items-end gap-1 h-7 self-end sm:self-center"
                  aria-hidden="true"
                >
                  {AUDIO_BARS.map((height, idx) => (
                    <span
                      key={idx}
                      className={`w-[2px] bg-[#A67C52] rounded-full ${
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
