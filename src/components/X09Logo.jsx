export default function X09Logo({ className = 'h-6 w-auto' }) {
  return (
    <svg
      viewBox="0 0 118 44"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="X09"
      role="img"
      className={className}
    >
      {/* X */}
      <polygon points="0,0 10,0 34,44 24,44" />
      <polygon points="24,0 34,0 20,22 13,22" />
      <polygon points="14,22 21,22 10,44 0,44" />

      {/* 0 (modular K72-style split vertices) */}
      <polygon points="42,0 67,0 67,9 51,9 51,35 42,35" />
      <polygon points="67,9 76,9 76,44 42,44 42,35 67,35" />

      {/* 9 (modular K72-style split vertices) */}
      <polygon points="84,0 109,0 109,9 93,9 93,18 109,18 109,26 84,26" />
      <polygon points="109,9 118,9 118,44 84,44 84,35 109,35" />
    </svg>
  )
}
