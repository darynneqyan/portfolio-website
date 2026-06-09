import backdrop from "@/assets/backdrop/website-backdrop.jpeg"

/** Static full-bleed winter photo — frozen so the portals stay locked to it. */
export function Backdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <img
        src={backdrop}
        alt="A lone figure walking a snow-covered forest path between frost-laden birch trees under a bright winter sun."
        fetchPriority="high"
        decoding="async"
        className="h-full w-full object-cover"
      />
    </div>
  )
}
