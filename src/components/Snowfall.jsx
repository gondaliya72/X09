import { useEffect, useRef } from 'react'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

export default function Snowfall() {
  const canvasRef = useRef(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId = null
    let width = window.innerWidth
    let height = window.innerHeight

    const createFlake = (randomY = true) => {
      const isCoolGrey = Math.random() > 0.55
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -4,
        radius: 0.8 + Math.random() * 1.7,
        speedY: 0.35 + Math.random() * 0.65,
        swayAmp: 0.25 + Math.random() * 0.45,
        swayFreq: 0.008 + Math.random() * 0.012,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.15 + Math.random() * 0.4,
        rgb: isCoolGrey ? '205, 214, 224' : '245, 242, 238',
      }
    }

    const getFlakeCount = () => (window.innerWidth < 768 ? 35 : 65)

    let flakes = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const targetCount = getFlakeCount()
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => createFlake(true))
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) flakes.push(createFlake(true))
      } else if (flakes.length > targetCount) {
        flakes = flakes.slice(0, targetCount)
      }
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    let tick = 0
    const render = () => {
      tick += 1
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i]
        f.y += f.speedY
        f.x += Math.sin(tick * f.swayFreq + f.phase) * f.swayAmp

        if (f.y > height + 4) {
          f.y = -4
          f.x = Math.random() * width
        }
        if (f.x > width + 4) {
          f.x = -4
        } else if (f.x < -4) {
          f.x = width + 4
        }

        ctx.beginPath()
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${f.rgb}, ${f.opacity})`
        ctx.fill()
      }

      animationFrameId = window.requestAnimationFrame(render)
    }

    animationFrameId = window.requestAnimationFrame(render)

    return () => {
      window.removeEventListener('resize', resize)
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId)
      }
    }
  }, [prefersReducedMotion])

  if (prefersReducedMotion) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 w-full h-full"
    />
  )
}
