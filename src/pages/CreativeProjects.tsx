import { PageShell } from "@/components/layout/PageShell"
import { CREATIVE_PROJECTS } from "@/lib/projects"

export default function CreativeProjects() {
  return (
    <PageShell
      tag="Design & art direction"
      title="Creative"
      glow="#ff8fd0"
      intro="Identity, image-making, motion, and type. Work where feeling leads and the craft follows."
    >
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {CREATIVE_PROJECTS.map((p, i) => (
          <figure
            key={p.title}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/10"
            style={{ aspectRatio: i % 3 === 0 ? "3 / 4" : i % 3 === 1 ? "1 / 1" : "4 / 5" }}
          >
            <div
              className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              style={{ background: p.cover }}
            />
            <div className="bg-grain absolute inset-0 opacity-10 mix-blend-overlay" />
            <div
              aria-hidden
              className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: "linear-gradient(180deg, transparent 40%, rgba(8,12,24,0.78) 100%)" }}
            />
            <figcaption className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <p className="font-body text-[10px] uppercase tracking-[0.28em] text-[var(--color-snow)]/70">
                {p.medium} · {p.year}
              </p>
              <h3 className="mt-1 font-display text-2xl text-[var(--color-snow)]">{p.title}</h3>
            </figcaption>
          </figure>
        ))}
      </div>
    </PageShell>
  )
}
