import { type CSSProperties, type PointerEvent } from "react"
import { Link } from "react-router-dom"
import { motion, useMotionValue, useSpring } from "motion/react"
import type { PortalDef } from "@/lib/portals"
import { portalReveal } from "@/lib/motion"
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion"
import { usePortalTransition } from "@/lib/portal-transition"
import { cn } from "@/lib/utils"

interface PortalProps {
  def: PortalDef
  /** Outer-wrapper style (positioning) supplied by PortalField. */
  style?: CSSProperties
  className?: string
}

/** A glowing window into another section. Renders as a real <Link>. */
export function Portal({ def, style, className }: PortalProps) {
  const reduced = usePrefersReducedMotion()
  const { setOriginFromRect } = usePortalTransition()

  // Pointer-driven 3D tilt.
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 16 })
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 16 })

  const handleMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (reduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    ry.set(nx * 14)
    rx.set(-ny * 14)
  }
  const handleLeave = () => {
    rx.set(0)
    ry.set(0)
  }
  const handleClick = (e: PointerEvent<HTMLAnchorElement>) => {
    setOriginFromRect(e.currentTarget.getBoundingClientRect())
  }

  return (
    <motion.div
      variants={portalReveal(reduced)}
      style={{ ...style, ["--glow" as string]: def.glow } as CSSProperties}
      className={cn("group", className)}
    >
      <Link
        to={def.href}
        aria-label={`Enter ${def.title} — ${def.tag}`}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        onClick={handleClick}
        className="block h-full w-full rounded-[14px] outline-none [perspective:1000px] focus-visible:ring-2 focus-visible:ring-[var(--glow)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
      >
        <motion.div
          style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
          whileHover={reduced ? undefined : { scale: 1.045 }}
          whileTap={reduced ? undefined : { scale: 0.985 }}
          transition={{ type: "spring", stiffness: 220, damping: 22 }}
          className="relative h-full w-full"
        >
          {/* The frame: a glowing window showing another world */}
          <div
            className="portal-frame relative h-full w-full overflow-hidden rounded-[14px]"
            style={{
              background: def.scene,
              boxShadow: [
                "inset 0 0 0 1px rgba(255,255,255,0.55)",
                "inset 0 0 34px rgba(255,255,255,0.28)",
                "0 0 0 1px color-mix(in srgb, var(--glow) 65%, transparent)",
                "0 0 calc(24px * var(--glow-strength)) color-mix(in srgb, var(--glow) 75%, transparent)",
                "0 0 calc(64px * var(--glow-strength)) color-mix(in srgb, var(--glow) 50%, transparent)",
                "0 0 calc(140px * var(--glow-strength)) color-mix(in srgb, var(--glow) 32%, transparent)",
              ].join(", "),
              animation: reduced ? undefined : "glow-breathe 6s ease-in-out infinite",
            }}
          >
            {/* diagonal glass sheen */}
            <div
              aria-hidden
              className="absolute inset-0 opacity-60 mix-blend-screen transition-opacity duration-500 group-hover:opacity-90"
              style={{
                background:
                  "linear-gradient(115deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.45) 47%, rgba(255,255,255,0) 60%)",
              }}
            />
            {/* frost grain inside the glass */}
            <div className="bg-grain absolute inset-0 opacity-[0.12] mix-blend-overlay" />

            {/* bottom scrim + label */}
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-3/5"
              style={{
                background:
                  "linear-gradient(180deg, rgba(8,14,26,0) 0%, rgba(8,14,26,0.35) 55%, rgba(8,14,26,0.78) 100%)",
              }}
            />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
              <p className="font-body text-[10px] uppercase tracking-[0.28em] text-[var(--color-snow)]/75 sm:text-xs">
                {def.tag}
              </p>
              <h2
                className="mt-1 font-display text-3xl leading-none text-[var(--color-snow)] sm:text-4xl"
                style={{ textShadow: "0 2px 18px rgba(0,0,0,0.45)" }}
              >
                {def.title}
              </h2>
              <span
                className="mt-2 inline-flex translate-y-1 items-center gap-1 text-sm text-[var(--color-snow)]/0 transition-all duration-300 group-hover:translate-y-0 group-hover:text-[var(--color-snow)]/85"
                aria-hidden
              >
                Step through
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="translate-y-px">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}
