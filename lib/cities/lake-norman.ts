import type { CityPageData } from "./types"
import { standardChips, guide } from "./shared"

// Region page. Public facts: NC's largest man-made lake; touches Mecklenburg, Iredell,
// Lincoln and Catawba counties; Duke Energy manages the shoreline. No prices, no reviews.
export const lakeNorman: CityPageData = {
  slug: "lake-norman",
  name: "Lake Norman",
  county: "North Carolina",
  region: "Lake Norman",
  areaServedType: "Place",
  metadata: {
    title: "Artificial Turf Installation Lake Norman NC",
    description:
      "Artificial turf for Lake Norman homes in Cornelius, Davidson, Huntersville and Mooresville. Built for shorelines, slopes and HOA review. Free site visit.",
  },
  hero: {
    h1: "Artificial turf installation around Lake Norman",
    lead: "Waterfront lawns, pool surrounds and putting greens for homes on North Carolina's largest man-made lake. Every project is priced after a free site visit.",
    image: "/portfolio/pool-hardscape-general-turf-bighome.jpg",
    imageAlt: "Aerial view of a large backyard with a pool and spa, a wide turf lawn and a fire pit patio",
  },
  chips: standardChips,
  projectsTitle: "Recent pool, putting green and terrace projects",
  projects: [
    { image: "/portfolio/artificial-turf-putting-green-install-15.webp", alt: "Putting green with white flags beside a white vinyl privacy fence, with trees behind it", title: "Long green by the fence" },
    { image: "/portfolio/backyard-pool-pet-friendly-general-turf.jpg", alt: "Turf lawn beside a rectangular pool with the lake and docks beyond the trees", title: "Pool lawn above the water" },
    { image: "/portfolio/rooftop-general-turf-low-maintenance.jpg", alt: "Turf on a commercial rooftop terrace with lounge seating and a plank walkway", title: "Rooftop terrace" },
    { image: "/portfolio/artificial-turf-pool-surround-install-09.webp", alt: "Putting green set into turf beside a deck, with a pool behind it", title: "Deck-side putting green" },
    { image: "/portfolio/artificial-turf-pool-surround-install-06.webp", alt: "Turf squares framed in stone pavers along a pool, seen from a raised deck", title: "Turf squares by the pool" },
    { image: "/portfolio/artificial-turf-putting-green-install-13.webp", alt: "Backyard putting green under tall hardwoods at the edge of a wooded lot", title: "Putting green under the trees" },
  ],
  costFactors: [
    { title: "Shoreline slopes", body: "Most waterfront lots fall toward the lake, which means more excavation, more compaction and sometimes a retaining edge to hold the base." },
    { title: "Shoreline rules", body: "Duke Energy manages the lake's shoreline, and its guidelines and local buffers can limit what changes close to the water." },
    { title: "Four counties, different rules", body: "The lake touches Mecklenburg, Iredell, Lincoln and Catawba counties, and local and HOA requirements vary from shore to shore." },
    { title: "Docks, decks and pools", body: "Clean transitions to dock paths, decks and pool coping take extra cutting and materials rated for splash and sun." },
    { title: "Access", body: "Narrow lake lots and steep driveways often mean stone and turf rolls are carried in by hand." },
  ],
  installerQuestions: [
    "Have you checked Duke Energy's shoreline guidelines for my lot?",
    "How will you keep runoff and base material out of the lake?",
    "How will the base hold on my slope?",
    "Is the turf rated for chlorine or saltwater splash?",
    "Is the quote itemized into base, drainage, turf, infill and labor?",
    "Which county and HOA rules apply to my lot?",
  ],
  faqs: [
    { question: "Can turf go right up to the water?", answer: "Often not all the way. Duke Energy's shoreline guidelines and local buffers can limit changes near the water, and the rules vary by lot. We check yours before we design anything." },
    { question: "Will turf hold up to lake humidity and summer storms?", answer: "Yes, with the right base. Water drains through the turf into a compacted stone base, and on clay that base has to carry water away from the yard and away from the lake." },
    { question: "Is turf a good fit for a dock-side lawn?", answer: "Yes. Grass along a dock path takes constant wet feet and shade and rarely recovers. Turf handles both, and a pet-ready base works for dogs coming out of the water." },
    { question: "Do I need HOA approval?", answer: "Most lake communities review exterior changes. North Carolina has no state law that forces an HOA to allow or ban turf, so it comes down to your covenants. We prepare the specs, samples and site plan for the review." },
  ],
  guides: [guide.pool, guide.hoa],
  nearby: [
    { label: "Mooresville", href: "/mooresville" },
    { label: "Cornelius", href: "/cornelius" },
    { label: "Davidson", href: "/davidson" },
    { label: "Huntersville", href: "/huntersville" },
  ],
}
