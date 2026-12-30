import type { CityPageData } from "./types"
import { standardChips, guide } from "./shared"

// Public facts: eastern Mecklenburg County; known for larger lots, mature trees, golf-course
// communities and wooded parcels, with deliberately slow growth. No prices, no reviews.
export const mintHill: CityPageData = {
  slug: "mint-hill",
  name: "Mint Hill",
  county: "Mecklenburg County, NC",
  region: "Mint Hill",
  metadata: {
    title: "Artificial Turf Installation Mint Hill NC",
    description:
      "Artificial turf for Mint Hill's larger, wooded lots: lawns, dog runs and backyard putting greens. Built for clay and slopes. Free site visit and itemized quote.",
  },
  hero: {
    h1: "Artificial turf installation in Mint Hill, NC",
    lead: "Lawns, dog runs and putting greens for Mint Hill's bigger, more wooded lots. Every project is priced after a free site visit.",
    image: "/portfolio/backyard-pool-turf-pet-friendly.jpg",
    imageAlt: "Turf border around a pool and raised spa, with a black pergola and putting green flags behind it",
  },
  chips: standardChips,
  projectsTitle: "Recent lawn, pool and putting green projects",
  projects: [
    { image: "/portfolio/pool-water-feature-general-turf-backyard.jpg", alt: "Turf strips bordering a pool and spa on a stone deck, with a white pool house behind them", title: "Turf-edged pool and spa" },
    { image: "/portfolio/landscape-backyard-pet-friendly-turf.jpg", alt: "Turf lawn running between flower beds in a shaded, fenced backyard", title: "Shaded garden lawn" },
    { image: "/portfolio/artificial-turf-backyard-install-06.webp", alt: "Curved turf lawn bordered by river rock against a wooded backdrop", title: "Curved lawn by the woods" },
    { image: "/portfolio/artificial-turf-pool-surround-install-14.webp", alt: "Long turf strip beside an unfinished pool on an open lot", title: "Turf strip by a new pool" },
    { image: "/portfolio/basic-turf-installation-backyard.jpg", alt: "Turf lawn edged by stone slabs, running up to a black metal fence", title: "Stone-edged fenced lawn" },
    { image: "/portfolio/backyard-putting-green-turf.jpg", alt: "Kidney-shaped putting green with a boulder border under mature trees", title: "Boulder-edged putting green" },
  ],
  costFactors: [
    { title: "How much you turf", body: "On a big lot, most people turf the part they actually use, like a play area, a dog run or a putting green, not the whole yard." },
    { title: "Wooded edges", body: "Lots that back onto woods mean roots, leaf drop and shade to plan around." },
    { title: "Slope and grading", body: "Rolling lots need regrading so the base sits level and water runs off." },
    { title: "Clay and drainage", body: "Piedmont clay drains slowly, so the base has to carry water away from the turf." },
    { title: "Distance from the driveway", body: "The farther the turf area is from where a truck can park, the more material gets moved by hand." },
  ],
  installerQuestions: [
    "Which part of my yard gets the most out of turf?",
    "How will the base handle the slope?",
    "What happens with leaves from the woods?",
    "Where will water drain off the turf?",
    "Is the quote itemized into base, drainage, turf, infill and labor?",
    "How will you get materials to the back of the lot?",
  ],
  faqs: [
    { question: "Should I turf my whole yard?", answer: "On most Mint Hill lots, no. Homeowners usually turf the areas they use most, like the play space, the dog run or a putting green, and leave the rest natural. We'll show you where it pays off at the site visit." },
    { question: "What about leaves from nearby woods?", answer: "Turf handles them fine. A leaf blower clears them in a few minutes, and a well-drained base won't hold the wet debris that smothers grass." },
    { question: "Can you build a putting green on a sloped lot?", answer: "Yes. We grade and build up the base, sometimes with a small retaining edge, so the green plays true." },
    { question: "Is turf safe for kids and dogs?", answer: "Yes. Play and pet areas use pet-safe infill over a free-draining base, and the yard won't turn to mud after rain." },
  ],
  guides: [guide.greens, guide.dogs],
  nearby: [
    { label: "Matthews", href: "/matthews" },
    { label: "Indian Trail", href: "/indian-trail" },
    { label: "Charlotte", href: "/charlotte" },
    { label: "Concord", href: "/concord" },
  ],
}
