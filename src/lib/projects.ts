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
  medium: string
  year: string
  /** CSS gradient stand-in for cover art until real images are added. */
  cover: string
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

export const CREATIVE_PROJECTS: CreativeProject[] = [
  {
    title: "Solstice",
    medium: "Identity & art direction",
    year: "2025",
    cover: "radial-gradient(120% 120% at 20% 10%, #ffd2ef, #ff8fd0 40%, #a45cff 80%, #2b2350)",
  },
  {
    title: "Whiteout",
    medium: "Editorial photography",
    year: "2024",
    cover: "linear-gradient(160deg, #e9f2fb, #bcd6f0 50%, #5b7fa6)",
  },
  {
    title: "Emberfield",
    medium: "Motion & type",
    year: "2024",
    cover: "radial-gradient(120% 100% at 50% 110%, #ffcf86, #ff9e57 40%, #b65b8e 75%, #2a3a63)",
  },
  {
    title: "Tidewater",
    medium: "Brand system",
    year: "2023",
    cover: "linear-gradient(160deg, #0a2a4a, #2fa6d6 70%, #c9f1ff)",
  },
  {
    title: "Lantern",
    medium: "Packaging & print",
    year: "2023",
    cover: "radial-gradient(110% 110% at 70% 20%, #fff0c2, #ffb86b 45%, #8e4b6e 85%, #221a33)",
  },
  {
    title: "Mirage",
    medium: "Web & interaction",
    year: "2022",
    cover: "linear-gradient(150deg, #a45cff, #6a8cff 55%, #8ecbff)",
  },
]
