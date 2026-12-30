import { Button } from "@/components/ui/button"
import { withArticle } from "@/lib/cities/text"
import type { CityPageData } from "@/lib/cities/types"
import { ESTIMATE_ANCHOR } from "./city-hero"

export function CityCost({ data }: { data: CityPageData }) {
  return (
    <section id="cost" className="scroll-mt-32 bg-background py-16 md:py-24">
      <div className="container grid gap-12 px-4 md:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-turf-green-light">Pricing</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white md:text-4xl">
            Every yard is priced on site
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-brand-gray-text">
            Two {data.name} yards the same size can cost very different amounts, so we don&apos;t publish a price
            list. We walk the property, measure, and send an itemized quote you can compare line by line. The visit is
            free.
          </p>
          <Button asChild size="lg" className="mt-8 h-12 text-base">
            <a href={`#${ESTIMATE_ANCHOR}`}>Book my free site visit</a>
          </Button>
        </div>

        <div className="rounded-2xl border border-brand-gray bg-brand-gray-light p-6 sm:p-8">
          <h3 className="text-xl font-semibold text-white">What moves the number on {withArticle(data.region)} lot</h3>
          <dl className="mt-6 space-y-5">
            {data.costFactors.map((factor) => (
              <div key={factor.title} className="border-l-2 border-turf-green pl-4">
                <dt className="font-semibold text-white">{factor.title}</dt>
                <dd className="mt-1 leading-relaxed text-brand-gray-text">{factor.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
