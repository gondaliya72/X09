import { useEffect, useState } from 'react'
import { Play, Pause } from 'lucide-react'
import ScrambleLink from './ScrambleLink'
import DecryptText from './DecryptText'

const CHAPTERS = [
  { id: 'chapter-01', label: '01 / THE FIRST ALERT' },
  { id: 'chapter-02', label: '02 / GENOMIC SEQUENCING' },
  { id: 'chapter-03', label: '03 / THE GLOBAL SHUTDOWN' },
  { id: 'chapter-04', label: '04 / MAJOR VARIANTS & WAVES' },
  { id: 'chapter-05', label: '05 / THE VACCINE RACE' },
  { id: 'chapter-06', label: '06 / ECONOMIC & SOCIAL FALLOUT' },
  { id: 'chapter-07', label: '07 / FIRST 90 DAYS TIMELINE' },
  { id: 'chapter-08', label: '08 / AUDIO DISPATCH', hasWave: true },
]

const NAV_ITEMS = [
  { label: 'Stories', href: '/#stories', isActive: false },
  { label: 'Cases', href: '/#cases', isActive: true },
  { label: 'Survival', href: '/#survival', isActive: false },
  { label: 'Evidence', href: '/#evidence', isActive: false },
]

const TIMELINE_ROWS = [
  {
    date: 'Dec 1, 2019',
    wuhan: 'Earliest known index patient detected in Wuhan.',
    global: 'Unrecognized; international flights operating normally.',
  },
  {
    date: 'Dec 31, 2019',
    wuhan: 'Wuhan Municipal Health Commission reports pneumonia cluster to WHO.',
    global: 'WHO receives initial alert in China.',
  },
  {
    date: 'Jan 1, 2020',
    wuhan: 'Huanan market closed; local investigations widen.',
    global: 'WHO activates Incident Management Support Team.',
  },
  {
    date: 'Jan 9–12, 2020',
    wuhan: 'First confirmed death reported (Jan 9); genetic sequence shared (Jan 12).',
    global: 'Global labs begin developing PCR tests.',
  },
  {
    date: 'Jan 13, 2020',
    wuhan: 'Outbreak continues expanding locally.',
    global: 'Thailand confirms first recorded case outside China.',
  },
  {
    date: 'Jan 21, 2020',
    wuhan: 'Human-to-human transmission publicly confirmed.',
    global: 'First confirmed case identified in the United States.',
  },
  {
    date: 'Jan 23, 2020',
    wuhan: 'Wuhan (11 million people) locked down; transit suspended.',
    global: 'Airport screenings begin at major international hubs.',
  },
  {
    date: 'Jan 30, 2020',
    wuhan: 'Cases surge past 9,000+.',
    global: 'India reports first case; WHO declares PHEIC.',
  },
  {
    date: 'Feb 2, 2020',
    wuhan: 'First fatality outside China reported.',
    global: 'U.S. and allied nations restrict air travel from China.',
  },
  {
    date: 'Mar 11, 2020',
    wuhan: 'China nears zero new domestic cases by mid-March.',
    global: 'WHO formally declares COVID-19 a Pandemic.',
  },
  {
    date: 'Mar 24, 2020',
    wuhan: 'Wuhan lockdown continues (reopens April 8 after 76 days).',
    global: 'Borders sealed worldwide; India announces lockdown; 2020 Tokyo Olympics postponed.',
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

function TimelineRedactedRow({ row }) {
  const [revealed, setRevealed] = useState(false)

  return (
    <tr
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
      onClick={() => setRevealed((prev) => !prev)}
      className="border-t border-[#CBD2CF] cursor-pointer"
    >
      <td className="px-4 py-3.5 align-top font-mono text-xs font-semibold text-[#111514] whitespace-nowrap bg-[#FFFFFF] border-r border-[#CBD2CF]">
        {row.date}
      </td>
      <td colSpan={2} className="relative p-0 align-top">
        <div
          className={`grid grid-cols-1 md:grid-cols-2 transition-colors duration-300 ${
            revealed ? 'bg-[#F6EBD8]' : 'bg-[#FFFFFF]'
          }`}
        >
          <div className="px-4 py-3.5 font-mono text-xs leading-relaxed text-[#111514] md:border-r border-[#CBD2CF]">
            {row.wuhan}
          </div>
          <div className="px-4 py-3.5 font-mono text-xs leading-relaxed text-[#111514]">
            {row.global}
          </div>
        </div>

        {/* Dark Charcoal Reveal Bar (#111514) that wipes open on hover */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-[#111514] flex items-center justify-between px-4 transition-all duration-400 ease-out origin-right ${
            revealed
              ? 'opacity-0 scale-x-0 pointer-events-none'
              : 'opacity-100 scale-x-100'
          }`}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F2F4F3]/75">
            [ CLASSIFIED LOG // {row.date} &mdash; HOVER TO REVEAL ]
          </span>
          <span className="w-2 h-2 rounded-full bg-[#C9821E]" />
        </div>
      </td>
    </tr>
  )
}

export default function CovidDossierPage({ onBack, lenisRef }) {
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
    <div className="min-h-screen bg-[#F2F4F3] text-[#111514] font-sans">
      {/* Fixed Clinical Bio-Lab Top Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#F2F4F3]/95 backdrop-blur-md border-b border-[#CBD2CF]">
        <div className="w-full max-w-[1440px] mx-auto h-full px-6 md:px-10 flex items-center justify-between gap-4">
          {/* Left: ARCHIVE® + asterisk + [ BIO-ARCHIVE ] */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 font-display text-xl font-bold uppercase tracking-[0.06em] text-[#111514] cursor-pointer"
            >
              <span>X09</span>
              <GeometricAsterisk className="w-3.5 h-3.5" />
            </button>
            <span className="hidden sm:inline-flex items-center border border-[#C9821E] text-[#9E6312] rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
              [ BIO-ARCHIVE ]
            </span>
          </div>

          {/* Center: Stories, Cases (1px amber underline), Survival, Evidence */}
          <nav
            aria-label="Outbreak dossier navigation"
            className="hidden md:flex items-center text-sm font-medium text-[#111514]"
          >
            {NAV_ITEMS.map((item, idx) => (
              <span key={item.label} className="inline-flex items-center">
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    onBack()
                  }}
                  className={`cursor-pointer transition-colors hover:text-[#9E6312] ${
                    item.isActive
                      ? 'border-b border-[#C9821E] pb-0.5 text-[#111514]'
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
            className="border border-[#CBD2CF] hover:border-[#C9821E] hover:text-[#9E6312] px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#111514] transition-colors cursor-pointer"
          >
            <ScrambleLink href="#submit">+ Submit Case</ScrambleLink>
          </button>
        </div>
      </header>

      {/* Two-Column Dossier Layout */}
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-10 pt-24 pb-24 flex flex-col lg:flex-row items-start gap-10 lg:gap-14">
        {/* Left Sticky Metadata Column */}
        <aside className="w-full lg:w-72 shrink-0 lg:sticky lg:top-24 lg:border-r lg:border-[#CBD2CF] lg:pr-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#55615E] hover:text-[#9E6312] transition-colors mb-5 cursor-pointer"
          >
            &larr; Back to X09
          </button>

          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9E6312] pb-3 border-b border-[#CBD2CF]">
            <DecryptText text="[ DOSSIER FILE // ARC-008 ]" />
          </div>

          {/* Metadata Rows */}
          <dl className="divide-y divide-[#CBD2CF] text-[11px]">
            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#55615E]">
                YEAR
              </dt>
              <dd className="flex items-center gap-2 font-medium text-[#111514]">
                <span>2019&ndash;PRESENT</span>
                <span className="font-mono text-[10px] text-[#55615E]">
                  DEC &apos;19 &ndash; DEC &apos;26
                </span>
              </dd>
            </div>

            <div className="py-2.5 flex flex-col gap-1">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#55615E]">
                LOCATION
              </dt>
              <dd className="font-medium text-[#111514]">
                GLOBAL (FIRST CLUSTER: WUHAN, CHINA)
              </dd>
            </div>

            <div className="py-2.5 flex flex-col gap-1">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#55615E]">
                PATHOGEN
              </dt>
              <dd className="font-mono font-medium text-[#111514]">
                SARS-CoV-2 (BETA-CORONAVIRUS)
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#55615E]">
                STATUS
              </dt>
              <dd className="inline-flex items-center gap-1.5 rounded-full bg-[#C9821E]/15 border border-[#C9821E]/40 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9E6312]">
                <span>&#9650;</span>
                <span>ONGOING</span>
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#55615E]">
                CONFIRMED CASES
              </dt>
              <dd className="font-mono font-medium text-[#111514]">
                ~779.7 MILLION
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#55615E]">
                REPORTED DEATHS
              </dt>
              <dd className="font-mono font-medium text-[#111514]">
                ~7.1 MILLION
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#55615E]">
                EST. EXCESS DEATHS
              </dt>
              <dd className="font-mono font-medium text-[#111514]">
                18.5M &ndash; 35.2M
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#55615E]">
                CATEGORY
              </dt>
              <dd className="font-mono font-medium text-[#111514]">
                [ GLOBAL / MODERN ]
              </dd>
            </div>

            <div className="py-2.5 flex flex-col gap-1">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#55615E]">
                FILE TYPE
              </dt>
              <dd className="font-medium text-[#111514]">
                WHO EMERGENCY RECORD / EPIDEMIOLOGICAL ARCHIVE
              </dd>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="font-mono uppercase tracking-[0.12em] text-[#55615E]">
                READING TIME
              </dt>
              <dd className="font-mono font-medium text-[#111514]">
                ~12 MIN READ
              </dd>
            </div>
          </dl>

          {/* Scroll-Linked Chapter Index */}
          <div className="mt-6 pt-5 border-t border-[#CBD2CF]">
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#55615E] mb-3">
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
                          ? 'border-l-2 border-[#C9821E] font-bold text-[#111514]'
                          : 'border-l-2 border-transparent text-[#55615E] hover:text-[#111514]'
                      }`}
                    >
                      <span>{ch.label}</span>
                      {ch.hasWave && (
                        <span className="inline-flex items-end gap-[2px] h-2.5 text-[#C9821E]">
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
          <div className="mt-8 pt-4 border-t border-[#CBD2CF]">
            <span className="inline-block border border-[#CBD2CF] bg-[#FFFFFF] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#111514]">
              [ UNIT / X09 ]
            </span>
          </div>
        </aside>

        {/* Main Reading Column */}
        <article className="flex-1 max-w-3xl mx-auto w-full">
          {/* Micro-label */}
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#55615E] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#C9821E]" />
            <span>CASE DOSSIER 008 // GLOBAL OUTBREAK RECORD</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-[#111514]">
            COVID-19: THE 90 DAYS THAT STOPPED THE WORLD
          </h1>

          {/* Subheadline */}
          <p
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="mt-5 text-xl sm:text-2xl italic leading-snug text-[#111514]/85"
          >
            &ldquo;In less than three months, an unexplained cluster of pneumonia cases in a single city silenced global aviation, emptied capital streets, and altered modern history.&rdquo;
          </p>

          {/* Hero Case Photo */}
          <figure className="mt-8 mb-12 bg-[#FFFFFF] p-2.5 border border-[#CBD2CF] shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1584483766114-2cea6facdf57?auto=format&fit=crop&w=1200&q=80"
              alt="Empty city street during global COVID-19 lockdown"
              className="w-full h-auto max-h-[460px] object-cover grayscale contrast-115"
            />
            <figcaption className="mt-2.5 px-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#55615E]">
              <span>FIG 01 // GLOBAL LOCKDOWN &amp; EMPTY TRANSIT CORRIDOR</span>
              <span>MARCH 2020</span>
            </figcaption>
          </figure>

          {/* Body Chapters */}
          <div
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="space-y-12 text-lg sm:text-[19px] leading-[1.75] text-[#111514]/90"
          >
            <section id="chapter-01" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#9E6312] mb-3">
                01 / THE FIRST ALERT (DECEMBER 2019)
              </h2>
              <p>
                In the final weeks of 2019, hospitals in Wuhan, a major transport and industrial hub of 11 million people in China&rsquo;s Hubei Province, began admitting patients with a severe, unexplained viral pneumonia. The symptoms&mdash;persistent fever, dry cough, acute fatigue, and worsening shortness of breath&mdash;did not respond to standard antibiotics or seasonal flu treatments. By December 31, 2019, the Wuhan Municipal Health Commission officially notified the World Health Organization (WHO) Country Office in China of a cluster of pneumonia cases of unknown cause, many initially traced to the Huanan Seafood Wholesale Market. On January 1, 2020, the WHO set up its Incident Management Support Team across headquarters, regional, and country offices, placing the organization on an emergency footing before most of the world had even read a single headline about the outbreak.
              </p>
            </section>

            <section id="chapter-02" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#9E6312] mb-3">
                02 / GENOMIC SEQUENCING &amp; SILENT SPREAD (JANUARY 2020)
              </h2>
              <p>
                Chinese researchers isolated the pathogen as a novel coronavirus&mdash;later named SARS-CoV-2&mdash;and on January 12, 2020, publicly shared its complete genetic sequence. That rapid disclosure allowed laboratories across the globe to design PCR diagnostic tests within days. Yet the virus was already traveling ahead of surveillance: on January 13, Thailand confirmed the first recorded case outside China, followed shortly by Japan, South Korea, and the United States (January 21). On that same day, public confirmation of human-to-human transmission removed any remaining doubt about containment. On January 23, Chinese authorities imposed an unprecedented lockdown on Wuhan, suspending flights, high-speed rail, buses, and subways&mdash;soon expanding restrictions across most of Hubei Province. By January 30, India confirmed its first case in Kerala, and the WHO declared a Public Health Emergency of International Concern (PHEIC), its highest level of alarm, with more than 9,800 confirmed cases globally.
              </p>

              <figure className="mt-8 bg-[#FFFFFF] p-2.5 border border-[#CBD2CF] shadow-sm">
                <img
                  src="/images/covid-virus.jpg"
                  alt="SARS-CoV-2 coronavirus ultrastructural morphology illustration"
                  className="w-full h-auto max-h-[420px] object-cover"
                />
                <figcaption className="mt-2.5 px-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#55615E]">
                  <span>FIG 02 // SARS-CoV-2 SPIKE PROTEIN STRUCTURE</span>
                  <span>GENOMIC RELEASE JAN 2020</span>
                </figcaption>
              </figure>
            </section>

            <section id="chapter-03" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#9E6312] mb-3">
                03 / THE GLOBAL SHUTDOWN (FEBRUARY &ndash; MARCH 2020)
              </h2>
              <p>
                Throughout February 2020, asymptomatic and pre-symptomatic transmission quietly outpaced airport temperature screenings. Sustained local outbreaks accelerated across northern Italy, Iran, and South Korea, forcing hospitals in Lombardy to triage patients inside converted hallways and tents. On March 11, 2020, citing alarming levels of spread, severity, and inaction, the WHO formally characterized COVID-19 as a global pandemic. What followed over the next three weeks was unmatched in modern peacetime: governments closed international borders, grounded commercial airline fleets, shuttered schools and workplaces, and ordered billions of residents to stay indoors. India implemented one of the world&rsquo;s largest nationwide lockdowns on March 24&ndash;25, 2020, with just hours of notice. Major global gatherings&mdash;including the 2020 Tokyo Olympics&mdash;were postponed. By April 2, 2020, confirmed global cases crossed one million.
              </p>

              <figure className="mt-8 bg-[#FFFFFF] p-2.5 border border-[#CBD2CF] shadow-sm">
                <img
                  src="/images/covid-headlines.jpg"
                  alt="Collage of global newspaper headlines covering the COVID-19 state of emergency"
                  className="w-full h-auto max-h-[420px] object-cover"
                />
                <figcaption className="mt-2.5 px-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#55615E]">
                  <span>FIG 03 // GLOBAL PRESS DISPATCHES</span>
                  <span>PANDEMIC DECLARATION MAR 2020</span>
                </figcaption>
              </figure>
            </section>

            <section id="chapter-04" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#9E6312] mb-3">
                04 / MAJOR VARIANTS &amp; THE SECOND WAVE (2020&ndash;2022)
              </h2>
              <p>
                As the virus circulated through hundreds of millions of hosts, mutations produced distinct waves that repeatedly tested healthcare systems. The Alpha (B.1.1.7) variant emerged in the UK in late 2020 with higher transmissibility, followed by Beta and Gamma. In early-to-mid 2021, the Delta (B.1.617.2) variant&mdash;first identified in India&mdash;triggered a devastating global surge marked by severe oxygen shortages, overwhelmed crematoriums, and critical hospital bed deficits across major Indian cities and rural districts. In late November 2021, Omicron (B.1.1.529) appeared in southern Africa, carrying dozens of spike-protein mutations that made it dramatically more transmissible than previous strains and drove record single-day case counts worldwide, though widespread prior immunity and vaccination reduced per-case severity.
              </p>
            </section>

            <section id="chapter-05" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#9E6312] mb-3">
                05 / THE VACCINE RACE &amp; GLOBAL DISPARITY (2020&ndash;2023)
              </h2>
              <p>
                Rarely in history had science moved with such urgency. On March 18, 2020, the WHO launched the international Solidarity Trial to evaluate potential treatments, while universities, biotech startups, and pharmaceutical giants pursued multiple vaccine platforms simultaneously. By December 2020, the first emergency-use vaccines&mdash;including breakthrough mRNA vaccines (Pfizer-BioNTech, Moderna), viral-vector shots (AstraZeneca / Covishield, Johnson &amp; Johnson), and inactivated-virus vaccines (Covaxin, Sinovac)&mdash;began rolling out to frontline workers. Over the next two years, billions of doses were administered globally, saving millions of lives. Yet the rollout also exposed sharp inequality: wealthy nations pre-ordered multiple boosters while many low-income regions struggled to receive initial doses.
              </p>
            </section>

            <section id="chapter-06" className="scroll-mt-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#9E6312] mb-3">
                06 / ECONOMIC, SOCIAL &amp; LONG-TERM FALLOUT (2020&ndash;PRESENT)
              </h2>
              <p>
                Beyond the biological toll, COVID-19 reshaped modern society. Global supply chains fractured, oil futures briefly turned negative in April 2020, and U.S. unemployment spiked to 14.7% in May 2020. Remote work, digital payments, and online schooling shifted overnight from niche conveniences to daily infrastructure. Meanwhile, millions of survivors began reporting persistent symptoms known as Long COVID&mdash;chronic fatigue, cognitive fog, respiratory weakness, and cardiovascular complications lasting months or years after initial infection. On May 5, 2023, the WHO formally ended the Public Health Emergency of International Concern status after three years, three months, and five days. Yet SARS-CoV-2 never vanished: transitioning into an endemic seasonal pathogen, it continues to leave a permanent mark on global public health&mdash;with roughly 779.7 million confirmed cases, over 7.1 million officially reported deaths, and excess-mortality estimates ranging between 18.5 and 35.2 million lives lost.
              </p>

              <figure className="mt-8 bg-[#FFFFFF] p-2.5 border border-[#CBD2CF] shadow-sm">
                <img
                  src="/images/covid-economy.webp"
                  alt="Global economic contraction chart showing 4.3 percent decline in 2020"
                  className="w-full h-auto max-h-[520px] object-contain bg-[#FFFFFF]"
                />
                <figcaption className="mt-2.5 px-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#55615E]">
                  <span>FIG 04 // GLOBAL GDP CONTRACTION (-4.3%)</span>
                  <span>WORLD BANK DATA // 2020</span>
                </figcaption>
              </figure>
            </section>

            {/* 07 / FIRST 90 DAYS — INTERACTIVE REDACTED TIMELINE */}
            <section id="chapter-07" className="scroll-mt-24">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#9E6312]">
                  07 / FIRST 90 DAYS &mdash; INTERACTIVE REDACTED TIMELINE
                </h2>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#55615E]">
                  HOVER ROWS TO DECLASSIFY
                </span>
              </div>

              <div className="border border-[#CBD2CF] bg-[#FFFFFF] overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F2F4F3] border-b border-[#CBD2CF] font-mono text-[10px] uppercase tracking-[0.14em] text-[#55615E]">
                      <th className="px-4 py-3 border-r border-[#CBD2CF] w-36">
                        Date
                      </th>
                      <th className="px-4 py-3 border-r border-[#CBD2CF]">
                        Local / Wuhan Alert
                      </th>
                      <th className="px-4 py-3">
                        Global Spread &amp; Shutdown
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {TIMELINE_ROWS.map((row) => (
                      <TimelineRedactedRow key={row.date} row={row} />
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 08 / AUDIO DISPATCH */}
            <section
              id="chapter-08"
              className="scroll-mt-24 pt-6 border-t border-[#CBD2CF]"
            >
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#9E6312] mb-4">
                08 / AUDIO DISPATCH
              </h2>

              <div className="border border-[#CBD2CF] bg-[#FFFFFF] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? 'Pause audio dispatch' : 'Play audio dispatch'}
                    className="w-10 h-10 rounded-full bg-[#111514] text-[#F2F4F3] flex items-center justify-center shrink-0 hover:bg-[#C9821E] transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    )}
                  </button>

                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#111514]">
                      06 / EMPTY TERMINAL &amp; DISTANT PA &mdash; MARCH 2020
                    </p>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#55615E] mt-0.5">
                      [ TAPE #031 // GLOBAL AVIATION ]
                    </span>
                  </div>
                </div>

                {/* Minimalist Hazard-Amber Vertical-Bar Waveform */}
                <div
                  className="flex items-end gap-1 h-7 self-end sm:self-center"
                  aria-hidden="true"
                >
                  {AUDIO_BARS.map((height, idx) => (
                    <span
                      key={idx}
                      className={`w-[2px] bg-[#C9821E] rounded-full ${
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
