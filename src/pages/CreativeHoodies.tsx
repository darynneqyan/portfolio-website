import { CreativePageShell } from "@/components/layout/CreativePageShell"
import sheet from "@/assets/projects/hoodies/full.jpg"

export default function CreativeHoodies() {
  return (
    <CreativePageShell
      tag="Apparel design · May 2026"
      title="Portal Hoodies"
      glow="#c79bff"
      intro="Apparel for Visual Frontiers S'26 Class."
      backTo="/projects/creative"
      backLabel="Back to creative"
    >
      <figure
        className="overflow-hidden rounded-2xl border border-white/12 bg-white"
        style={{ boxShadow: "0 0 50px color-mix(in srgb, var(--glow) 18%, transparent)" }}
      >
        <img
          src={sheet}
          alt="Hoodie and tee designs for Visual Frontiers — front and back hoodie mockups and an eye-print t-shirt"
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
      </figure>
    </CreativePageShell>
  )
}
