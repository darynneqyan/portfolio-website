export interface TechProject {
  title: string
  blurb: string
  stack: string[]
  year: string
  repo?: string
  live?: string
}

export interface CreativeProject {
  title: string
  /** Optional secondary line shown under the title (overrides medium·year). */
  subtitle?: string
  medium: string
  year: string
  /** CSS gradient stand-in for cover art until real images are added. */
  cover: string
  /** Real cover image (thumbnail). When present, replaces the gradient. */
  image?: string
  /** If set, the card links to this detail route. */
  href?: string
}

export const TECH_PROJECTS: TechProject[] = [
  {
    title: "Aurora Engine",
    blurb:
      "A real-time data pipeline that ingests, transforms, and streams events with sub-second latency.",
    stack: ["TypeScript", "Rust", "Kafka", "Postgres"],
    year: "2025",
    repo: "#",
    live: "#",
  },
  {
    title: "Frostbyte CLI",
    blurb:
      "Developer tooling that scaffolds, lints, and ships projects from a single composable command.",
    stack: ["Go", "Cobra", "WASM"],
    year: "2024",
    repo: "#",
  },
  {
    title: "Glacier",
    blurb:
      "A cold-storage cache layer that keeps hot paths fast while archiving the long tail automatically.",
    stack: ["Python", "Redis", "S3"],
    year: "2024",
    repo: "#",
    live: "#",
  },
  {
    title: "Northlight",
    blurb:
      "An observability dashboard turning noisy telemetry into a calm, legible picture of system health.",
    stack: ["React", "D3", "ClickHouse"],
    year: "2023",
    live: "#",
  },
]

import helloWorldThumb from "@/assets/projects/hello-world-thumb.jpg"
import storyThumb from "@/assets/projects/story/cover-thumb.jpg"
import hoodiesThumb from "@/assets/projects/hoodies/thumb.jpg"

export const CREATIVE_PROJECTS: CreativeProject[] = [
  {
    title: "Hello World",
    subtitle: "Infographic: The inner workings of a computer",
    medium: "Data Design",
    year: "May 2025",
    cover: "radial-gradient(120% 120% at 30% 0%, #6a8cff, #a45cff 55%, #2b2350)",
    image: helloWorldThumb,
    href: "/projects/creative/hello-world",
  },
  {
    title: "Between Worlds",
    subtitle: "Narrative: the liminal space between 2 worlds",
    medium: "Illustrated story",
    year: "2025",
    cover: "linear-gradient(160deg, #d7c19a, #8a93b8 55%, #2b2f4a)",
    image: storyThumb,
    href: "/projects/creative/story",
  },
  {
    title: "Portal Hoodies",
    subtitle: "Apparel: Visual Frontiers S'26 Class Hoodies",
    medium: "Apparel design",
    year: "2025",
    cover: "linear-gradient(160deg, #d28cff, #6a8cff 55%, #14132b)",
    image: hoodiesThumb,
    href: "/projects/creative/hoodies",
  },
]
