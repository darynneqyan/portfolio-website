import { motion, useTransform, type MotionValue } from "motion/react"
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion"

import w640 from "@/assets/backdrop/winter-forest-640.jpg"
import w960 from "@/assets/backdrop/winter-forest-960.jpg"
import w1280 from "@/assets/backdrop/winter-forest-1280.jpg"
import w1600 from "@/assets/backdrop/winter-forest-1600.jpg"

const srcSet = `${w640} 640w, ${w960} 960w, ${w1280} 1280w, ${w1600} 1600w`

interface BackdropProps {
  px: MotionValue<number>
  py: MotionValue<number>
}

/** Full-bleed winter photo with pointer parallax + slow Ken-Burns drift. */
export function Backdrop({ px, py }: BackdropProps) {
  const reduced = usePrefersReducedMotion()
  // Backdrop drifts gently opposite the pointer.
  const x = useTransform(px, [-1, 1], [14, -14])
  const y = useTransform(py, [-1, 1], [10, -10])

  return (
    <motion.div
      aria-hidden={false}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={reduced ? undefined : { x, y, scale: 1.06 }}
    >
      <img
        src={w1280}
        srcSet={srcSet}
        sizes="100vw"
        alt="A lone figure walking a snow-covered forest path between frost-laden birch trees under a bright winter sun."
        fetchPriority="high"
        decoding="async"
        className="h-full w-full object-cover"
        style={
          reduced
            ? { transform: "scale(1.04)" }
            : { animation: "ken-burns 32s ease-in-out infinite alternate" }
        }
      />
    </motion.div>
  )
}
