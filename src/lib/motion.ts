import type { Variants, Transition } from "motion/react"

export const easePortal: Transition["ease"] = [0.22, 1, 0.36, 1]

/** Page-level transition for the HOME scene: fly *through* the clicked portal. */
export function homeVariants(reduced: boolean): Variants {
  if (reduced) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 0.3 } },
      exit: { opacity: 0, transition: { duration: 0.25 } },
    }
  }
  return {
    initial: { opacity: 0, scale: 1.04 },
    animate: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: easePortal } },
    exit: {
      opacity: 0,
      scale: 1.9,
      filter: "blur(6px)",
      transition: { duration: 0.62, ease: easePortal },
    },
  }
}

/** Page-level transition for SUB-PAGES: settle in from a slight zoom, fade out. */
export function pageVariants(reduced: boolean): Variants {
  if (reduced) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 0.3 } },
      exit: { opacity: 0, transition: { duration: 0.25 } },
    }
  }
  return {
    initial: { opacity: 0, scale: 1.06, filter: "blur(8px)" },
    animate: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: easePortal },
    },
    exit: { opacity: 0, scale: 0.98, transition: { duration: 0.35, ease: easePortal } },
  }
}

/** Staggered entry for the home scene (title + portals). */
export function homeStagger(reduced: boolean): Variants {
  return {
    hidden: {},
    show: {
      transition: reduced
        ? { staggerChildren: 0 }
        : { delayChildren: 0.25, staggerChildren: 0.16 },
    },
  }
}

export function revealUp(reduced: boolean): Variants {
  if (reduced) {
    return { hidden: { opacity: 0 }, show: { opacity: 1 } }
  }
  return {
    hidden: { opacity: 0, y: 26 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easePortal } },
  }
}

export function portalReveal(reduced: boolean): Variants {
  if (reduced) {
    return { hidden: { opacity: 0 }, show: { opacity: 1 } }
  }
  // Opacity + blur only — no transform, so it never fights the portal's static
  // 3D pose or its positioning translate.
  return {
    hidden: { opacity: 0, filter: "blur(12px)" },
    show: {
      opacity: 1,
      filter: "blur(0px)",
      transition: { duration: 1.0, ease: easePortal },
    },
  }
}
