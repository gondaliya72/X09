import { useState } from 'react'
import MagneticButton from './MagneticButton'

const FOOTER_LINKS = [
  { label: 'STORIES', href: '#stories' },
  { label: 'CASES', href: '#cases' },
  { label: 'LIFE & SURVIVAL', href: '#master-index' },
  { label: 'ABOUT', href: '#spotlight' },
]

const GLOW_WAVEFORM_BARS = [
  { height: '28%', delay: '0ms' },
  { height: '54%', delay: '140ms' },
  { height: '38%', delay: '280ms' },
  { height: '82%', delay: '90ms' },
  { height: '62%', delay: '220ms' },
  { height: '96%', delay: '40ms' },
  { height: '48%', delay: '340ms' },
  { height: '88%', delay: '160ms' },
  { height: '68%', delay: '300ms' },
  { height: '100%', delay: '110ms' },
  { height: '58%', delay: '240ms' },
  { height: '76%', delay: '60ms' },
  { height: '44%', delay: '360ms' },
  { height: '84%', delay: '180ms' },
  { height: '52%', delay: '260ms' },
  { height: '34%', delay: '120ms' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="max-w-[1440px] mx-auto px-6 md:pl-[72px] md:pr-10 pt-12 pb-10">
      {/* Rounded Dark Glass Container */}
      <div className="bg-surface/85 backdrop-blur-md border border-hairline rounded-2xl p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
        {/* Left: Dispatch Heading + Email Form */}
        <div className="w-full lg:max-w-xl">
          <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-accent mb-3">
            WEEKLY DOSSIER DISPATCH
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase leading-[1.04] tracking-tight text-primary">
            SUNDAY DISPATCH &mdash; GET ONE TRUE STORY WEEKLY
          </h2>

          <form
            onSubmit={handleSubmit}
            className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (subscribed) setSubscribed(false)
              }}
              placeholder="Enter your email"
              aria-label="Enter your email"
              className="flex-1 bg-[#0C1118]/90 border border-hairline rounded-full px-5 py-3.5 text-sm text-primary placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
            />
            <MagneticButton radius={30}>
              <button
                type="submit"
                className="w-full sm:w-auto rounded-full bg-accent text-canvas px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] hover:brightness-110 transition-all shrink-0"
              >
                {subscribed ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}
              </button>
            </MagneticButton>
          </form>
        </div>

        {/* Right: Glowing Forensic Cyan Vertical Audio Waveform Graphic */}
        <div
          className="w-full lg:w-auto flex items-center justify-start lg:justify-end"
          aria-hidden="true"
        >
          <div className="relative flex items-end gap-1.5 h-24 px-6 py-4 rounded-2xl bg-[#0C1118]/65 border border-hairline shadow-[0_0_40px_rgba(91,164,207,0.14)]">
            {GLOW_WAVEFORM_BARS.map((bar, idx) => (
              <span
                key={idx}
                className="wave-bar w-1 rounded-full bg-accent shadow-[0_0_12px_rgba(91,164,207,0.55)]"
                style={{
                  height: bar.height,
                  animationDelay: bar.delay,
                  animationDuration: '1.6s',
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Centered Row of Links */}
      <nav
        aria-label="Footer navigation"
        className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10"
      >
        {FOOTER_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="link-underline text-[11px] font-medium uppercase tracking-[0.18em] text-muted hover:text-accent transition-colors"
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Bottom Bar */}
      <div className="mt-10 pt-6 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
        <a
          href="#top"
          className="link-underline text-primary hover:text-accent transition-colors"
        >
          &larr; ARCHIVE
        </a>
        <span>&copy; ARCHIVE. ALL RIGHTS RESERVED.</span>
      </div>
    </footer>
  )
}
