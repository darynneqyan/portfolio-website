/** Color grade, vignette, and grain stacked over the backdrop for depth + focus. */
export function Vignette() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {/* Cool blue grade to unify the high-key photo */}
      <div
        className="absolute inset-0 mix-blend-soft-light"
        style={{
          background:
            "linear-gradient(180deg, rgba(28,52,92,0.55) 0%, rgba(11,22,38,0.15) 45%, rgba(11,22,38,0.6) 100%)",
        }}
      />
      {/* Top + bottom scrims for text legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,16,30,0.55) 0%, rgba(8,16,30,0) 28%, rgba(8,16,30,0) 64%, rgba(8,16,30,0.5) 100%)",
        }}
      />
      {/* Radial vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 95% at 50% 42%, rgba(8,16,30,0) 40%, rgba(8,16,30,0.55) 100%)",
        }}
      />
      {/* Film grain */}
      <div className="bg-grain absolute inset-0 opacity-[0.07] mix-blend-overlay" />
    </div>
  )
}
