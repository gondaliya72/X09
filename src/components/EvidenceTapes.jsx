import { useState } from 'react'
import { Play, Pause, Disc3 } from 'lucide-react'

const COMPACT_TAPES = [
  {
    id: 'tape-018',
    title: 'TAPE #018: BHANGARH VILLAGE INTERVIEW',
    meta: 'FIELD INTERVIEW • ALWAR DISTRICT',
    duration: '04:19',
  },
  {
    id: 'tape-006',
    title: 'TAPE #006: 1989 POLICE DISPATCH AUDIO',
    meta: 'VHF ARCHIVE • CALCUTTA SECTOR',
    duration: '02:54',
  },
  {
    id: 'tape-071',
    title: 'TAPE #071: SURVIVOR ORAL TESTIMONY',
    meta: 'ORAL HISTORY • PUCALLPA HOSPITAL',
    duration: '06:08',
  },
]

export default function EvidenceTapes() {
  const [playingId, setPlayingId] = useState(null)

  const togglePlay = (id) => {
    setPlayingId((current) => (current === id ? null : id))
  }

  const isMainPlaying = playingId === 'tape-104'

  return (
    <section
      id="evidence-tapes"
      className="max-w-[1440px] mx-auto px-6 md:pl-[72px] md:pr-10 py-16 lg:py-24"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-10 border-b border-hairline">
        <div>
          <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-accent mb-2">
            04 / EVIDENCE TAPES &amp; ORAL HISTORY ARCHIVE
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-primary">
            INTERACTIVE AUDIO
          </h2>
        </div>
        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
          DECLASSIFIED MAGNETIC REELS
        </span>
      </div>

      {/* 2-Column Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Large Dark Steel Cassette Tape Player Card */}
        <div className="lg:col-span-6 bg-surface/90 backdrop-blur-md border border-hairline rounded-2xl p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-muted mb-6">
              <span>CASSETTE DECK // UNIT 04</span>
              <span className={isMainPlaying ? 'text-evidence' : 'text-accent'}>
                {isMainPlaying ? '● PLAYING' : 'STANDBY'}
              </span>
            </div>

            {/* Cassette Window Graphic */}
            <div className="rounded-xl bg-canvas border border-hairline p-6 sm:p-8 flex flex-col items-center justify-center gap-6">
              <div className="w-full flex items-center justify-between px-4 sm:px-8">
                <Disc3
                  className={`w-12 h-12 text-accent/80 ${
                    isMainPlaying ? 'animate-spin' : ''
                  }`}
                  style={{ animationDuration: '3s' }}
                />
                <div className="flex-1 mx-4 h-8 rounded bg-surface border border-hairline flex items-center justify-center gap-1.5 px-3">
                  <span className="h-1 flex-1 rounded-full bg-white/10 overflow-hidden">
                    <span
                      className={`block h-full bg-accent transition-all duration-500 ${
                        isMainPlaying ? 'w-3/4' : 'w-1/3'
                      }`}
                    />
                  </span>
                </div>
                <Disc3
                  className={`w-12 h-12 text-accent/80 ${
                    isMainPlaying ? 'animate-spin' : ''
                  }`}
                  style={{ animationDuration: '3s' }}
                />
              </div>

              <div className="w-full flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.16em] text-muted pt-2 border-t border-hairline">
                <span>TYPE II CHROME • 60 MIN</span>
                <span className="text-primary tabular-nums">3:42</span>
              </div>
            </div>
          </div>

          {/* Bottom Controls */}
          <div className="mt-8 pt-6 border-t border-hairline flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => togglePlay('tape-104')}
                aria-label={
                  isMainPlaying
                    ? 'Pause evidence tape #104'
                    : 'Play evidence tape #104'
                }
                className="w-14 h-14 rounded-full bg-accent text-canvas flex items-center justify-center shrink-0 hover:scale-105 transition-transform"
              >
                {isMainPlaying ? (
                  <Pause className="w-5 h-5 fill-current" />
                ) : (
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                )}
              </button>
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-primary">
                  LISTEN TO EVIDENCE TAPE #104
                </h3>
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted mt-1">
                  RECOVERED FIELD CASSETTE &bull; 3:42
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: 3 Stacked Compact Audio Rows */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-4">
          {COMPACT_TAPES.map((tape) => {
            const isPlaying = playingId === tape.id
            return (
              <div
                key={tape.id}
                className={`flex-1 bg-surface/90 backdrop-blur-md border rounded-2xl p-6 flex items-center justify-between gap-5 transition-colors ${
                  isPlaying
                    ? 'border-accent/60'
                    : 'border-hairline hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                  <button
                    type="button"
                    onClick={() => togglePlay(tape.id)}
                    aria-label={isPlaying ? `Pause ${tape.title}` : `Play ${tape.title}`}
                    className="w-12 h-12 rounded-full bg-accent text-canvas flex items-center justify-center shrink-0 hover:scale-105 transition-transform"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    )}
                  </button>

                  <div className="min-w-0">
                    <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-tight text-primary truncate">
                      {tape.title}
                    </h3>
                    <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-muted mt-1">
                      {tape.meta}
                    </span>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <span className="block text-xs font-semibold tabular-nums text-primary">
                    {tape.duration}
                  </span>
                  <span
                    className={`block text-[10px] font-medium uppercase tracking-[0.14em] mt-0.5 ${
                      isPlaying ? 'text-evidence' : 'text-accent'
                    }`}
                  >
                    {isPlaying ? 'ACTIVE' : 'AUDIO'}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
