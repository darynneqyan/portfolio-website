import { CreativePageShell } from "@/components/layout/CreativePageShell"
import img1 from "@/assets/projects/hello-world-1.png"
import img2 from "@/assets/projects/hello-world-2.png"
import moodIsoCity from "@/assets/projects/moodboard/iso-city.png"
import moodExploded from "@/assets/projects/moodboard/exploded-laptop.png"
import moodNotebook from "@/assets/projects/moodboard/notebook-motherboard.png"
import moodWorkstation from "@/assets/projects/moodboard/iso-workstation.png"
import moodHistory from "@/assets/projects/moodboard/history-poster.png"

const PANELS = [
  { src: img1, label: "Midnight edition" },
  { src: img2, label: "Daylight edition" },
]

// Pinned-photo moodboard — each gets a slight tilt that straightens on hover.
const MOOD = [
  { src: moodIsoCity, alt: "Isometric circuit-board city render", tilt: "-2.2deg" },
  { src: moodNotebook, alt: "Hand-drawn laptop motherboard diagram", tilt: "1.8deg" },
  { src: moodHistory, alt: "A Brief History of Computer Science poster", tilt: "-1.4deg" },
  { src: moodExploded, alt: "Exploded laptop component diagram", tilt: "2.4deg" },
  { src: moodWorkstation, alt: "Isometric pale-blue computer workstation", tilt: "-2.6deg" },
]

export default function CreativeHelloWorld() {
  return (
    <CreativePageShell
      tag="Data Design · May 2026"
      title="Hello World"
      glow="#ff8fd0"
      intro="The inner workings of a computer, reimagined as an isometric city — the CPU as a skyscraper, RAM as a construction site, data packets as little cars threading the streets. Two color treatments of the same world."
      backTo="/projects/creative"
      backLabel="Back to creative"
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {PANELS.map((panel) => (
          <figure
            key={panel.label}
            className="overflow-hidden rounded-2xl border border-white/12 bg-white/[0.03]"
            style={{ boxShadow: "0 0 40px color-mix(in srgb, var(--glow) 18%, transparent)" }}
          >
            <img
              src={panel.src}
              alt={`Hello World infographic — ${panel.label}`}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
            <figcaption className="px-4 py-3 font-body text-[11px] uppercase tracking-[0.28em] text-[var(--color-snow)]/55">
              {panel.label}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Moodboard card */}
      <section
        className="mt-6 rounded-2xl border border-white/12 bg-white/[0.03] p-5 sm:p-7"
        style={{ boxShadow: "0 0 40px color-mix(in srgb, var(--glow) 14%, transparent)" }}
      >
        <header className="mb-5">
          <h2 className="font-display text-2xl text-[var(--color-snow)]">Moodboard</h2>
        </header>

        <div className="grid grid-cols-3 items-start gap-3 sm:grid-cols-4 lg:grid-cols-5">
          {MOOD.map((m) => (
            <figure
              key={m.src}
              className="rounded-md border border-white/15 bg-white/5 p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
              style={{ rotate: m.tilt }}
            >
              <img
                src={m.src}
                alt={m.alt}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full rounded-sm"
              />
            </figure>
          ))}
        </div>
      </section>
    </CreativePageShell>
  )
}
