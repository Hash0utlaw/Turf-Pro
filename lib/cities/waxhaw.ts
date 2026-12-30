import type { CityPageData } from "./types"
import { standardChips, guide } from "./shared"

// Public facts: southern Union County, south of Charlotte; master-planned communities include
// Millbridge, Cureton and Lawson; larger lots and rolling terrain toward the countryside.
// No prices, no reviews.
export const waxhaw: CityPageData = {
  slug: "waxhaw",
  name: "Waxhaw",
  county: "Union County, NC",
  region: "Waxhaw",
  metadata: {
    title: "Artificial Turf Installation Waxhaw NC",
    description:
      "Artificial turf for Waxhaw homes, from Millbridge and Cureton to larger lots. Pool surrounds, putting greens and lawns. Free site visit and itemized quote.",
  },
  hero: {
    h1: "Artificial turf installation in Waxhaw, NC",
    lead: "Pool surrounds, putting greens and lawns for Waxhaw's newer neighborhoods and larger lots. Every project is priced after a free site visit.",
    image: "/portfolio/artificial-turf-aerial-backyard-drone-06.webp",
    imageAlt: "Aerial view of a freeform pool with turf, a putting green and a play area in a walled backyard",
  },
  chips: standardChips,
  projectsTitle: "Recent pool and putting green projects",
  projects: [
    { image: "/portfolio/artificial-turf-aerial-putting-green-drone-03.webp", alt: "Putting green set among palms and river rock in a walled backyard", title: "Walled-yard putting green" },
    { image: "/portfolio/artificial-turf-pool-surround-install-08.webp", alt: "Diamond-pattern pavers set in turf leading to a pool, with new shrubs along the edge", title: "Diamond pavers to the pool" },
    { image: "/portfolio/pet-friendly-putting-green-backyard-general-turf.jpg", alt: "Putting green beside a large shade tree, with a wide lawn behind it", title: "Putting green by the big tree" },
    { image: "/portfolio/luxury-pool-turf-residential-backyard.jpg", alt: "Turf edging around a pool and spa with a fountain wall", title: "Pool and spa edging" },
    { image: "/portfolio/artificial-turf-putting-green-night-02.webp", alt: "Backyard putting green lit by cup lights at night", title: "Putting green with lighting" },
    { image: "/portfolio/artificial-turf-pool-surround-install-11.webp", alt: "Lattice of turf strips between pavers around a pool deck", title: "Turf lattice pool deck" },
  ],
  costFactors: [
    { title: "Pool surrounds", body: "Coping, pavers and tight curves take careful cutting, and poolside turf needs materials that hold up to chlorine, heat and splash." },
    { title: "How much you turf", body: "On larger lots, most people turf the spaces they use, like around the pool or a putting green, rather than the whole yard." },
    { title: "Rolling terrain", body: "Sloped yards need regrading so the base sits level and drains." },
    { title: "HOA guidelines", body: "Communities like Millbridge, Cureton and Lawson typically have architectural review." },
    { title: "Putting green features", body: "Contours, multiple cups, fringe and lighting all add to the build." },
  ],
  installerQuestions: [
    "Is your turf rated for chlorine or saltwater splash?",
    "How will you finish the edges against my coping?",
    "How warm will it get next to the pool in full sun?",
    "Will you prepare my HOA submission?",
    "Is the quote itemized into base, drainage, turf, infill and labor?",
    "Can my putting green have contours and lighting?",
  ],
  faqs: [
    { question: "Is artificial turf good around a pool?", answer: "Yes. It ends clippings in the skimmer and mud on the deck. Poolside turf needs fibers and backing that hold up to chlorine or saltwater splash, over a base that drains splash-out quickly." },
    { question: "Does poolside turf get hot?", answer: "It gets warmer than grass in full afternoon sun. Heat-reducing infill, lighter blends and a quick rinse before swimming help, and we'll talk through options for your exposure." },
    { question: "Can you light a backyard putting green?", answer: "Yes. We build greens with lighting for evening play." },
    { question: "Will my HOA allow turf?", answer: "Most Waxhaw communities review exterior changes. North Carolina leaves it to each community's covenants, and we prepare the specs, samples and site plan for the review." },
  ],
  guides: [guide.pool, guide.greens],
  nearby: [
    { label: "Indian Trail", href: "/indian-trail" },
    { label: "Matthews", href: "/matthews" },
    { label: "Charlotte", href: "/charlotte" },
    { label: "Mint Hill", href: "/mint-hill" },
  ],
}
