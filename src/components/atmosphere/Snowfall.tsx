import { useEffect, useRef } from "react"
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion"

interface Flake {
  x: number
  y: number
  r: number
  speed: number
  sway: number
  phase: number
  opacity: number
}

/** Lightweight canvas snowfall. Renders nothing under reduced-motion. */
export function Snowfall({ density = 0.00008 }: { density?: number }) {
  const reduced = usePrefersReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    if (reduced) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let raf = 0
    let flakes: Flake[] = []
    let w = 0
    let h = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const seed = () => {
      const count = Math.round(w * h * density)
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.8 + Math.random() * 2.4,
        speed: 12 + Math.random() * 34,
        sway: 6 + Math.random() * 22,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.25 + Math.random() * 0.6,
      }))
    }

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
    }
    resize()
    window.addEventListener("resize", resize)

    let last = 0
    const tick = (t: number) => {
      const dt = last ? Math.min((t - last) / 1000, 0.05) : 0.016
      last = t
      ctx.clearRect(0, 0, w, h)
      for (const f of flakes) {
        f.y += f.speed * dt
        f.phase += dt * 0.8
        const drift = Math.sin(f.phase) * f.sway * dt
        f.x += drift
        if (f.y - f.r > h) {
          f.y = -f.r
          f.x = Math.random() * w
        }
        if (f.x < -10) f.x = w + 10
        else if (f.x > w + 10) f.x = -10
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(247, 251, 255, ${f.opacity})`
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
    }
  }, [reduced, density])

  if (reduced) return null
  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{ mixBlendMode: "screen" }}
    />
  )
}
