import type { CityPageData } from "./types"
import { standardChips, guide } from "./shared"

// Public facts: southeast Mecklenburg County; historic downtown; established neighborhoods such as
// Sardis Plantation and Sardis Forest with mature trees and larger lots. No prices, no reviews.
export const matthews: CityPageData = {
  slug: "matthews",
  name: "Matthews",
  county: "Mecklenburg County, NC",
  region: "Matthews",
  metadata: {
    title: "Artificial Turf Installation Matthews NC",
    description:
      "Artificial turf for Matthews homes, from downtown to Sardis Plantation. Built for clay soil, mature trees and HOA review. Free site visit and itemized quote.",
  },
  hero: {
    h1: "Artificial turf installation in Matthews, NC",
    lead: "Lawns, dog yards and putting greens for Matthews homes, from older lots under mature trees to newer neighborhoods. Every project is priced after a free site visit.",
    image: "/portfolio/putting-green-hardscape-backyard.jpg",
    imageAlt: "Backyard putting green with flags, edged in natural stone under mature trees",
  },
  chips: standardChips,
  projectsTitle: "Recent lawn, courtyard and putting green projects",
  projects: [
    { image: "/portfolio/putting-green-night-lights.jpg", alt: "Putting green at dusk with lit cups and flags, beside a paver patio", title: "Lit putting green at dusk" },
    { image: "/portfolio/residential-backyard-artificial-turf-landscaping.jpg", alt: "Crew member walking a finished turf lawn bordered by a block wall and plantings", title: "Walled backyard lawn" },
    { image: "/portfolio/artificial-turf-courtyard-install-01.webp", alt: "Gated courtyard with square paver stepping stones set in turf", title: "Courtyard with stepping pavers" },
    { image: "/portfolio/artificial-turf-pool-surround-install-04.webp", alt: "Turf lawn and a narrow turf strip set into a stone pool deck beside a white brick building", title: "Pool-deck lawn" },
    { image: "/portfolio/deck-general-turf-pet-friendly.jpg", alt: "Fenced turf lawn beside a home, with woods behind it", title: "Fenced lawn by the woods" },
    { image: "/portfolio/artificial-turf-backyard-install-03.webp", alt: "Turf lawn behind a navy two-story home", title: "New backyard lawn" },
  ],
  costFactors: [
    { title: "Shade and roots", body: "Established neighborhoods like Sardis Plantation have mature trees. Grass struggles in that shade and turf doesn't, but the base has to be built around the roots." },
    { title: "Clay and drainage", body: "Matthews sits on the same slow-draining Piedmont clay as the rest of the county, so the base and the runoff path drive most of the work." },
    { title: "Fences and gates", body: "Backyards reached through a single gate mean stone and turf rolls are carried in by hand." },
    { title: "Pets", body: "A dog yard needs antimicrobial infill and a base that flushes liquid down and away." },
    { title: "Edges and hardscape", body: "Patios, walkways and garden beds each take extra cutting to finish cleanly." },
  ],
  installerQuestions: [
    "How will you work around my tree roots?",
    "How deep is the base, and what aggregate are you using?",
    "Where does the water go when it rains hard?",
    "What infill will you use for my dog?",
    "Is the quote itemized into base, drainage, turf, infill and labor?",
    "Will you prepare my HOA submission if I need one?",
  ],
  faqs: [
    { question: "Can turf go under mature trees?", answer: "Yes, and shady yards are where turf helps most, since grass rarely fills in there. We hand-dig around major roots, and you'll still blow leaves off in the fall." },
    { question: "Is turf a good fit for a dog yard?", answer: "Yes. A pet installation uses antimicrobial infill and a free-draining base, so urine drains through instead of sitting in the summer humidity." },
    { question: "Do I need HOA approval?", answer: "If your neighborhood has an HOA, usually yes. North Carolina leaves it to each community's covenants, and we prepare the specs, samples and site plan for the review." },
    { question: "Does artificial turf get hot in summer?", answer: "In full afternoon sun it gets warmer than grass. Heat-reducing infill and a quick rinse help, and shaded yards stay much cooler." },
  ],
  guides: [guide.dogs, guide.hoa],
  nearby: [
    { label: "Mint Hill", href: "/mint-hill" },
    { label: "Indian Trail", href: "/indian-trail" },
    { label: "Charlotte", href: "/charlotte" },
    { label: "Waxhaw", href: "/waxhaw" },
  ],
}
