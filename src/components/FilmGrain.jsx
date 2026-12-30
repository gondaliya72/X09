export default function FilmGrain() {
  return (
    <svg
      aria-hidden="true"
      className="fixed inset-0 z-[80] w-full h-full pointer-events-none opacity-[0.04]"
    >
      <filter id="archive-film-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves="3"
          stitchTiles="stitch"
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#archive-film-grain)" />
    </svg>
  )
}
