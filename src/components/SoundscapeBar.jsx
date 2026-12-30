const WAVEFORM_BARS = [
  { height: '42%', delay: '0ms' },
  { height: '78%', delay: '120ms' },
  { height: '55%', delay: '240ms' },
  { height: '96%', delay: '80ms' },
  { height: '64%', delay: '320ms' },
  { height: '88%', delay: '180ms' },
  { height: '48%', delay: '400ms' },
  { height: '92%', delay: '60ms' },
  { height: '70%', delay: '260ms' },
  { height: '52%', delay: '140ms' },
  { height: '84%', delay: '360ms' },
  { height: '60%', delay: '200ms' },
  { height: '40%', delay: '300ms' },
]

export default function SoundscapeBar() {
  const progress = 72
  const radius = 19
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (progress / 100) * circumference

  return (
    <section
      aria-label="Soundscape progress"
      className="w-full px-6 md:pl-[72px] md:pr-10 py-10"
    >
      <div className="max-w-5xl mx-auto rounded-2xl bg-surface/85 backdrop-blur-md border border-hairline px-6 py-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
        {/* Left: Circular forensic cyan progress indicator + SOUNDSCAPE LOADED */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="relative w-12 h-12 flex items-center justify-center">
            <svg
              className="w-12 h-12 -rotate-90"
              viewBox="0 0 48 48"
              aria-hidden="true"
            >
              <circle
                cx="24"
                cy="24"
                r={radius}
                fill="none"
                stroke="rgba(255, 255, 255, 0.08)"
                strokeWidth="2.5"
              />
              <circle
                cx="24"
                cy="24"
                r={radius}
                fill="none"
                stroke="#5BA4CF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
              />
            </svg>
            <span className="absolute text-[11px] font-semibold text-primary tabular-nums">
              {progress}%
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
              SOUNDSCAPE LOADED
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted mt-0.5">
              BINAURAL FIELD STREAM
            </span>
          </div>
        </div>

        {/* Center: Chapter label + horizontal scrub bar */}
        <div className="w-full md:flex-1 md:max-w-md flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-4">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-primary/90">
              CHAPTER 01 / 04 &mdash; DELHI, 2018
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted tabular-nums">
              03:14 / 04:28
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            className="relative w-full h-1.5 rounded-full bg-white/10 overflow-hidden"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-accent via-accent to-primary relative"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Right: Animated forensic cyan vertical bar waveform */}
        <div
          className="flex items-end gap-1 h-8 shrink-0 self-end md:self-center"
          aria-hidden="true"
        >
          {WAVEFORM_BARS.map((bar, idx) => (
            <span
              key={idx}
              className="wave-bar w-[3px] rounded-full bg-accent"
              style={{
                height: bar.height,
                animationDelay: bar.delay,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
