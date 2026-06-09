import { type PointerEvent } from "react"
import { Link } from "react-router-dom"
import { usePortalTransition } from "@/lib/portal-transition"

interface BackToHomeProps {
  /** Destination route (default: home). */
  to?: string
  /** Chip label (default: "Back to portals"). */
  label?: string
}

/** Glowing back chip. Defaults to returning to the portal home. */
export function BackToHome({ to = "/", label = "Back to portals" }: BackToHomeProps = {}) {
  const { setOriginFromRect } = usePortalTransition()
  return (
    <Link
      to={to}
      onClick={(e: PointerEvent<HTMLAnchorElement>) =>
        setOriginFromRect(e.currentTarget.getBoundingClientRect())
      }
      className="group inline-flex items-center gap-2 rounded-full border border-[var(--glow)]/40 bg-white/5 px-4 py-2 text-sm text-[var(--color-snow)]/85 backdrop-blur-md transition-all duration-300 hover:border-[var(--glow)]/80 hover:bg-white/10 hover:text-[var(--color-snow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--glow)]"
      style={{
        boxShadow: "0 0 22px color-mix(in srgb, var(--glow) 30%, transparent)",
      }}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        className="transition-transform duration-300 group-hover:-translate-x-0.5"
      >
        <path
          d="M19 12H5M11 6l-6 6 6 6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {label}
    </Link>
  )
}
