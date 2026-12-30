import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

const LOWER_CHARS = 'abcdefghijklmnopqrstuvwxyz'
const UPPER_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const EXPAND_EASE = [0.22, 1, 0.36, 1]

export default function FeaturedCaseRow({
  leftText,
  rightText = '',
  image = null,
  href = '#cases',
  isAction = false,
  onNavigate = null,
}) {
  const fullTitle = rightText ? `${leftText} ${rightText}` : leftText
  const [displayTitle, setDisplayTitle] = useState(fullTitle)
  const [isHovered, setIsHovered] = useState(false)
  const [mosaicActive, setMosaicActive] = useState(false)

  const scrambleRafRef = useRef(null)
  const mosaicRafRef = useRef(null)
  const canvasRef = useRef(null)
  const imgObjRef = useRef(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  // Preload image for crisp canvas mosaic downscale/upscale
  useEffect(() => {
    if (!image) return
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = image
    img.onload = () => {
      imgObjRef.current = img
    }
  }, [image])

  useEffect(() => {
    setDisplayTitle(fullTitle)
    return () => {
      if (scrambleRafRef.current) cancelAnimationFrame(scrambleRafRef.current)
      if (mosaicRafRef.current) cancelAnimationFrame(mosaicRafRef.current)
    }
  }, [fullTitle])

  const runScramble = () => {
    if (prefersReducedMotion) return
    if (scrambleRafRef.current) cancelAnimationFrame(scrambleRafRef.current)

    const startTime = performance.now()
    const duration = 400
    let lastTick = 0
    const len = fullTitle.length

    const step = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)

      if (now - lastTick >= 40 || progress >= 1) {
        lastTick = now
        const settled = Math.floor(progress * len)
        let next = ''
        for (let i = 0; i < len; i++) {
          const ch = fullTitle[i]
          if (ch === ' ') {
            next += ' '
          } else if (i < settled) {
            next += ch
          } else {
            const pool = ch >= 'A' && ch <= 'Z' ? UPPER_CHARS : LOWER_CHARS
            next += pool[Math.floor(Math.random() * pool.length)]
          }
        }
        setDisplayTitle(next)
      }

      if (progress < 1) {
        scrambleRafRef.current = requestAnimationFrame(step)
      } else {
        setDisplayTitle(fullTitle)
      }
    }

    scrambleRafRef.current = requestAnimationFrame(step)
  }

  const runMosaicReveal = () => {
    if (prefersReducedMotion || !image || !canvasRef.current) return
    if (mosaicRafRef.current) cancelAnimationFrame(mosaicRafRef.current)

    setMosaicActive(true)
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const w = 168
    const h = 96
    canvas.width = w
    canvas.height = h

    const startTime = performance.now()
    const duration = 320

    const drawStep = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const img = imgObjRef.current

      // Progressively increase pixel resolution from chunky blocks (6px) to sharp
      const blockScale = Math.max(1, Math.round(16 * (1 - progress) + 1))
      const sw = Math.max(4, Math.floor(w / blockScale))
      const sh = Math.max(3, Math.floor(h / blockScale))

      ctx.clearRect(0, 0, w, h)
      ctx.imageSmoothingEnabled = false

      if (img && img.complete && img.naturalWidth > 0) {
        ctx.drawImage(img, 0, 0, sw, sh)
        ctx.drawImage(canvas, 0, 0, sw, sh, 0, 0, w, h)
      } else {
        // Clean monochrome pixel grid fallback while image loads
        const cell = Math.max(6, blockScale * 2)
        for (let y = 0; y < h; y += cell) {
          for (let x = 0; x < w; x += cell) {
            const shade = ((x * 7 + y * 13) % 60) + 15
            ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade})`
            ctx.fillRect(x, y, cell, cell)
          }
        }
      }

      if (progress < 1) {
        mosaicRafRef.current = requestAnimationFrame(drawStep)
      } else {
        setMosaicActive(false)
      }
    }

    mosaicRafRef.current = requestAnimationFrame(drawStep)
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
    runScramble()
    runMosaicReveal()
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
  }

  // Split displayTitle back into left & right segments for inline thumbnail placement
  const splitIndex = rightText ? leftText.length : fullTitle.length
  const displayLeft = displayTitle.slice(0, splitIndex)
  const displayRight = rightText ? displayTitle.slice(splitIndex + 1) : ''

  return (
    <a
      href={href}
      onClick={(e) => {
        if (onNavigate && href.startsWith('/case/')) {
          e.preventDefault()
          onNavigate(href)
        }
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group block w-full border-b border-[#2A2020] py-6 sm:py-8 cursor-pointer"
    >
      <div
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        className="w-full flex items-center justify-center text-center text-[clamp(3rem,7vw,6.5rem)] leading-none tracking-[-0.03em] text-[#F5F2EE] select-none"
      >
        <span className="whitespace-nowrap">{displayLeft}</span>

        {/* Inline Expanding Thumbnail Container (for rows with image) */}
        {!isAction && image && (
          <motion.span
            initial={false}
            animate={
              isHovered
                ? {
                  width: 168,
                  height: 96,
                  opacity: 1,
                  marginLeft: 20,
                  marginRight: 20,
                }
                : {
                  width: 1,
                  height: 96,
                  opacity: 0,
                  marginLeft: 0,
                  marginRight: 0,
                }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.45, ease: EXPAND_EASE }
            }
            className="relative inline-block overflow-hidden bg-[#0B0B0D] align-middle shrink-0 will-change-[width,opacity,margin]"
          >
            <img
              src={image}
              alt={fullTitle}
              className="w-full h-full object-cover"
            />
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className={`absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-150 ${mosaicActive ? 'opacity-100' : 'opacity-0'
                }`}
            />
          </motion.span>
        )}

        {rightText && <span className="whitespace-nowrap">{displayRight}</span>}
      </div>
    </a>
  )
}
