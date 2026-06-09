import { PageShell } from "@/components/layout/PageShell"

const NOW = [
  "Designing & building at the edge of art and engineering",
  "Reading about cold-climate architecture",
  "Learning generative type systems",
  "Based somewhere it snows",
]

const CRAFT = ["Product design", "Front-end engineering", "Art direction", "Creative coding", "Brand systems"]

export default function About() {
  return (
    <PageShell
      tag="Who I am"
      title="About"
      glow="#ffd9a0"
      intro="Hi! I'm Darynne. I make things that feel like a held breath in cold air — precise, quiet, and a little bit magic. My work lives where design sensibility meets engineering rigor."
    >
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6 text-lg leading-relaxed text-[var(--color-snow)]/80">
          <p>
            I'm Darynne — a designer and engineer drawn to the moment an interface stops being a tool
            and starts feeling like a place. I care about pacing, light, and the small gestures that make
            a screen feel alive.
          </p>
          <p>
            Over the years I've moved fluidly between writing production code and directing the look and
            feel of a product. That double life means I can prototype an idea, push it to something
            beautiful, and ship it — without losing the thread between concept and craft.
          </p>
          <p>
            When I'm not at a keyboard you'll find me out in the snow with a camera, chasing the kind of
            light that only shows up when it's far too cold to be outside.
          </p>
        </div>

        <aside className="space-y-10">
          <div>
            <h3 className="font-display text-2xl text-[var(--color-snow)]">Now</h3>
            <ul className="mt-4 space-y-3">
              {NOW.map((item) => (
                <li key={item} className="flex gap-3 text-[var(--color-snow)]/75">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--glow)] shadow-[0_0_10px_var(--glow)]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-2xl text-[var(--color-snow)]">Craft</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {CRAFT.map((c) => (
                <li
                  key={c}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm text-[var(--color-snow)]/80"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </PageShell>
  )
}
