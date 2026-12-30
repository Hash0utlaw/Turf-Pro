import Link from "next/link"
import type { CityPageData } from "@/lib/cities/types"

/** Related blog guides, directly under the FAQ. Renders nothing when a city has none. */
export function CityGuides({ data }: { data: CityPageData }) {
  if (!data.guides?.length) return null

  return (
    // The negative margin pulls this up into the FAQ section's bottom padding (same background).
    <section aria-labelledby="helpful-guides" className="-mt-6 bg-background pb-16 md:-mt-12 md:pb-24">
      <div className="container max-w-3xl px-4 md:px-6">
        <h3 id="helpful-guides" className="text-xl font-semibold text-white">
          Helpful guides
        </h3>
        <ul className="mt-3">
          {data.guides.map((guide) => (
            <li key={guide.href}>
              <Link
                href={guide.href}
                className="inline-flex min-h-11 items-center py-2 font-medium text-turf-green-light underline-offset-4 hover:underline"
              >
                {guide.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
