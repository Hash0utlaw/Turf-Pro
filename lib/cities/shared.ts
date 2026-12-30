// Shared hero chips for every city page (same as Mooresville).
import { googleProfileUrl } from "@/lib/reviews"
import type { CityChip } from "./types"

export const standardChips: CityChip[] = [
  { label: "Rated 5.0 on Google", href: googleProfileUrl },
  "Licensed & insured",
  "Free site visit",
  "Talk to the owner, not a sales rep",
]

export const guide = {
  hoa: { label: "HOA approval for artificial turf in the Charlotte area", href: "/blog/artificial-turf-hoa-approval-charlotte-nc" },
  clay: { label: "Why base prep decides whether turf lasts on red clay", href: "/blog/artificial-turf-charlotte-red-clay-soil-base-preparation" },
  pool: { label: "Poolside turf for Charlotte and Lake Norman pool owners", href: "/blog/poolside-artificial-turf-charlotte-lake-norman-guide" },
  dogs: { label: "Keeping a turf dog yard fresh in summer humidity", href: "/blog/artificial-turf-dog-odor-charlotte-nc" },
  season: { label: "The best time of year to install artificial turf", href: "/blog/best-time-to-install-artificial-turf-charlotte-nc" },
  greens: { label: "Custom backyard putting greens: the complete guide", href: "/blog/custom-putting-greens-charlotte-nc-complete-guide-2025" },
  playground: { label: "Playground turf and fall-height safety", href: "/blog/playground-turf-safety-fall-height-charlotte-schools-churches" },
}
