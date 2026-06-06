import { type CSSProperties } from "react"
import { motion, useTransform, type MotionValue } from "motion/react"
import { PORTALS } from "@/lib/portals"
import { Portal } from "./Portal"
import { useMediaQuery } from "@/hooks/useMediaQuery"
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion"

interface PortalFieldProps {
  px: MotionValue<number>
  py: MotionValue<number>
}

/**
 * Desktop (>=md): portals absolutely positioned over the photo's empty regions.
 * Mobile (<md): portals reflow into a full-width stack below the hero.
 */
export function PortalField({ px, py }: PortalFieldProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)")
  const reduced = usePrefersReducedMotion()

  // Container-level parallax gives the portals depth-separation from the photo.
  const x = useTransform(px, [-1, 1], [-26, 26])
  const y = useTransform(py, [-1, 1], [-16, 16])

  if (isDesktop) {
    return (
      <motion.div
        className="absolute inset-0"
        variants={{ hidden: {}, show: {} }}
        style={reduced ? undefined : { x, y }}
      >
        {PORTALS.map((def) => {
          const style: CSSProperties = {
            position: "absolute",
            left: def.desktop.left,
            top: def.desktop.top,
            transform: "translate(-50%, -50%)",
            width: `clamp(190px, ${def.desktop.w}vw, 320px)`,
            aspectRatio: `${1 / def.desktop.ratio}`,
          }
          return <Portal key={def.id} def={def} style={style} />
        })}
      </motion.div>
    )
  }

  // Mobile: stacked
  return (
    <div className="flex w-full flex-col gap-5 px-5 pb-16">
      {PORTALS.map((def) => (
        <Portal
          key={def.id}
          def={def}
          className="h-[168px] w-full"
        />
      ))}
    </div>
  )
}
