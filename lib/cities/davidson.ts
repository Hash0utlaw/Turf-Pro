import type { CityPageData } from "./types"
import { standardChips, guide } from "./shared"

// Public facts: historic college town (Davidson College, founded 1837); western edge follows
// Lake Norman; River Run country club community east of downtown. No prices, no reviews.
export const davidson: CityPageData = {
  slug: "davidson",
  name: "Davidson",
  county: "Mecklenburg County, NC",
  region: "Davidson",
  metadata: {
    title: "Artificial Turf Installation Davidson NC | Lake Norman",
    description:
      "Artificial turf for Davidson homes, from older lots near Main Street to River Run. Built for mature trees, clay and HOA review. Free site visit and quote.",
  },
  hero: {
    h1: "Artificial turf installation in Davidson, NC",
    lead: "Lawns, putting greens and pet areas for Davidson homes, from older lots near the college to newer neighborhoods east of town. Every project is priced after a free site visit.",
    image: "/portfolio/hardscape-pondrock-putting-green-woods.jpg",
    imageAlt: "Backyard putting green with sand bunkers, a river rock border and autumn trees",
  },
  chips: standardChips,
  projectsTitle: "Recent lawn and putting green projects",
  projects: [
    { image: "/portfolio/artificial-turf-putting-green-install-14.webp", alt: "Putting green with white flags in a fenced backyard behind a large tan home", title: "Green beside a curved patio" },
    { image: "/portfolio/backyard-turf.jpg", alt: "Turf lawn under tall shade trees beside a black metal fence", title: "Shaded backyard lawn" },
    { image: "/portfolio/residential-backyard-putting-green-flags.jpg", alt: "Putting green with several flags surrounded by mature trees", title: "Multi-cup putting green" },
    { image: "/portfolio/artificial-turf-putting-green-install-08.webp", alt: "Putting green inside a fenced backyard behind a brick home and tall pines", title: "Fenced-yard putting green" },
    { image: "/portfolio/backyard-tennis-court-putting-green-combo.jpg", alt: "Putting green in front of a backyard sport court with woods behind", title: "Green beside a sport court" },
    { image: "/portfolio/wooded-backyard-putting-green-turf.jpg", alt: "Long putting green with a yellow flag, two sand bunkers and a river rock border beside autumn woods", title: "Green at the tree line" },
  ],
  costFactors: [
    { title: "Mature trees", body: "Older lots near downtown and the college often have large trees, so we dig around roots and plan for shade and leaf drop." },
    { title: "Tight in-town lots", body: "Established yards can be small, with fences, gates and hardscape that mean more work by hand." },
    { title: "Clay and drainage", body: "Davidson sits on slow-draining Piedmont clay, so the base and the path water takes off the yard drive most of the work." },
    { title: "HOA review", body: "Country club communities like River Run typically review exterior changes, which can set the product and color." },
    { title: "Near the lake", body: "Homes on the western side of town near Lake Norman can face slopes toward the water and shoreline rules." },
  ],
  installerQuestions: [
    "How will you protect my tree roots?",
    "How much of the work will be done by hand on my lot?",
    "Where will water drain off the turf?",
    "Will you prepare my HOA submission?",
    "Is the quote itemized into base, drainage, turf, infill and labor?",
    "Which turf looks most natural next to an older home?",
  ],
  faqs: [
    { question: "Will turf look right next to an older home?", answer: "It can. A multi-tone blend with a natural pile height, and clean edges along beds and walkways, make the biggest difference. We bring samples to the site visit so you can compare them in your own light." },
    { question: "Can turf go in shade under big trees?", answer: "Yes. Shady yards are where turf helps most, since grass rarely fills in there. We dig around major roots and you'll still blow leaves off in the fall." },
    { question: "Will my HOA approve artificial turf?", answer: "If your neighborhood has an HOA, it usually reviews exterior changes. North Carolina leaves it to each community's covenants, and we prepare the specs, samples and site plan for you." },
    { question: "Can you build a small putting green?", answer: "Yes. A compact green fits most backyards, and we size the contours and cups to your space." },
  ],
  guides: [guide.hoa, guide.season, guide.greens],
  nearby: [
    { label: "Cornelius", href: "/cornelius" },
    { label: "Huntersville", href: "/huntersville" },
    { label: "Mooresville", href: "/mooresville" },
    { label: "Lake Norman", href: "/lake-norman" },
  ],
}
