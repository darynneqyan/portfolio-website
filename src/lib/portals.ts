export interface PortalDef {
  id: string
  title: string
  /** Small overline label shown above the title. */
  tag: string
  href: string
  /** Glow color (also tints the frame + light bleed). */
  glow: string
  /** A CSS background evoking "another world" seen through the frame. */
  scene: string
  /** Desktop placement: center point as % of the stage, + size. */
  desktop: {
    left: string
    top: string
    /** width in viewport-width units (clamped in the component). */
    w: number
    /** height / width ratio. */
    ratio: number
    /** subtle depth: parallax multiplier (further = smaller). */
    depth: number
  }
}

export const PORTALS: PortalDef[] = [
  {
    id: "about",
    title: "About",
    tag: "Who I am",
    href: "/about",
    glow: "#ffd9a0", // warm amber — the welcoming hearth
    scene:
      "radial-gradient(120% 90% at 50% 110%, #ffcf86 0%, #ff9e57 28%, #b65b8e 60%, #2a3a63 100%)",
    desktop: { left: "13.5%", top: "44%", w: 17, ratio: 1.34, depth: 0.6 },
  },
  {
    id: "technical",
    title: "Technical",
    tag: "Engineering & systems",
    href: "/projects/technical",
    glow: "#8ecbff", // cool cyan — circuitry / cold logic
    scene:
      "linear-gradient(160deg, #0a2a4a 0%, #0e4d77 45%, #2fa6d6 80%, #c9f1ff 100%)",
    desktop: { left: "71%", top: "37%", w: 16, ratio: 1.4, depth: 0.85 },
  },
  {
    id: "creative",
    title: "Creative",
    tag: "Design & art direction",
    href: "/projects/creative",
    glow: "#ff8fd0", // warm magenta — imagination
    scene:
      "radial-gradient(110% 100% at 30% 0%, #ffd2ef 0%, #ff8fd0 30%, #a45cff 62%, #2b2350 100%)",
    desktop: { left: "44%", top: "63%", w: 19, ratio: 1.28, depth: 1 },
  },
]
