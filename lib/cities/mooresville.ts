import type { CityPageData } from "./types"
import { standardChips, guide } from "./shared"

// Every local claim here comes from the site's Mooresville guide
// (lib/blog-posts-local-seo.tsx, slug "artificial-turf-cost-mooresville-nc").
// No prices, no reviews or ratings.
export const mooresville: CityPageData = {
  slug: "mooresville",
  name: "Mooresville",
  county: "Iredell County, NC",
  region: "Lake Norman",
  metadata: {
    // Kept identical to the previous page title to avoid ranking churn.
    title: "Artificial Turf Installation Mooresville NC | Lake Norman",
    description:
      "Lakefront lawns, putting greens and pool surrounds in Mooresville, NC. Built for slopes, clay and HOA review. Free site visit and itemized quote.",
  },
  hero: {
    h1: "Artificial turf installation in Mooresville, NC",
    lead: "Lawns, putting greens and pool surrounds for Lake Norman homes. Engineered for slopes, clay and HOA review. Every project is priced after a free site visit.",
    image: "/portfolio/artificial-turf-putting-green-lakefront-03.webp",
    imageAlt: "Artificial turf putting green among tall trees on a lakefront lot, with the lake behind it",
  },
  chips: standardChips,
  projectsTitle: "Recent lawn, pool and lakeside projects",
  projects: [
    {
      image: "/portfolio/bighome-pool-lake-landscape-hardscape-turf.jpg",
      alt: "Artificial turf lawn around a modern pool and spa, with the lake beyond the back fence",
      title: "Pool surround to the lake",
    },
    {
      image: "/portfolio/artificial-turf-putting-green-lakefront-04.webp",
      alt: "Backyard putting green set among mature trees, edged with mulch beds",
      title: "Putting green under tall trees",
    },
    {
      image: "/portfolio/artificial-turf-installation-in-progress-01.webp",
      alt: "Crew member brushing a new turf lawn in front of autumn woods",
      title: "Brushing in a new lawn",
    },
    {
      image: "/portfolio/backyard-pet-friendly-lake-general-turf.jpg",
      alt: "Artificial turf lawn running to a fenced shoreline, with a covered boat dock on the lake",
      title: "Lawn to the dock",
    },
    {
      image: "/portfolio/pool-turf.jpg",
      alt: "Diamond-pattern pavers set in turf beside a pool and raised spa",
      title: "Diamond pavers by the spa",
    },
    {
      image: "/portfolio/pool-lake-hardscape-general-turf.jpg",
      alt: "Turf lawn sloping from a raised stone spa to a lake with docks",
      title: "Lawn from the spa to the lake",
    },
  ],
  costFactors: [
    {
      title: "Slope and base prep",
      body: "A yard that falls toward the water needs more excavation and aggregate, sometimes a small retaining edge, to keep the base in place.",
    },
    {
      title: "Drainage",
      body: "On clay and near the shoreline, water has to leave in the right direction. That can mean extra grading or a perimeter drain.",
    },
    {
      title: "Access",
      body: "Narrow side yards and steep peninsula driveways mean more hand-carrying of stone and equipment.",
    },
    {
      title: "Edges and hardscape",
      body: "Pool coping, pavers, dock paths and garden beds each take extra cutting to finish cleanly.",
    },
    {
      title: "Turf and infill",
      body: "Denser turf for heavy use, antimicrobial infill for dogs, cooling infill for full afternoon sun.",
    },
  ],
  installerQuestions: [
    "What base depth and aggregate will hold on my slope?",
    "Where will water drain, and how is runoff kept away from the shoreline?",
    "Have you checked shoreline and buffer rules for my lot?",
    "What is the turf's face weight, and what does the warranty cover?",
    "Is the quote itemized into base, drainage, turf, infill and labor?",
    "Will you prepare my HOA submission?",
  ],
  faqs: [
    {
      question: "Can turf go near the Lake Norman shoreline?",
      answer:
        "Often, yes. Duke Energy's shoreline guidelines and local buffers vary by lot, so we review them for your property before we design.",
    },
    {
      question: "Will my HOA approve it?",
      answer:
        "Communities like The Point, Langtree and Morrison Plantation typically require architectural review. We prepare the specs, edging details and site plan for you.",
    },
    {
      question: "How long until turf pays for itself?",
      answer:
        "Most Charlotte-area homeowners recover the cost in mowing, treatment and water savings within 4 to 6 years.",
    },
    {
      question: "Is it safe for dogs?",
      answer:
        "Yes. Pet installs use antimicrobial infill and a base built to flush liquid down and away, which matters in Lake Norman humidity.",
    },
  ],
  guides: [guide.pool, guide.hoa],
  nearby: [
    { label: "Lake Norman", href: "/lake-norman" },
    { label: "Davidson", href: "/davidson" },
    { label: "Cornelius", href: "/cornelius" },
    { label: "Huntersville", href: "/huntersville" },
  ],
}
