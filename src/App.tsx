import { type CSSProperties } from "react"
import { AnimatePresence } from "motion/react"
import { Routes, Route, Navigate, useLocation } from "react-router-dom"

import Home from "@/pages/Home"
import About from "@/pages/About"
import TechnicalProjects from "@/pages/TechnicalProjects"
import CreativeProjects from "@/pages/CreativeProjects"
import CreativeHelloWorld from "@/pages/CreativeHelloWorld"
import CreativeStory from "@/pages/CreativeStory"
import CreativeHoodies from "@/pages/CreativeHoodies"
import blurBg from "@/assets/backdrop/website-backdrop.jpeg"

function getPageGlow(pathname: string) {
  if (pathname === "/projects/technical") return "#8ecbff"
  if (pathname === "/projects/creative/story") return "#e6c486"
  if (pathname === "/projects/creative/hoodies") return "#c79bff"
  if (pathname.startsWith("/projects/creative")) return "#ff8fd0"
  return "#ffd9a0"
}

export default function App() {
  const location = useLocation()
  const isHome = location.pathname === "/"
  const marginStyle = {
    ["--margin-glow" as string]: getPageGlow(location.pathname),
  } as CSSProperties

  return (
    <>
      {!isHome && (
        <div
          aria-hidden
          className="page-margin-backdrop pointer-events-none fixed inset-0 overflow-hidden"
          style={marginStyle}
        >
          <img
            src={blurBg}
            alt=""
            className="absolute inset-x-0 top-0 h-[60vh] w-full scale-110 object-cover opacity-25 blur-2xl"
          />
          <div className="page-margin-fade absolute inset-x-0 top-0 h-[60vh]" />
          <div className="page-margin-glow absolute left-1/2 top-0 h-[40vh] w-[80vw] -translate-x-1/2" />
          <div className="bg-grain absolute inset-0 opacity-[0.05] mix-blend-overlay" />
        </div>
      )}
      <div
        className={
          isHome
            ? "relative w-full overflow-hidden bg-[var(--color-bg-deep)]"
            : "relative w-full overflow-hidden bg-[var(--color-bg-deep)]"
        }
      >
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects/technical" element={<TechnicalProjects />} />
            <Route path="/projects/creative" element={<CreativeProjects />} />
            <Route path="/projects/creative/hello-world" element={<CreativeHelloWorld />} />
            <Route path="/projects/creative/story" element={<CreativeStory />} />
            <Route path="/projects/creative/hoodies" element={<CreativeHoodies />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </div>
    </>
  )
}
