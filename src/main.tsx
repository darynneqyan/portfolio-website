import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"

// Display: Fraunces (cinematic high-contrast serif)
import "@fontsource/fraunces/300.css"
import "@fontsource/fraunces/400.css"
import "@fontsource/fraunces/500.css"
import "@fontsource/fraunces/600.css"
import "@fontsource/fraunces/400-italic.css"
// Body: Hanken Grotesk (variable)
import "@fontsource-variable/hanken-grotesk/index.css"

import "./index.css"
import App from "./App.tsx"
import { PortalTransitionProvider } from "./lib/portal-transition.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <PortalTransitionProvider>
        <App />
      </PortalTransitionProvider>
    </BrowserRouter>
  </StrictMode>,
)
