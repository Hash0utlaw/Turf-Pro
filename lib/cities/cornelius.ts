import type { CityPageData } from "./types"
import { standardChips, guide } from "./shared"

// Public facts: Cornelius sits on Lake Norman's shoreline in northern Mecklenburg County;
// communities include The Peninsula, Crown Harbor, Jetton Cove and Antiquity. No prices, no reviews.
export const cornelius: CityPageData = {
  slug: "cornelius",
  name: "Cornelius",
  county: "Mecklenburg County, NC",
  region: "Cornelius",
  metadata: {
    title: "Artificial Turf Installation Cornelius NC | Lake Norman Area",
    description:
      "Artificial turf for Cornelius lake and golf homes, from The Peninsula to Antiquity. Built for shorelines and HOA review. Free site visit and itemized quote.",
  },
  hero: {
    h1: "Artificial turf installation in Cornelius, NC",
    lead: "Waterfront lawns, pool surrounds and putting greens for Cornelius homes along Lake Norman. Every project is priced after a free site visit.",
    image: "/portfolio/artificial-turf-pool-surround-install-07.webp",
    imageAlt: "Wide turf lawn between a pool and a black metal fence, with woods behind it",
  },
  chips: standardChips,
  projectsTitle: "Recent pool, patio and putting green projects",
  projects: [
    { image: "/portfolio/luxury-pool-backyard-artificial-turf.jpg", alt: "Turf border framing a pool and spa in a backyard shaded by tall pines", title: "Pool and spa surround" },
    { image: "/portfolio/pool-deck-artificial-turf-aerial-view.jpg", alt: "Turf meeting a curved stone pool coping, seen from above", title: "Turf against the pool coping" },
    { image: "/portfolio/commercial-turf-installation-workers.jpg", alt: "Three crew members rolling out turf over a gray stone base at a fenced site", title: "Rolling out the turf" },
    { image: "/portfolio/artificial-turf-luxury-estate-install-01.webp", alt: "Turf with diagonal paver stepping stones leading from a white farmhouse patio", title: "Paver walk set in turf" },
    { image: "/portfolio/artificial-turf-backyard-install-09.webp", alt: "Turf lawn between a pergola and a covered porch behind a dark-sided home", title: "Patio-to-porch lawn" },
    { image: "/portfolio/artificial-turf-putting-green-install-07.webp", alt: "Putting green with a yellow flag inside a black metal fence, lit at night", title: "Fenced green at night" },
  ],
  costFactors: [
    { title: "Waterfront slopes", body: "Lots running down to the lake need regrading, a firm base and a plan for runoff so nothing washes toward the water." },
    { title: "Shoreline rules", body: "Work near the water can fall under Duke Energy's shoreline guidelines, which can limit changes close to the lake." },
    { title: "Pool and deck edges", body: "Coping, pavers and decks take careful cutting, and poolside turf needs materials rated for splash and sun." },
    { title: "HOA review", body: "Communities like The Peninsula, Crown Harbor and Antiquity typically have architectural review that can set the product and where turf goes." },
    { title: "Access", body: "Narrow lake lots and steep driveways mean more stone and turf carried in by hand." },
  ],
  installerQuestions: [
    "Have you checked the shoreline rules for my lot?",
    "How will runoff be kept away from the lake?",
    "Is the turf rated for chlorine or saltwater splash?",
    "Will you prepare my HOA submission?",
    "Is the quote itemized into base, drainage, turf, infill and labor?",
    "How will you get materials to the water side of my lot?",
  ],
  faqs: [
    { question: "Can I put turf near the lake?", answer: "Often, yes. Duke Energy's shoreline guidelines and local buffers vary by lot, so we review them for your property before we design." },
    { question: "Is turf a good choice around a pool by the lake?", answer: "Yes. It ends clippings in the skimmer and mud on the deck. We use fibers and backing that hold up to chlorine or saltwater splash, over a base that drains splash-out quickly." },
    { question: "Will my HOA approve artificial turf?", answer: "Most Cornelius communities review exterior changes. North Carolina leaves it to each community's covenants, so we prepare the specs, samples and site plan the board asks for." },
    { question: "Does turf get hot in full sun by the water?", answer: "It gets warmer than grass in direct afternoon sun. Heat-reducing infill and a quick rinse help, and shaded areas stay much cooler." },
  ],
  guides: [guide.pool, guide.hoa],
  nearby: [
    { label: "Davidson", href: "/davidson" },
    { label: "Huntersville", href: "/huntersville" },
    { label: "Mooresville", href: "/mooresville" },
    { label: "Lake Norman", href: "/lake-norman" },
  ],
}
