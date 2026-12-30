import type { CityPageData } from "./types"
import { standardChips, guide } from "./shared"

// Public facts: Mecklenburg County; neighborhoods include Myers Park and Dilworth (mature oaks,
// older homes), SouthPark and Ballantyne. Red clay, rainfall, HOA and season details come from
// the site's own Charlotte guides. No prices, no reviews.
export const charlotte: CityPageData = {
  slug: "charlotte",
  name: "Charlotte",
  county: "Mecklenburg County, NC",
  region: "Charlotte",
  metadata: {
    title: "Artificial Turf Installation Company Charlotte NC",
    description:
      "Artificial turf for Charlotte homes and businesses, from Myers Park to Ballantyne. Built for red clay and HOA review. Free site visit and itemized quote.",
  },
  hero: {
    h1: "Artificial turf installation in Charlotte, NC",
    lead: "Backyards, dog runs, putting greens and commercial spaces across Charlotte, each on a base engineered for Piedmont red clay. Every project is priced after a free site visit.",
    image: "/portfolio/artificial-turf-backyard-install-07.webp",
    imageAlt: "Turf lawn wrapping a modern black-and-white farmhouse with landscaped beds",
  },
  chips: standardChips,
  projectsTitle: "Recent pool, lawn and driveway projects",
  projects: [
    { image: "/portfolio/artificial-turf-pool-surround-install-05.webp", alt: "Turf squares framed in pavers beside a pool behind a white home", title: "Turf and paver grid by the pool" },
    { image: "/portfolio/driveway-concrete-general-turf.jpg", alt: "Concrete driveway pads separated by turf strips, next to a brick-paved section", title: "Driveway with turf joints" },
    { image: "/portfolio/turf-pro-worker-commercial-pool-installation.jpg", alt: "Crew member walking newly laid turf beside a gray stone base at a fenced site", title: "New turf going down" },
    { image: "/portfolio/artificial-turf-backyard-install-08.webp", alt: "Turf lawn behind a black-and-white farmhouse, edged by river rock", title: "Lawn edged in river rock" },
    { image: "/portfolio/artificial-turf-pool-surround-install-10.webp", alt: "Turf lawn along a new rectangular pool behind a modern two-story home", title: "Lawn along a new pool" },
    { image: "/portfolio/artificial-turf-sports-field-install-01.webp", alt: "Turf playing field with a soccer goal at the edge of the woods", title: "Turf soccer field" },
  ],
  costFactors: [
    { title: "Red clay base work", body: "Charlotte's clay drains slowly, so most yards need a deeper, free-draining stone base and a planned path for runoff. That base is most of the job." },
    { title: "Mature trees", body: "Older neighborhoods like Myers Park and Dilworth have big oaks. Working around roots and shade means more hand excavation and careful edging." },
    { title: "Tight urban lots", body: "Townhomes and infill lots often leave no room for equipment, so stone and turf move in by hand." },
    { title: "HOA requirements", body: "Many planned communities, from Ballantyne to Highland Creek, review exterior changes and can set the product, color and edging." },
    { title: "What the space is for", body: "A dog run, a putting green and a business patio each need different turf, infill and drainage." },
  ],
  installerQuestions: [
    "How deep will you dig on my clay, and what stone goes back in?",
    "Where does the water go after a summer thunderstorm?",
    "How will you protect the roots of my mature trees?",
    "Will you handle my HOA's architectural review?",
    "Is the quote itemized into base, drainage, turf, infill and labor?",
    "Who will actually be on site during the install?",
  ],
  faqs: [
    { question: "Does artificial turf work on Charlotte's red clay?", answer: "Yes, if the base is built for it. Clay drains slowly and the region gets about 43 inches of rain a year, so we excavate, build a compacted, free-draining stone base and give water a path off the yard." },
    { question: "Will my HOA allow artificial turf?", answer: "North Carolina has no state law that forces an HOA to allow or ban turf, so it comes down to your community's covenants and architectural review. We prepare the specs, samples and site plan the board asks for." },
    { question: "When is the best time to install in Charlotte?", answer: "We install year-round. Fall is the easiest season, with drier soil and mild temperatures. Spring is the busiest, so it pays to book early." },
    { question: "Do you install turf for businesses?", answer: "Yes. Along with homes, we install turf on patios, play areas, rooftops and other commercial spaces." },
  ],
  guides: [guide.clay, guide.hoa, guide.season],
  nearby: [
    { label: "Matthews", href: "/matthews" },
    { label: "Huntersville", href: "/huntersville" },
    { label: "Concord", href: "/concord" },
    { label: "Mint Hill", href: "/mint-hill" },
  ],
}
