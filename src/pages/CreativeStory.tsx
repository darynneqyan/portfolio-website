import { useEffect, useState } from "react"
import { CreativePageShell } from "@/components/layout/CreativePageShell"

import p1 from "@/assets/projects/story/page-1.jpg"
import p2 from "@/assets/projects/story/page-2.jpg"
import p3 from "@/assets/projects/story/page-3.jpg"
import p4 from "@/assets/projects/story/page-4.jpg"
import p5 from "@/assets/projects/story/page-5.jpg"
import p6 from "@/assets/projects/story/page-6.jpg"
import p7 from "@/assets/projects/story/page-7.jpg"
import p8 from "@/assets/projects/story/page-8.jpg"
import p9 from "@/assets/projects/story/page-9.jpg"

const PAGES = [p1, p2, p3, p4, p5, p6, p7, p8, p9]

export default function CreativeStory() {
  const [index, setIndex] = useState(0)
  const last = PAGES.length - 1

  const go = (d: number) => setIndex((i) => Math.min(last, Math.max(0, i + d)))

  // Preload all pages so frame changes are instant.
  useEffect(() => {
    PAGES.forEach((src) => {
      const im = new Image()
      im.src = src
    })
  }, [])

  // Arrow-key navigation.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1)
      else if (e.key === "ArrowLeft") go(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <CreativePageShell
      tag="Narrative. May 2026"
      title="Between Worlds"
      intro="The liminal space between 2 worlds."
      glow="#e6c486"
      backTo="/projects/creative"
      backLabel="Back to creative"
    >
      <div className="mx-auto w-full max-w-4xl">
        <div
          className="relative overflow-hidden rounded-2xl border border-white/12 bg-black/30"
          style={{
            aspectRatio: "1440 / 1024",
            boxShadow: "0 0 60px color-mix(in srgb, var(--glow) 20%, transparent)",
          }}
        >
          <img
            src={PAGES[index]}
            className="absolute inset-0 h-full w-full select-none object-cover"
            draggable={false}
            alt={`Between Worlds — page ${index + 1} of ${PAGES.length}`}
          />

          {/* Previous — bottom left */}
          {index > 0 && (
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous page"
              className="absolute bottom-4 left-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-md transition-colors duration-300 hover:border-[var(--glow)]/80 hover:bg-black/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--glow)]"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}

          {/* Next — bottom right */}
          {index < last && (
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next page"
              className="absolute bottom-4 right-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-md transition-colors duration-300 hover:border-[var(--glow)]/80 hover:bg-black/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--glow)]"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}

          {/* Page indicator — bottom center */}
          <div className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/35 px-3 py-1 font-body text-xs tracking-widest text-white/80 backdrop-blur-md">
            {index + 1} / {PAGES.length}
          </div>
        </div>
      </div>
    </CreativePageShell>
  )
}
