import { PageShell } from "@/components/layout/PageShell"
import { TECH_PROJECTS } from "@/lib/projects"

export default function TechnicalProjects() {
  return (
    <PageShell
      tag="Engineering & systems"
      title="Technical"
      glow="#8ecbff"
      intro="Systems, tools, and infrastructure — the cold logic underneath. A selection of things I've built and shipped."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {TECH_PROJECTS.map((p) => (
          <article
            key={p.title}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-300 hover:border-[var(--glow)]/50 hover:bg-white/[0.06]"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: "color-mix(in srgb, var(--glow) 60%, transparent)" }}
            />
            <div className="relative flex items-baseline justify-between">
              <h3 className="font-display text-2xl text-[var(--color-snow)]">{p.title}</h3>
              <span className="font-body text-xs tracking-widest text-[var(--color-snow)]/45">
                {p.year}
              </span>
            </div>
            <p className="relative mt-3 text-[var(--color-snow)]/72">{p.blurb}</p>
            <ul className="relative mt-4 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li
                  key={s}
                  className="rounded-md border border-[var(--glow)]/25 bg-[var(--glow)]/5 px-2 py-0.5 text-xs text-[var(--color-snow)]/80"
                >
                  {s}
                </li>
              ))}
            </ul>
            <div className="relative mt-5 flex gap-4 text-sm">
              {p.repo && (
                <a href={p.repo} className="text-[var(--glow)] underline-offset-4 hover:underline">
                  Source
                </a>
              )}
              {p.live && (
                <a href={p.live} className="text-[var(--glow)] underline-offset-4 hover:underline">
                  Live
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  )
}
