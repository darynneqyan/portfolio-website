import { useEffect } from "react"
import { useMotionValue, useSpring, type MotionValue } from "motion/react"

interface Parallax {
  /** -1..1 normalized pointer offset from center, smoothed. */
  x: MotionValue<number>
  y: MotionValue<number>
}

/**
 * Tracks the pointer across the window and returns smoothed -1..1 values.
 * Disabled (held at 0) when `enabled` is false (e.g. reduced motion / touch).
 */
export function useParallax(enabled = true): Parallax {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 60, damping: 18, mass: 0.6 })
  const y = useSpring(rawY, { stiffness: 60, damping: 18, mass: 0.6 })

  useEffect(() => {
    if (!enabled) {
      rawX.set(0)
      rawY.set(0)
      return
    }
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = (e.clientY / window.innerHeight) * 2 - 1
      rawX.set(nx)
      rawY.set(ny)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [enabled, rawX, rawY])

  return { x, y }
}
