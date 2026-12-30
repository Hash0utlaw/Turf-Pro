import type { CityPageData } from "./types"
import { standardChips, guide } from "./shared"

// Public facts: northern Mecklenburg; Birkdale, NorthStone and Skybrook (rolling terrain).
// Clay-and-rock and planned-community details come from the site's Huntersville guide.
// No prices, no reviews.
export const huntersville: CityPageData = {
  slug: "huntersville",
  name: "Huntersville",
  county: "Mecklenburg County, NC",
  region: "Huntersville",
  metadata: {
    title: "Artificial Turf Installation Huntersville NC",
    description:
      "Artificial turf for Huntersville homes in Birkdale, Skybrook, NorthStone and beyond. Built for clay, rock and slopes. Free site visit and itemized quote.",
  },
  hero: {
    h1: "Artificial turf installation in Huntersville, NC",
    lead: "Lawns, putting greens and pool surrounds for Huntersville's golf and lake communities. Every project is priced after a free site visit.",
    image: "/portfolio/artificial-turf-putting-green-install-06.webp",
    imageAlt: "Curved turf lawn with a block retaining wall along one side and woods behind it",
  },
  chips: standardChips,
  projectsTitle: "Recent slope, pool and putting green projects",
  projects: [
    { image: "/portfolio/backyard-putting-green-basic-turf.jpg", alt: "Putting green on a tiered backyard held by block retaining walls above a paver patio", title: "Tiered green on a slope" },
    { image: "/portfolio/artificial-turf-putting-green-install-12.webp", alt: "Putting green and turf lawn beside a low block retaining wall, with a dark blue home behind them", title: "Long green beside a wall" },
    { image: "/portfolio/artificial-turf-pool-surround-install-12.webp", alt: "New turf lawn beside a pool still under construction, next to a white outbuilding", title: "Lawn for a new pool" },
    { image: "/portfolio/artificial-turf-putting-green-install-09.webp", alt: "Putting green beside a paver patio inside a fenced yard backed by pines", title: "Patio-side putting green" },
    { image: "/portfolio/privacy-fence-general-turf-backyard.jpg", alt: "Turf lawn running up to a retaining wall and privacy fence on a sloped lot", title: "Lawn against a retaining wall" },
    { image: "/portfolio/artificial-turf-putting-green-install-05.webp", alt: "Turf lawn held up by a curved block retaining wall beside a white three-story home", title: "Raised lawn on a curved wall" },
  ],
  costFactors: [
    { title: "Clay and rock", body: "Parts of Huntersville sit on clay with rock near the surface. Whether rock comes out or the base is built up over it changes the excavation." },
    { title: "Slopes", body: "Rolling communities like Skybrook mean more regrading and sometimes a retaining edge to keep the base level." },
    { title: "Wooded buffers", body: "Lots that back onto trees need root-aware digging and a plan for leaf drop." },
    { title: "Pools", body: "Coping, pavers and splash zones take careful cutting and poolside-rated turf." },
    { title: "HOA review", body: "Planned communities like Birkdale and NorthStone typically review exterior changes, which can set the product and placement." },
  ],
  installerQuestions: [
    "What happens if you hit rock while digging?",
    "How will the base hold on my slope?",
    "Where does the water go when it runs downhill?",
    "Will you prepare my HOA submission?",
    "Is the quote itemized into base, drainage, turf, infill and labor?",
    "How will you protect the trees along my property line?",
  ],
  faqs: [
    { question: "Can turf go on a sloped Huntersville yard?", answer: "Yes. We regrade and compact the base to hold on the slope, add a retaining edge where it's needed, and make sure runoff leaves the yard in the right direction." },
    { question: "What if there's rock in my yard?", answer: "We look for it at the site visit. Rock near the surface either comes out or we build the base up over it, and either way it's in the itemized quote before work starts." },
    { question: "Will my HOA approve artificial turf?", answer: "Most Huntersville planned communities review exterior changes. North Carolina leaves it to each community's covenants, and we prepare the specs, samples and site plan for you." },
    { question: "Can you build a putting green in my backyard?", answer: "Yes. We build custom backyard greens with contours, multiple cups and fringe, sized to your space and slope." },
  ],
  guides: [guide.hoa, guide.greens, guide.pool],
  nearby: [
    { label: "Cornelius", href: "/cornelius" },
    { label: "Davidson", href: "/davidson" },
    { label: "Mooresville", href: "/mooresville" },
    { label: "Concord", href: "/concord" },
  ],
}
