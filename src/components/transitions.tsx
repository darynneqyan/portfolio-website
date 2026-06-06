import { motion } from "motion/react"
import type { ReactNode } from "react"
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion"
import { usePortalTransition } from "@/lib/portal-transition"
import { homeVariants, pageVariants } from "@/lib/motion"

/** Home scene wrapper — exits by zooming through the clicked portal. */
export function HomeMotion({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion()
  const { origin } = usePortalTransition()
  return (
    <motion.main
      variants={homeVariants(reduced)}
      initial="initial"
      animate="animate"
      exit="exit"
      style={{ transformOrigin: origin, minHeight: "100%", willChange: "transform, opacity" }}
    >
      {children}
    </motion.main>
  )
}

/** Sub-page wrapper — settles in from a slight zoom. */
export function PageMotion({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion()
  return (
    <motion.main
      variants={pageVariants(reduced)}
      initial="initial"
      animate="animate"
      exit="exit"
      style={{ minHeight: "100%", willChange: "transform, opacity" }}
    >
      {children}
    </motion.main>
  )
}
