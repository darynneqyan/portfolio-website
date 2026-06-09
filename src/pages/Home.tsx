import { motion } from "motion/react"
import { Backdrop } from "@/components/atmosphere/Backdrop"
import { Snowfall } from "@/components/atmosphere/Snowfall"
import { PortalField } from "@/components/portal/PortalField"
import { NavMenu } from "@/components/layout/NavMenu"
import { HomeMotion } from "@/components/transitions"
import { useMediaQuery } from "@/hooks/useMediaQuery"
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion"
import { homeStagger } from "@/lib/motion"
import logoUrl from "@/assets/logo.png"

function Logo() {
  return (
    <img
      src={logoUrl}
      alt="Darynne logo"
      className="absolute left-5 top-5 z-30 h-12 w-auto select-none sm:left-8 sm:top-7 sm:h-16"
      style={{ filter: "drop-shadow(0 2px 10px rgba(0,0,0,0.45))" }}
      draggable={false}
    />
  )
}

export default function Home() {
  const reduced = usePrefersReducedMotion()
  const isDesktop = useMediaQuery("(min-width: 768px)")

  return (
    <HomeMotion>
      {isDesktop ? (
        // Desktop: one frozen cinematic stage — portals only, no copy.
        <motion.section
          variants={homeStagger(reduced)}
          initial="hidden"
          animate="show"
          className="relative h-[100svh] w-full overflow-hidden bg-[var(--color-bg-deep)]"
        >
          <Backdrop />
          <Snowfall />
          <PortalField />
          <Logo />
          <NavMenu />
        </motion.section>
      ) : (
        // Mobile: static hero band, then stacked portals.
        <motion.section
          variants={homeStagger(reduced)}
          initial="hidden"
          animate="show"
          className="relative w-full bg-[var(--color-bg-deep)]"
        >
          <div className="relative h-[44svh] w-full overflow-hidden">
            <Backdrop />
            <Snowfall />
            <Logo />
            <NavMenu />
          </div>
          <PortalField />
        </motion.section>
      )}
    </HomeMotion>
  )
}
