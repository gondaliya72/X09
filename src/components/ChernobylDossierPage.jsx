import { useEffect, useState } from 'react'
import { Play, Pause } from 'lucide-react'
import ScrambleLink from './ScrambleLink'
import DecryptText from './DecryptText'

const CHAPTERS = [
  { id: 'chapter-01', label: '01 / THE SAFETY TEST' },
  { id: 'chapter-02', label: '02 / 01:23:40 — THE BLAST' },
  { id: 'chapter-03', label: '03 / THE SILENCE & EVACUATION' },
  { id: 'chapter-04', label: '04 / THE LIQUIDATORS' },
  { id: 'chapter-05', label: '05 / THE SARCOPHAGUS & ZONE' },
  { id: 'chapter-06', label: '06 / COUNTDOWN LOG (REDACTED)' },
  { id: 'chapter-07', label: '07 / AUDIO DISPATCH', hasWave: true },
]

const NAV_ITEMS = [
  { label: 'Stories', href: '/#stories', isActive: false },
  { label: 'Cases', href: '/#cases', isActive: true },
  { label: 'Survival', href: '/#survival', isActive: false },
  { label: 'Evidence', href: '/#evidence', isActive: false },
]

const COUNTDOWN_ROWS = [
  {
    time: '01:23:04',
    event: 'Turbine test officially begins; coolant pump flow begins to drop.',
  },
  {
    time: '01:23:20',
    event: 'Steam pressure rises; reactivity climbs uncontrollably inside Core 4.',
  },
  {
    time: '01:23:40',
    event: 'Operator presses AZ-5 emergency shutdown button; graphite-tipped rods enter core.',
  },
  {
    time: '01:23:43',
    event: 'Power output spikes past ~30,000 MW (10× normal maximum capacity).',
  },
  {
    time: '01:23:45',
    event: 'First steam explosion ruptures fuel channels; second blast throws 1,000-ton lid off reactor.',
  },
  {
    time: '01:26:03',
    event: 'Fire alarm sounded; first brigade dispatched to turbine hall roof.',
  },
  {
    time: 'Apr 27, 14:00',
    event: 'Evacuation of Pripyat (49,000 residents) finally begins—36 hours post-blast.',
  },
  {
    time: 'Apr 28, 09:00',
    event: 'Swedish technicians at Forsmark detect fallout cloud; Moscow forced to acknowledge accident.',
  },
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

function PhosphorRedactedBlock({ text }) {
  const [revealed, setRevealed] = useState(false)

  return (
    <div
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
      onClick={() => setRevealed((prev) => !prev)}
      role="button"
      tabIndex={0}
      aria-label="Hover or click to reveal redacted technical record"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          setRevealed((prev) => !prev)
        }
      }}
      className="relative my-7 rounded-sm border border-[#C4C9C1] overflow-hidden cursor-pointer select-text"
    >
      {/* Revealed Soft Phosphor-Tint Highlight */}
      <div className="bg-[#D7E5D9] px-5 py-4 font-mono text-xs sm:text-[13px] leading-relaxed text-[#121713]">
        {text}
      </div>

      {/* Solid Carbon Bar (#121713) that wipes open on hover */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-[#121713] flex items-center justify-between px-5 transition-opacity duration-500 ease-out ${
          revealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#EAECE8]/75">
          [ DECLASSIFIED RBMK TECHNICAL NOTE — HOVER TO REVEAL ]
        </span>
        <span className="w-2 h-2 rounded-full bg-[#2E6F40]" />
      </div>
    </div>
  )
}

