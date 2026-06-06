import { createContext, useContext, useState, type ReactNode } from "react"

interface PortalTransition {
  /** transform-origin string for the "fly through the portal" zoom, e.g. "32% 48%". */
  origin: string
  /** Record the clicked portal's viewport-center as the zoom origin. */
  setOriginFromRect: (rect: DOMRect) => void
}

const PortalTransitionContext = createContext<PortalTransition | null>(null)

export function PortalTransitionProvider({ children }: { children: ReactNode }) {
  const [origin, setOrigin] = useState("50% 50%")

  const setOriginFromRect = (rect: DOMRect) => {
    const cx = ((rect.left + rect.width / 2) / window.innerWidth) * 100
    const cy = ((rect.top + rect.height / 2) / window.innerHeight) * 100
    setOrigin(`${cx.toFixed(1)}% ${cy.toFixed(1)}%`)
  }

  return (
    <PortalTransitionContext.Provider value={{ origin, setOriginFromRect }}>
      {children}
    </PortalTransitionContext.Provider>
  )
}

export function usePortalTransition(): PortalTransition {
  const ctx = useContext(PortalTransitionContext)
  if (!ctx) throw new Error("usePortalTransition must be used within PortalTransitionProvider")
  return ctx
}
