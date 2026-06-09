import { type CSSProperties, type ReactNode } from "react"
import { motion } from "motion/react"
import { PageMotion } from "@/components/transitions"
import { ThreadHeader } from "./ThreadHeader"
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion"
import { revealUp } from "@/lib/motion"
import blurBg from "@/assets/backdrop/website-backdrop.jpeg"

export interface PageShellProps {
  tag?: string
  title?: string
  /** Accent/glow color theming the page (matches the portal it came from). */
  glow: string
  intro?: string
  /** Gap between the tag overline and the title (Tailwind margin-top class). */
  titleGap?: string
  /** Override the back chip target/label (default: home / "Back to portals"). */
  backTo?: string
  backLabel?: string
  children: ReactNode
}

export function PageShell({
  tag,
  title,
  glow,
  intro,
  titleGap = "mt-10",
  backTo,
  backLabel,
  children,
}: PageShellProps) {
  const reduced = usePrefersReducedMotion()

  return (
    <PageMotion>
      <div
        className="relative min-h-[100svh] w-full bg-[var(--color-bg-deep)]"
        style={{ ["--glow" as string]: glow } as CSSProperties}
      >
        {/* faint, blurred forest crop bleeding from the top */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[60vh] overflow-hidden">
          <img
            src={blurBg}
            alt=""
            className="h-full w-full scale-110 object-cover opacity-25 blur-2xl"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(11,22,38,0.35) 0%, rgba(11,22,38,0.85) 60%, var(--color-bg-deep) 100%)",
            }}
          />
        </div>
        {/* glow halo tinted by the page accent */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-[40vh] w-[80vw] -translate-x-1/2"
          style={{
            background:
              "radial-gradient(60% 100% at 50% 0%, color-mix(in srgb, var(--glow) 38%, transparent), transparent 70%)",
          }}
        />
        <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-8 sm:px-8">
          <ThreadHeader to={backTo} label={backLabel} />

          {(tag || title || intro) && (
            <motion.div
              variants={revealUp(reduced)}
              initial="hidden"
              animate="show"
              className="mt-10 sm:mt-16"
            >
              {tag && (
                <p className="font-body text-xs uppercase tracking-[0.36em] text-[var(--glow)]">{tag}</p>
              )}
              {title && (
                <div className={titleGap}>
                  <h1 className="font-display text-[clamp(2.6rem,8vw,5.5rem)] font-light leading-[0.95] text-[var(--color-snow)]">
                    {title}
                  </h1>
                </div>
              )}
              {intro && (
                <p className="mt-5 w-full text-lg leading-relaxed text-[var(--color-snow)]/75">
                  {intro}
                </p>
              )}
            </motion.div>
          )}

          <div className="mt-10 pb-24">{children}</div>
        </div>
      </div>
    </PageMotion>
  )
}