function CountdownRedactedRow({ row }) {
  const [revealed, setRevealed] = useState(false)

  return (
    <tr
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
      onClick={() => setRevealed((prev) => !prev)}
      className="border-t border-[#C4C9C1] cursor-pointer"
    >
      <td className="px-4 py-3.5 align-top font-mono text-xs font-semibold text-[#121713] whitespace-nowrap bg-[#F6F7F5] border-r border-[#C4C9C1]">
        {row.time}
      </td>
      <td className="relative p-0 align-top">
        <div
          className={`px-4 py-3.5 font-mono text-xs leading-relaxed text-[#121713] transition-colors duration-300 ${
            revealed ? 'bg-[#D7E5D9]' : 'bg-[#F6F7F5]'
          }`}
        >
          {row.event}
        </div>

        {/* Carbon Reveal Bar (#121713) that wipes open on hover */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-[#121713] flex items-center justify-between px-4 transition-all duration-400 ease-out origin-right ${
            revealed
              ? 'opacity-0 scale-x-0 pointer-events-none'
              : 'opacity-100 scale-x-100'
          }`}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#EAECE8]/75">
            [ CONTROL ROOM LOG // {row.time} &mdash; HOVER TO REVEAL ]
          </span>
          <span className="w-2 h-2 rounded-full bg-[#2E6F40]" />
        </div>
      </td>
    </tr>
  )
}

export default function ChernobylDossierPage({ onBack, lenisRef }) {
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
    <div className="min-h-screen bg-[#EAECE8] text-[#121713] font-sans">
      {/* Fixed Soviet Concrete Top Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#EAECE8]/95 backdrop-blur-md border-b border-[#C4C9C1]">
        <div className="w-full max-w-[1440px] mx-auto h-full px-6 md:px-10 flex items-center justify-between gap-4">
          {/* Left: ARCHIVE® + asterisk + [ DECLASSIFIED ] */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 font-display text-xl font-bold uppercase tracking-[0.06em] text-[#121713] cursor-pointer"
            >
              <span>X09</span>
              <GeometricAsterisk className="w-3.5 h-3.5" />
            </button>
            <span className="hidden sm:inline-flex items-center border border-[#2E6F40] text-[#1E4D2B] rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
              [ DECLASSIFIED ]
            </span>
          </div>

          {/* Center: Stories, Cases (1px green underline), Survival, Evidence */}
          <nav
            aria-label="Chernobyl dossier navigation"
            className="hidden md:flex items-center text-sm font-medium text-[#121713]"
          >
            {NAV_ITEMS.map((item, idx) => (
              <span key={item.label} className="inline-flex items-center">
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    onBack()
                  }}
                  className={`cursor-pointer transition-colors hover:text-[#1E4D2B] ${
                    item.isActive
                      ? 'border-b border-[#2E6F40] pb-0.5 text-[#121713]'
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
            className="border border-[#C4C9C1] hover:border-[#2E6F40] hover:text-[#1E4D2B] px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#121713] transition-colors cursor-pointer"
          >
            <ScrambleLink href="#submit">+ Submit Case</ScrambleLink>
          </button>
        </div>
      </header>

      {/* Two-Column Dossier Layout */}
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-10 pt-24 pb-24 flex flex-col lg:flex-row items-start gap-10 lg:gap-14">
        {/* Left Sticky Metadata Column */}
        <aside className="w-full lg:w-72 shrink-0 lg:sticky lg:top-24 lg:border-r lg:border-[#C4C9C1] lg:pr-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#4F5A51] hover:text-[#1E4D2B] transition-colors mb-5 cursor-pointer"
          >
            &larr; Back to X09
          </button>

          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1E4D2B] pb-3 border-b border-[#C4C9C1]">
            <DecryptText text="[ DOSSIER FILE // ARC-009 ]" />
          </div>

          {/* Metadata Rows */}
          <dl className="divide-y divide-[#C4C9C1] text-[11px]">
            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#4F5A51]">
                DATE
              </dt>
              <dd className="flex items-center gap-2 font-medium text-[#121713]">
                <span>APRIL 26, 1986</span>
                <span className="font-mono text-[10px] text-[#4F5A51]">
                  01:23:40 MSK
                </span>
              </dd>
            </div>

            <div className="py-2.5 flex flex-col gap-1">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#4F5A51]">
                LOCATION
              </dt>
              <dd className="font-medium text-[#121713]">
                PRIPYAT, UKRAINIAN SSR (USSR)
              </dd>
            </div>

            <div className="py-2.5 flex flex-col gap-1">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#4F5A51]">
                FACILITY
              </dt>
              <dd className="font-mono font-medium text-[#121713]">
                CHERNOBYL NPP &mdash; REACTOR NO. 4
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#4F5A51]">
                STATUS
              </dt>
              <dd className="inline-flex items-center gap-1.5 rounded-full bg-[#2E6F40]/15 border border-[#2E6F40]/40 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1E4D2B]">
                <span>&bull;</span>
                <span>CONTAINED</span>
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#4F5A51]">
                INES RATING
              </dt>
              <dd className="font-mono font-medium text-[#121713] text-right">
                LEVEL 7 (MAJOR ACCIDENT)
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#4F5A51]">
                EVACUATED
              </dt>
              <dd className="font-mono font-medium text-[#121713]">
                ~350,000 RESIDENTS
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#4F5A51]">
                CATEGORY
              </dt>
              <dd className="font-mono font-medium text-[#121713]">
                [ TECH / BLAST ]
              </dd>
            </div>

            <div className="py-2.5 flex flex-col gap-1">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#4F5A51]">
                FILE TYPE
              </dt>
              <dd className="font-medium text-[#121713]">
                SOVIET INQUEST / IAEA TECHNICAL ARCHIVE
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#4F5A51]">
                READING TIME
              </dt>
              <dd className="font-mono font-medium text-[#121713]">
                ~11 MIN READ
              </dd>
            </div>
          </dl>

          {/* Scroll-Linked Chapter Index */}
          <div className="mt-6 pt-5 border-t border-[#C4C9C1]">
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#4F5A51] mb-3">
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
                          ? 'border-l-2 border-[#2E6F40] font-bold text-[#121713]'
                          : 'border-l-2 border-transparent text-[#4F5A51] hover:text-[#121713]'
                      }`}
                    >
                      <span>{ch.label}</span>
                      {ch.hasWave && (
                        <span className="inline-flex items-end gap-[2px] h-2.5 text-[#2E6F40]">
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
          <div className="mt-8 pt-4 border-t border-[#C4C9C1]">
            <span className="inline-block border border-[#C4C9C1] bg-[#F6F7F5] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#121713]">
              [ UNIT / X09 ]
            </span>
          </div>
        </aside>

        {/* Main Reading Column */}
        <article className="flex-1 max-w-3xl mx-auto w-full">
          {/* Micro-label */}
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#4F5A51] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#2E6F40]" />
            <span>CASE DOSSIER 009 // NUCLEAR INCIDENT RECORD</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-[#121713]">
            CHERNOBYL: 01:23:40
          </h1>

          {/* Subheadline */}
          <p
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="mt-5 text-xl sm:text-2xl italic leading-snug text-[#121713]/85"
          >
            &ldquo;A routine late-night turbine test spiraled out of control in seconds, tearing open a Soviet nuclear reactor and erasing an entire city overnight.&rdquo;
          </p>

          {/* Hero Case Photo */}
          <figure className="mt-8 mb-12 bg-[#F6F7F5] p-2.5 border border-[#C4C9C1] shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80"
              alt="Monochrome industrial concrete structure at Chernobyl exclusion zone"
              className="w-full h-auto max-h-[460px] object-cover grayscale contrast-125"
            />
            <figcaption className="mt-2.5 px-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#4F5A51]">
              <span>FIG 01 // CHERNOBYL NPP &mdash; REACTOR UNIT 04</span>
              <span>PRIPYAT, 1986</span>
            </figcaption>
          </figure>

          {/* Body Chapters */}
          <div
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="space-y-12 text-lg sm:text-[19px] leading-[1.75] text-[#121713]/90"
          >
            <section id="chapter-01" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#1E4D2B] mb-3">
                01 / THE SAFETY TEST (APRIL 25, 1986)
              </h2>
              <p>
                Just three kilometers from the model Soviet city of Pripyat stood the Vladimir Ilyich Lenin Nuclear Power Plant&mdash;better known as Chernobyl. On April 25, 1986, engineers prepared to run a routine electrical safety test on Reactor No. 4. The goal was simple: if external power ever failed during a crisis, could the spinning steam turbines keep generating enough electricity to power the coolant pumps for roughly 45 seconds until the backup diesel generators kicked in? Because of an unexpected grid request from Kyiv, the test was delayed by nearly ten hours. By the time the green light finally came past midnight, the experienced day shift had gone home, leaving a fatigued night crew to complete an unfamiliar procedure under pressure to stay on schedule.
              </p>
            </section>

            <section id="chapter-02" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#1E4D2B] mb-3">
                02 / 01:23:40 &mdash; THE BLAST (APRIL 26, 1986)
              </h2>
              <p>
                As operators lowered the reactor&apos;s power output to prepare for the test, output plunged unexpectedly to near zero&mdash;a dangerous, unstable low-power state known as xenon poisoning. To force the power back up, the crew withdrew almost all of the reactor&rsquo;s boron control rods, far beyond what safety manuals permitted. At 01:23:04, the test began. Water flow slowed, steam bubbles rapidly formed inside the core, and because of the RBMK reactor&apos;s flawed design, steam increased reactivity instead of slowing it down. Power spiked violently. At 01:23:40, senior engineer Leonid Toptunov pressed the AZ-5 emergency shutdown button to drop all control rods back into the core at once.
              </p>

              <PhosphorRedactedBlock text="Fatal design flaw: the tips of the Soviet RBMK control rods were made of graphite. As they plunged into the overheated core, they briefly accelerated the chain reaction instead of stopping it—causing a massive thermal spike that shattered the fuel channels and jammed the rods halfway down." />

              <p>
                Seconds later, two thunderous explosions ripped through the building. The second blast blew the 1,000-ton concrete-and-steel biological shield straight off the top of the reactor, exposing the glowing, burning graphite core to the open night sky.
              </p>
            </section>

            <section id="chapter-03" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#1E4D2B] mb-3">
                03 / THE SILENCE &amp; EVACUATION (APRIL 26&ndash;28, 1986)
              </h2>
              <p>
                Firefighters arrived within minutes, believing they were fighting a standard electrical roof fire. Wearing ordinary turnout coats with no radiation shielding, they climbed onto the roof amidst scattered chunks of radioactive graphite and were exposed to lethal doses of ionizing radiation. The next morning, just three kilometers away in Pripyat, residents walked to work, pushed strollers, and watched children play outdoors under a faint metallic taste in the air. Soviet authorities initially said nothing. It took 36 hours&mdash;until the afternoon of April 27&mdash;for 1,200 buses to arrive and evacuate Pripyat&rsquo;s 49,000 residents, who were told they would only be away for three days. They never returned. The outside world only discovered something catastrophic had happened on April 28, when radiation alarms mysteriously went off at the Forsmark Nuclear Power Plant in Sweden, more than 1,100 kilometers away.
              </p>
            </section>

            <section id="chapter-04" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#1E4D2B] mb-3">
                04 / THE LIQUIDATORS (MAY &ndash; DECEMBER 1986)
              </h2>
              <p>
                To prevent a second, far worse thermal explosion or radioactive seepage into the groundwater, the Soviet Union mobilized an estimated 600,000 &ldquo;Liquidators&rdquo;&mdash;soldiers, coal miners, engineers, pilots, and ordinary conscripts. Helicopter pilots flew directly over the open smoking core, dropping thousands of tonnes of sand, boron, clay, and lead to smother the fire. Coal miners dug a tunnel beneath the reactor by hand in scorching temperatures to install a cooling plate. When heavy robots failed because extreme radiation fried their electronic circuits, human conscripts&mdash;nicknamed &ldquo;bio-robots&rdquo;&mdash;ran onto the roof in shifts lasting as little as 45 to 90 seconds to shovel chunks of radioactive debris back into the crater.
              </p>
            </section>

            <section id="chapter-05" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#1E4D2B] mb-3">
                05 / THE SARCOPHAGUS &amp; THE ZONE (1986&ndash;PRESENT)
              </h2>
              <p>
                By November 1986, engineers completed a massive concrete-and-steel shelter&mdash;the Sarcophagus&mdash;to entomb the ruined reactor. Three decades later, in 2016, an international consortium slid the New Safe Confinement&mdash;a 36,000-ton steel arch taller than the Statue of Liberty&mdash;over the aging structure to seal it for the next century. Today, the 30-kilometer Chernobyl Exclusion Zone remains one of the quietest, eeriest landscapes on Earth. Ferries, apartments, schools, and Pripyat&rsquo;s iconic yellow Ferris wheel stand frozen in April 1986, slowly being reclaimed by forests and wild horses.
              </p>
            </section>

            {/* 06 / FINAL SECONDS — INTERACTIVE REDACTED COUNTDOWN LOG */}
            <section id="chapter-06" className="scroll-mt-24">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#1E4D2B]">
                  06 / FINAL SECONDS &mdash; INTERACTIVE REDACTED COUNTDOWN LOG
                </h2>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4F5A51]">
                  HOVER ROWS TO DECLASSIFY
                </span>
              </div>

              <div className="border border-[#C4C9C1] bg-[#F6F7F5] overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#EAECE8] border-b border-[#C4C9C1] font-mono text-[10px] uppercase tracking-[0.14em] text-[#4F5A51]">
                      <th className="px-4 py-3 border-r border-[#C4C9C1] w-40">
                        Timestamp (MSK)
                      </th>
                      <th className="px-4 py-3">Control Room Event</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COUNTDOWN_ROWS.map((row) => (
                      <CountdownRedactedRow key={row.time} row={row} />
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 07 / AUDIO DISPATCH */}
            <section
              id="chapter-07"
              className="scroll-mt-24 pt-6 border-t border-[#C4C9C1]"
            >
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#1E4D2B] mb-4">
                07 / AUDIO DISPATCH
              </h2>

              <div className="border border-[#C4C9C1] bg-[#F6F7F5] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? 'Pause audio dispatch' : 'Play audio dispatch'}
                    className="w-10 h-10 rounded-full bg-[#121713] text-[#EAECE8] flex items-center justify-center shrink-0 hover:bg-[#2E6F40] transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    )}
                  </button>

                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#121713]">
                      07 / PRIPYAT CONTROL ROOM &amp; GEIGER STATIC &mdash; 1986
                    </p>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#4F5A51] mt-0.5">
                      [ TAPE #044 // REACTOR 04 ]
                    </span>
                  </div>
                </div>

                {/* Minimalist Phosphor-Green Vertical-Bar Waveform */}
                <div
                  className="flex items-end gap-1 h-7 self-end sm:self-center"
                  aria-hidden="true"
                >
                  {AUDIO_BARS.map((height, idx) => (
                    <span
                      key={idx}
                      className={`w-[2px] bg-[#2E6F40] rounded-full ${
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
