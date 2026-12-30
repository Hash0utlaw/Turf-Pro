// Shared shape for every city landing page rendered by components/city/city-page.tsx.
// Content rules: no prices or price ranges, no reviews or ratings, and every local
// claim must be backed by the site's own content for that town.

export interface CityImage {
  /** Path under /public, e.g. "/portfolio/example.webp" */
  src: string
  alt: string
}

export interface CityProject {
  image: string
  alt: string
  title: string
  /** Only shown when set. */
  town?: string
}

export interface CityCostFactor {
  title: string
  body: string
}

export interface CityFaq {
  question: string
  answer: string
}

/** A hero chip: plain text, or text that links somewhere (opens in a new tab if external). */
export type CityChip = string | { label: string; href: string }

export interface CityNearbyLink {
  label: string
  href: string
}

export interface CityPageData {
  /** URL slug, e.g. "mooresville" → /mooresville */
  slug: string
  /** Display name, e.g. "Mooresville" */
  name: string
  /** e.g. "Iredell County, NC" */
  county: string
  /** e.g. "Lake Norman" */
  region: string
  metadata: {
    /** Page title (the root layout appends " | Atlantic Turf Specialists"). */
    title: string
    description: string
  }
  hero: {
    h1: string
    lead: string
    image: string
    imageAlt: string
  }
  chips: CityChip[]
  /** Heading for the projects section. Defaults to "Recent projects". */
  projectsTitle?: string
  projects: CityProject[]
  costFactors: CityCostFactor[]
  installerQuestions: string[]
  faqs: CityFaq[]
  nearby: CityNearbyLink[]
  /** Related blog guides, shown under the FAQ. Never link price guides here. */
  guides?: CityNearbyLink[]
  /** Schema type for areaServed. "Place" for regions like Lake Norman. Defaults to "City". */
  areaServedType?: "City" | "Place"
}
