import type { CityPageData } from "./types"
import { standardChips, guide } from "./shared"

// Public facts: Cabarrus County, northeast of Charlotte; neighborhoods include Afton Village
// (compact, walkable), Christenbury and the Concord section of Highland Creek (master-planned),
// and established areas with larger wooded lots. No prices, no reviews.
export const concord: CityPageData = {
  slug: "concord",
  name: "Concord",
  county: "Cabarrus County, NC",
  region: "Concord",
  metadata: {
    title: "Artificial Turf Installation Concord NC",
    description:
      "Artificial turf for Concord homes and businesses, from Afton Village to Christenbury. Built for clay soil and HOA review. Free site visit and itemized quote.",
  },
  hero: {
    h1: "Artificial turf installation in Concord, NC",
    lead: "Lawns, pet areas, putting greens and commercial turf across Concord and Cabarrus County. Every project is priced after a free site visit.",
    image: "/portfolio/artificial-turf-backyard-install-05.webp",
    imageAlt: "Long fenced backyard with a new turf lawn, a shed and a detached garage",
  },
  chips: standardChips,
  projectsTitle: "Recent residential projects",
  projects: [
    { image: "/portfolio/residential-putting-green-modern-home.jpg", alt: "Turf strip with two large stepping pavers between a concrete driveway and a white brick home", title: "Turf strip by the driveway" },
    { image: "/portfolio/artificial-turf-backyard-install-04.webp", alt: "Turf lawn behind a brick home, bordered by a bed of reddish rock", title: "Lawn behind a brick home" },
    { image: "/portfolio/artificial-turf-putting-green-night-01.webp", alt: "Putting green beside a stone patio, lit at dusk behind a modern home", title: "Patio and putting green at dusk" },
    { image: "/portfolio/backyard-playground-general-turf.jpg", alt: "Turf lawn curving through a shaded, wooded backyard", title: "Wooded backyard lawn" },
    { image: "/portfolio/artificial-turf-pool-surround-install-01.webp", alt: "Turf lawn with stepping pavers beside a pool and covered outdoor kitchen", title: "Pool and patio lawn" },
    { image: "/portfolio/artificial-turf-putting-green-install-10.webp", alt: "Round putting green with yellow flags in a backyard behind a ranch home", title: "Backyard putting green" },
  ],
  costFactors: [
    { title: "Lot type", body: "Compact lots in walkable communities like Afton Village are small but tight to work in. Bigger, wooded lots in established neighborhoods take more grading." },
    { title: "Clay and drainage", body: "Cabarrus County sits on slow-draining Piedmont clay, so the base and the path water takes off the yard drive most of the work." },
    { title: "HOA review", body: "Master-planned communities like Christenbury and Highland Creek typically review exterior changes." },
    { title: "Commercial use", body: "Patios, play areas and dog yards for businesses need denser turf and drainage built for heavy traffic." },
    { title: "Access", body: "Narrow side yards and single gates mean more material moved in by hand." },
  ],
  installerQuestions: [
    "How deep is the base on my clay?",
    "Where will the water drain?",
    "Will you prepare my HOA submission?",
    "Which turf holds up to heavy foot traffic?",
    "Is the quote itemized into base, drainage, turf, infill and labor?",
    "Can you schedule the work around my business hours?",
  ],
  faqs: [
    { question: "Do you install commercial turf in Concord?", answer: "Yes. Along with homes, we install turf for patios, play areas, dog yards and other commercial spaces." },
    { question: "Will my HOA approve artificial turf?", answer: "It depends on your community's covenants. North Carolina has no state law that forces an HOA to allow or ban turf, so we prepare the specs, samples and site plan for the review." },
    { question: "Is turf worth it for a small yard?", answer: "Often more than for a big one. With no room to store a mower and every square foot in use, a small turf yard stays clean and usable all year." },
    { question: "How does turf handle heavy rain?", answer: "Water drains through the turf backing into the stone base. On clay, that base has to be built to carry water away, which is the most important part of any install here." },
  ],
  guides: [guide.clay, guide.hoa, guide.dogs],
  nearby: [
    { label: "Huntersville", href: "/huntersville" },
    { label: "Mint Hill", href: "/mint-hill" },
    { label: "Charlotte", href: "/charlotte" },
    { label: "Davidson", href: "/davidson" },
  ],
}
