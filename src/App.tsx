import { AnimatePresence } from "motion/react"
import { Routes, Route, Navigate, useLocation } from "react-router-dom"

import Home from "@/pages/Home"
import About from "@/pages/About"
import TechnicalProjects from "@/pages/TechnicalProjects"
import CreativeProjects from "@/pages/CreativeProjects"

export default function App() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects/technical" element={<TechnicalProjects />} />
        <Route path="/projects/creative" element={<CreativeProjects />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  )
}
