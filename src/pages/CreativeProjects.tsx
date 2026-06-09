import { type PointerEvent } from "react"
import { Link } from "react-router-dom"
import { CreativePageShell } from "@/components/layout/CreativePageShell"
import { CREATIVE_PROJECTS } from "@/lib/projects"
import { usePortalTransition } from "@/lib/portal-transition"
import { cn } from "@/lib/utils"

// Bento mosaic: different-sized cards that tile together to fill the whole box.
// One large card on the left, two stacked on the right (3-col × 2-row grid).
const LAYOUT = [
  "aspect-[4/3] md:aspect-auto md:col-span-2 md:row-span-2", // big — left
  "aspect-[4/3] md:aspect-auto md:col-start-3 md:row-start-1", // top right
  "aspect-[4/3] md:aspect-auto md:col-start-3 md:row-start-2", // bottom right
]
const FALLBACK = "aspect-[4/3]"

export default function CreativeProjects() {
  const { setOriginFromRect } = usePortalTransition()

  return (
    <CreativePageShell title="Creative" glow="#ff8fd0">
      <div className="grid grid-cols-1 gap-4 md:aspect-[16/10] md:grid-cols-3 md:grid-rows-2">
        {CREATIVE_PROJECTS.map((p, i) => {
          const lay = LAYOUT[i] ?? FALLBACK
          const linked = Boolean(p.href)
          const permanent = linked || Boolean(p.image)

          const card = (
            <figure className="relative h-full w-full overflow-hidden rounded-2xl border border-white/10">
              {p.image ? (
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
              ) : (
                <div
                  className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  style={{ background: p.cover }}
                />
              )}
              <div className="bg-grain absolute inset-0 opacity-10 mix-blend-overlay" />
              <div
                aria-hidden
                className={cn(
                  "absolute inset-0 transition-opacity duration-500",
                  permanent ? "opacity-100" : "opacity-0 group-hover:opacity-100",
                )}
                style={{ background: "linear-gradient(180deg, transparent 40%, rgba(8,12,24,0.82) 100%)" }}
              />
              <figcaption
                className={cn(
                  "absolute inset-x-0 bottom-0 p-5 pr-14 transition-all duration-500",
                  permanent
                    ? "translate-y-0 opacity-100"
                    : "translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100",
                )}
              >
                <h3 className="font-display text-2xl leading-tight text-[var(--color-snow)]">{p.title}</h3>
                {p.subtitle ? (
                  <p className="mt-1 font-body text-sm leading-snug text-[var(--color-snow)]/70">
                    {p.subtitle}
                  </p>
                ) : (
                  <p className="mt-1 font-body text-[10px] uppercase tracking-[0.28em] text-[var(--color-snow)]/70">
                    {p.medium} · {p.year}
                  </p>
                )}
              </figcaption>
              {linked && (
                <span className="pointer-events-none absolute bottom-5 right-5 inline-flex translate-y-1 items-center text-[var(--glow)] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              )}
            </figure>
          )

          return linked ? (
            <Link
              key={p.title}
              to={p.href!}
              aria-label={`View ${p.title}`}
              onClick={(e: PointerEvent<HTMLAnchorElement>) =>
                setOriginFromRect(e.currentTarget.getBoundingClientRect())
              }
              className={cn(
                "group block w-full rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-[var(--glow)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
                lay,
              )}
            >
              {card}
            </Link>
          ) : (
            <div key={p.title} className={cn("group block w-full", lay)}>
              {card}
            </div>
          )
        })}
      </div>
    </CreativePageShell>
  )
}
