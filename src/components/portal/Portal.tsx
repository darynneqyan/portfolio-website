import { type CSSProperties, type MouseEvent, useState } from "react"
import { Link } from "react-router-dom"
import { AnimatePresence, motion } from "motion/react"
import type { PortalDef } from "@/lib/portals"
import { portalReveal } from "@/lib/motion"
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion"
import { usePortalTransition } from "@/lib/portal-transition"
import { cn } from "@/lib/utils"
import { FallingPattern } from "@/components/ui/falling-pattern"

interface PortalProps {
  def: PortalDef
  /** Outer-wrapper style (positioning) supplied by PortalField. */
  style?: CSSProperties
  className?: string
  /** Mobile/stacked layout: render face-on (no perspective). */
  flat?: boolean
}

/** Perspective strength in degrees at the screen edge. */
const K = 52

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

/**
 * A glowing window cut into the scene. Its 3D pose is derived purely from its
 * position relative to the SCREEN CENTER (the single vanishing point): a portal
 * at center stays square, off-center ones rotate so their inner edge recedes.
 */
export function Portal({ def, style, className, flat = false }: PortalProps) {
  const reduced = usePrefersReducedMotion()
  const { setOriginFromRect } = usePortalTransition()
  const [hovered, setHovered] = useState(false)
  const [pressed, setPressed] = useState(false)

  // Center of this portal as a 0..1 fraction of the screen.
  const cx = parseFloat(def.desktop.left) / 100
  const cy = parseFloat(def.desktop.top) / 100
  const persp = def.desktop.persp ?? 1
  const dx = (cx - 0.5) * 2
  const dy = (cy - 0.5) * 2
  const distance = Math.min(1, Math.hypot(dx, dy))
  const tiltX = def.desktop.tiltX ?? 1
  const aY = flat ? 0 : clamp(-K * dx * persp, -36, 36) // center-facing vertical edge recedes
  const aX = flat ? 0 : clamp(-K * dy * persp * tiltX, -34, 34) // CSS rotateX art-directs vertical trapezoid
  const z = flat ? 0 : -120 * distance * persp
  const innerSide = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "left" : "right") : dy > 0 ? "top" : "bottom"
  const innerAtX = `${clamp((0.5 - dx * 0.2) * 100, 20, 80)}%`
  const innerAtY = `${clamp((0.5 - dy * 0.2) * 100, 20, 80)}%`

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    setOriginFromRect(e.currentTarget.getBoundingClientRect())
    setPressed(true)
  }

  const handleLeave = () => {
    setHovered(false)
    setPressed(false)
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
        onClick={handleClick}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={handleLeave}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerCancel={handleLeave}
        className="block h-full w-full rounded-[12px] outline-none focus-visible:ring-2 focus-visible:ring-[var(--glow)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
        style={{ transformStyle: flat ? undefined : "preserve-3d" }}
      >
        {/* The 3D plane — everything inside skews onto it. */}
        <div
          className="relative h-full w-full transition-[filter] duration-500 group-hover:brightness-110"
          style={{
            transform: `translateZ(${z}px) rotateX(${aX}deg) rotateY(${aY}deg)`,
            transformOrigin: "50% 50%",
            transformStyle: "preserve-3d",
          }}
        >
          {/* Additive light halo bleeding onto the snow (integration). */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-[24%] opacity-65 transition-opacity duration-500 group-hover:opacity-95"
            style={{
              background:
                `radial-gradient(closest-side at ${innerAtX} ${innerAtY}, color-mix(in srgb, var(--glow) 58%, transparent) 0%, transparent 72%)`,
              mixBlendMode: "screen",
              filter: "blur(8px)",
            }}
          />

          <AnimatePresence initial={false}>
            {(hovered || pressed) && (
              <motion.div
                aria-hidden
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="pointer-events-none absolute inset-0 z-[11] mix-blend-screen"
              >
                <FallingPattern
                  className="h-full w-full p-0 opacity-85"
                  color={def.glow}
                  backgroundColor="transparent"
                  duration={88}
                  blurIntensity="0.55rem"
                  density={1.5}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* The window itself: a glowing frame around another world. */}
          <div
            className="relative h-full w-full overflow-hidden rounded-[12px]"
            style={{
              background: def.scene,
              boxShadow: [
                "inset 0 0 0 1px rgba(255,255,255,0.7)",
                "inset 0 0 26px rgba(255,255,255,0.22)",
                "0 0 0 1px color-mix(in srgb, var(--glow) 70%, transparent)",
                "0 0 calc(20px * var(--glow-strength)) color-mix(in srgb, var(--glow) 75%, transparent)",
                "0 0 calc(70px * var(--glow-strength)) color-mix(in srgb, var(--glow) 45%, transparent)",
              ].join(", "),
              animation: reduced ? undefined : "glow-breathe 6.5s ease-in-out infinite",
            }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-10"
              style={{
                background: `linear-gradient(to ${innerSide}, rgba(3, 7, 14, 0) 52%, rgba(3, 7, 14, 0.5) 100%)`,
                mixBlendMode: "multiply",
              }}
            />
            {/* soft diagonal sheen */}
            <div
              aria-hidden
              className="absolute inset-0 z-10 opacity-40 mix-blend-screen"
              style={{
                background:
                  "linear-gradient(118deg, rgba(255,255,255,0) 38%, rgba(255,255,255,0.35) 50%, rgba(255,255,255,0) 62%)",
              }}
            />
            {/* subtle scrim only behind the label */}
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 z-10 h-1/2"
              style={{
                background:
                  "linear-gradient(180deg, rgba(8,14,26,0) 0%, rgba(8,14,26,0.5) 100%)",
              }}
            />
            <div className="absolute inset-x-0 bottom-0 z-20 p-4 sm:p-5">
              <p className="font-body text-[10px] uppercase tracking-[0.28em] text-[var(--color-snow)]/80 sm:text-xs">
                {def.tag}
              </p>
              <h2
                className="mt-1 font-display text-3xl leading-none text-[var(--color-snow)] sm:text-4xl"
                style={{ textShadow: "0 2px 18px rgba(0,0,0,0.5)" }}
              >
                {def.title}
              </h2>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
