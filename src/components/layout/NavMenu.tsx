import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { AnimatePresence, motion } from "motion/react"
import { PORTALS } from "@/lib/portals"
import { usePortalTransition } from "@/lib/portal-transition"
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion"
import { easePortal } from "@/lib/motion"
import portalEllipse from "@/assets/header/portal-ellipse.svg"
import portalHuman from "@/assets/header/human.png"

/**
 * Hamburger that opens a list of pages — an alternative to the portal buttons
 * for navigating the site. `className` controls the outer positioning so it can
 * be pinned over the home stage or sit in-flow inside a page header.
 */
export function NavMenu({
  className = "absolute right-5 top-5 z-40 sm:right-8 sm:top-7",
  variant = "default",
}: {
  className?: string
  variant?: "default" | "portal"
}) {
  const [open, setOpen] = useState(false)
  const reduced = usePrefersReducedMotion()
  const { setOriginFromRect } = usePortalTransition()
  const ref = useRef<HTMLDivElement | null>(null)

  // Close on Escape and on outside click.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener("pointerdown", onDown)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("pointerdown", onDown)
    }
  }, [open])

  // Menu navigation zooms from screen center (neutral, unlike a portal).
  const handleNavigate = () => {
    setOriginFromRect(new DOMRect(window.innerWidth / 2, window.innerHeight / 2, 0, 0))
    setOpen(false)
  }

  return (
    <div ref={ref} className={className}>
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((v) => !v)}
        className={
          variant === "portal"
            ? "group relative isolate flex h-[96px] w-[86px] items-center justify-center rounded-full bg-transparent outline-none appearance-none focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--glow)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            : "flex h-12 w-12 items-center justify-center rounded-xl border border-white/35 bg-white/5 text-[var(--color-snow)] backdrop-blur-md transition-colors duration-300 hover:border-white/70 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:h-16 sm:w-16"
        }
        style={
          variant === "portal"
            ? {
                animation: "glow-breathe 3s ease-in-out infinite",
                filter:
                  "drop-shadow(0 0 calc(22px * var(--glow-strength)) color-mix(in srgb, var(--glow) 70%, transparent)) drop-shadow(0 10px 24px rgba(0,0,0,0.58))",
              }
            : { filter: "drop-shadow(0 2px 10px rgba(0,0,0,0.45))" }
        }
      >
        {variant === "portal" ? (
          <>
            <img
              src={portalEllipse}
              alt=""
              className="absolute inset-x-0 bottom-0 mx-auto w-[72px]"
              style={{
                filter:
                  "drop-shadow(0 0 calc(12px * var(--glow-strength)) color-mix(in srgb, var(--glow) 62%, transparent))",
              }}
              draggable={false}
            />
            <img
              src={portalHuman}
              alt=""
              className="absolute bottom-2 left-1/2 h-[92px] w-auto -translate-x-1/2 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-4 group-focus-visible:-translate-y-4"
              style={{ willChange: "transform" }}
              draggable={false}
            />
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="absolute bottom-[6px] left-1/2 h-4 w-4 -translate-x-1/2 text-[var(--glow)]"
              style={{
                animation: "glow-breathe 3s ease-in-out infinite",
                filter:
                  "drop-shadow(0 0 calc(10px * var(--glow-strength)) color-mix(in srgb, var(--glow) 85%, transparent))",
              }}
            >
              <path
                d="M5 12h12m-4-4 4 4-4 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </>
        ) : (
          <span className="relative block h-4 w-6 sm:h-5 sm:w-7">
            <span
              className="absolute left-0 block h-[2px] w-full rounded-full bg-current transition-all duration-300"
              style={{ top: open ? "50%" : "0%", transform: open ? "translateY(-50%) rotate(45deg)" : "none" }}
            />
            <span
              className="absolute left-0 top-1/2 block h-[2px] w-full -translate-y-1/2 rounded-full bg-current transition-opacity duration-200"
              style={{ opacity: open ? 0 : 1 }}
            />
            <span
              className="absolute left-0 block h-[2px] w-full rounded-full bg-current transition-all duration-300"
              style={{ bottom: open ? "50%" : "0%", transform: open ? "translateY(50%) rotate(-45deg)" : "none" }}
            />
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            role="menu"
            aria-label="Site"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.96 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.28, ease: easePortal }}
            style={{ transformOrigin: "top right" }}
            className="absolute right-0 top-[calc(100%+0.6rem)] w-60 overflow-hidden rounded-2xl border border-white/15 bg-[color-mix(in_srgb,var(--color-bg-deep)_72%,transparent)] p-2 shadow-[0_18px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl"
          >
            {PORTALS.map((p) => (
              <Link
                key={p.id}
                to={p.href}
                role="menuitem"
                onClick={handleNavigate}
                className="group flex items-center gap-3 rounded-xl px-3 py-3 transition-colors duration-200 hover:bg-white/8 focus-visible:bg-white/8 focus-visible:outline-none"
              >
                <span
                  aria-hidden
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ background: p.glow, boxShadow: `0 0 10px ${p.glow}` }}
                />
                <span className="flex flex-col">
                  <span className="font-display text-xl leading-none text-[var(--color-snow)]">
                    {p.title}
                  </span>
                  <span className="mt-1 font-body text-[10px] uppercase tracking-[0.24em] text-[var(--color-snow)]/55">
                    {p.tag}
                  </span>
                </span>
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  )
}
