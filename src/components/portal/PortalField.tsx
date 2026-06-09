import { type CSSProperties } from "react"
import { motion } from "motion/react"
import { PORTALS } from "@/lib/portals"
import { Portal } from "./Portal"
import { useMediaQuery } from "@/hooks/useMediaQuery"

/**
 * Desktop (>=md): portals absolutely positioned over the photo, each posed in
 * 3D toward the screen-center vanishing point.
 * Mobile (<md): portals reflow into a flat, full-width stack.
 */
export function PortalField() {
  const isDesktop = useMediaQuery("(min-width: 768px)")

  if (isDesktop) {
    return (
      <motion.div
        className="absolute inset-0"
        variants={{ hidden: {}, show: {} }}
        style={{
          perspective: "760px",
          perspectiveOrigin: "50% 50%",
          transformStyle: "preserve-3d",
        }}
      >
        {PORTALS.map((def) => {
          const style: CSSProperties = {
            position: "absolute",
            left: def.desktop.left,
            top: def.desktop.top,
            transform: "translate(-50%, -50%)",
            transformStyle: "preserve-3d",
            width: `clamp(${def.desktop.minW}px, ${def.desktop.w}vw, ${def.desktop.maxW}px)`,
            aspectRatio: `${1 / def.desktop.ratio}`,
          }
          return <Portal key={def.id} def={def} style={style} />
        })}
      </motion.div>
    )
  }

  // Mobile: flat stacked layout
  return (
    <div className="flex w-full flex-col gap-5 px-5 pb-16">
      {PORTALS.map((def) => (
        <Portal key={def.id} def={def} flat className="h-[168px] w-full" />
      ))}
    </div>
  )
}
