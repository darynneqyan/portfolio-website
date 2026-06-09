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
  /** Desktop placement: center point as % of the stage + size. The 3D pose is
   *  derived from this center relative to the screen-center vanishing point. */
  desktop: {
    left: string
    top: string
    /** width in viewport-width units (clamped in the component). */
    w: number
    /** min/max width clamp in px. */
    minW: number
    maxW: number
    /** height / width ratio. */
    ratio: number
    /** optional per-portal perspective multiplier (default 1). */
    persp?: number
    /** optional vertical tilt direction multiplier for art-directed portal pose. */
    tiltX?: 1 | -1
  }
}

export const PORTALS: PortalDef[] = [
  {
    // Reference: large landscape portal floating high, just left of the sun.
    id: "about",
    title: "About",
    tag: "Who I am",
    href: "/about",
    glow: "#ffd9a0", // warm amber — the welcoming hearth
    scene:
      "radial-gradient(120% 90% at 50% 110%, #ffcf86 0%, #ff9e57 28%, #b65b8e 60%, #2a3a63 100%)",
    desktop: {
      left: "54%",
      top: "21%",
      w: 17,
      minW: 200,
      maxW: 300,
      ratio: 0.82,
      tiltX: -1,
    },
  },
  {
    // Reference: tall portal standing on the right, facing the path.
    id: "technical",
    title: "Technical",
    tag: "Engineering & systems",
    href: "/projects/technical",
    glow: "#8ecbff", // cool cyan — circuitry / cold logic
    scene:
      "linear-gradient(160deg, #0a2a4a 0%, #0e4d77 45%, #2fa6d6 80%, #c9f1ff 100%)",
    desktop: {
      left: "85%",
      top: "62%",
      w: 12,
      minW: 150,
      maxW: 230,
      ratio: 1.5,
    },
  },
  {
    // Reference: large portal lying back in the lower-left foreground.
    id: "creative",
    title: "Creative",
    tag: "Design & art direction",
    href: "/projects/creative",
    glow: "#ff8fd0", // warm magenta — imagination
    scene:
      "radial-gradient(110% 100% at 30% 0%, #ffd2ef 0%, #ff8fd0 30%, #a45cff 62%, #2b2350 100%)",
    desktop: {
      left: "27%",
      top: "79%",
      w: 23,
      minW: 240,
      maxW: 400,
      ratio: 0.74,
    },
  },
]
