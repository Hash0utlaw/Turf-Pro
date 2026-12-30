import type { CityPageData } from "./types"
import { standardChips, guide } from "./shared"

// Public facts: Union County's largest municipality; planned communities include Brandon Oaks
// and Bonterra Village; many newer neighborhoods. No prices, no reviews.
export const indianTrail: CityPageData = {
  slug: "indian-trail",
  name: "Indian Trail",
  county: "Union County, NC",
  region: "Indian Trail",
  metadata: {
    title: "Artificial Turf Installation Indian Trail NC",
    description:
      "Artificial turf for Indian Trail homes, from Brandon Oaks to Bonterra Village. Built for clay soil and HOA review. Free site visit and itemized quote.",
  },
  hero: {
    h1: "Artificial turf installation in Indian Trail, NC",
    lead: "Backyards, play areas, dog runs and putting greens for Indian Trail's growing neighborhoods. Every project is priced after a free site visit.",
    image: "/portfolio/putting-green-pool-landscape-bighome.jpg",
    imageAlt: "Backyard putting green with white flags and two sand bunkers behind a large gray home",
  },
  chips: standardChips,
  projectsTitle: "Recent putting green, lawn and side-yard projects",
  projects: [
    { image: "/portfolio/playground-putting-green-pet-friendly.jpg", alt: "Putting green in front of a wooden backyard play set", title: "Putting green by the play set" },
    { image: "/portfolio/backyard-putting-green-genaral-turf.jpg", alt: "Small backyard putting green beside a shed and a modern blue home", title: "Compact putting green" },
    { image: "/portfolio/general-turf-installation.jpg", alt: "Crew member spreading infill over a new putting green", title: "Infill going down" },
    { image: "/portfolio/artificial-turf-installation-in-progress-02.webp", alt: "New turf lawn framed by pale stone walkways beside a modern home", title: "Lawn framed by walkways" },
    { image: "/portfolio/hardscape-basic-turf-backyard.jpg", alt: "Curved turf lawn bordered by a paver patio and a wood fence", title: "Lawn beside a paver patio" },
    { image: "/portfolio/artificial-turf-side-yard-install-03.webp", alt: "Small turf side yard next to an air conditioning unit and a privacy fence", title: "Side-yard lawn" },
  ],
  costFactors: [
    { title: "New-construction soil", body: "Newer lots often have compacted fill and leftover construction debris that has to come out before the base goes in." },
    { title: "Clay and drainage", body: "Union County clay drains slowly, so the base and the path water takes off the yard drive most of the work." },
    { title: "HOA rules", body: "Planned communities like Brandon Oaks and Bonterra Village typically have architectural guidelines that can set the product, color and where turf is allowed." },
    { title: "Fenced backyards", body: "Access through one gate means more stone and turf carried in by hand." },
    { title: "What the space is for", body: "Kids' play areas, dog runs and putting greens each need different turf, infill and padding." },
  ],
  installerQuestions: [
    "What will you remove before building the base?",
    "How deep is the base on my clay?",
    "Where will the water go when it storms?",
    "Will you prepare my HOA submission?",
    "Is the quote itemized into base, drainage, turf, infill and labor?",
    "What infill and padding will you use for kids and dogs?",
  ],
  faqs: [
    { question: "Will my Indian Trail HOA approve turf?", answer: "Many planned communities here review exterior changes. North Carolina has no state law that forces an HOA to allow or ban turf, so it comes down to your covenants. We prepare the product specs, samples and site plan for you." },
    { question: "My home is new construction. Does that change anything?", answer: "It changes the prep. New lots often have compacted fill and buried debris, so we excavate, clean it out and build a proper base before any turf goes down." },
    { question: "Is turf good for a play area?", answer: "Yes. It stays usable after rain and doesn't turn to mud. Under play equipment we install a shock pad beneath the turf, matched to the fall height of your equipment." },
    { question: "Can turf fix a muddy backyard?", answer: "Usually, yes. Mud means clay that holds water. A turf install replaces the top layer with a free-draining stone base, so the yard dries much faster after storms." },
  ],
  guides: [guide.playground, guide.hoa],
  nearby: [
    { label: "Matthews", href: "/matthews" },
    { label: "Mint Hill", href: "/mint-hill" },
    { label: "Waxhaw", href: "/waxhaw" },
    { label: "Charlotte", href: "/charlotte" },
  ],
}
