import { motion } from "motion/react"
import { Backdrop } from "@/components/atmosphere/Backdrop"
import { Vignette } from "@/components/atmosphere/Vignette"
import { Snowfall } from "@/components/atmosphere/Snowfall"
import { PortalField } from "@/components/portal/PortalField"
import { HomeMotion } from "@/components/transitions"
import { useParallax } from "@/hooks/useParallax"
import { useMediaQuery } from "@/hooks/useMediaQuery"
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion"
import { homeStagger, revealUp } from "@/lib/motion"

function Title({ className = "" }: { className?: string }) {
  const reduced = usePrefersReducedMotion()
  return (
    <motion.div variants={revealUp(reduced)} className={className}>
      <p className="font-body text-[11px] uppercase tracking-[0.42em] text-[var(--color-ice-blue)]/85">
        Portfolio
      </p>
      <h1
        className="mt-2 font-display text-[clamp(3.2rem,11vw,8rem)] font-light leading-[0.92] text-[var(--color-snow)]"
        style={{ textShadow: "0 6px 40px rgba(8,16,30,0.55)" }}
      >
        Darynne
      </h1>
      <p className="mt-3 max-w-md font-display text-lg italic text-[var(--color-snow)]/85 sm:text-xl">
        Every doorway opens onto a different world. Choose one and step through.
      </p>
    </motion.div>
  )
}

export default function Home() {
  const reduced = usePrefersReducedMotion()
  const isDesktop = useMediaQuery("(min-width: 768px)")
  const { x: px, y: py } = useParallax(isDesktop && !reduced)

  return (
    <HomeMotion>
      {isDesktop ? (
        // Desktop: one cinematic full-viewport stage
        <motion.section
          variants={homeStagger(reduced)}
          initial="hidden"
          animate="show"
          className="relative h-[100svh] w-full overflow-hidden bg-[var(--color-bg-deep)]"
        >
          <Backdrop px={px} py={py} />
          <Vignette />
          <Snowfall />

          <Title className="absolute left-[6vw] top-[12vh] z-20 max-w-[42ch]" />

          <PortalField px={px} py={py} />

          <motion.p
            variants={revealUp(reduced)}
            className="absolute bottom-7 left-1/2 z-20 -translate-x-1/2 font-body text-xs uppercase tracking-[0.3em] text-[var(--color-snow)]/55"
          >
            Three portals · one path
          </motion.p>
        </motion.section>
      ) : (
        // Mobile: hero band, then stacked portals
        <motion.section
          variants={homeStagger(reduced)}
          initial="hidden"
          animate="show"
          className="relative w-full bg-[var(--color-bg-deep)]"
        >
          <div className="relative h-[56svh] w-full overflow-hidden">
            <Backdrop px={px} py={py} />
            <Vignette />
            <Snowfall />
            <Title className="absolute inset-x-0 bottom-6 z-20 px-5" />
          </div>
          <PortalField px={px} py={py} />
        </motion.section>
      )}
    </HomeMotion>
  )
}
