import Link from "next/link"
import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PhoneLink } from "@/components/phone-link"
import { withArticle } from "@/lib/cities/text"
import type { CityPageData } from "@/lib/cities/types"
import { ESTIMATE_ANCHOR } from "./city-hero"

export function CityCta({ data }: { data: CityPageData }) {
  return (
    <section className="bg-brand-gray-light py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="rounded-2xl border border-turf-green/30 bg-turf-green-extralight px-6 py-12 text-center sm:px-10">
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            Ready for {withArticle(data.name)} estimate?
          </h2>
          <p className="mt-3 text-lg text-brand-gray-text">Free site visit. Itemized quote.</p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 text-base">
              <a href={`#${ESTIMATE_ANCHOR}`}>Request an estimate</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 border-turf-green-light bg-transparent text-base text-white hover:bg-turf-green/20 hover:text-white"
            >
              <PhoneLink href="tel:+17049956265">
                <Phone aria-hidden="true" />
                (704) 995-6265
              </PhoneLink>
            </Button>
          </div>

          <nav aria-label="Nearby service areas" className="mt-8">
            <p className="flex flex-wrap items-center justify-center gap-x-1 text-brand-gray-text">
              <span className="mr-1">Nearby:</span>
              {data.nearby.map((area, i) => (
                <span key={area.href} className="inline-flex items-center">
                  {i > 0 && (
                    <span aria-hidden="true" className="px-1">
                      ·
                    </span>
                  )}
                  <Link
                    href={area.href}
                    className="inline-flex min-h-11 items-center px-1 font-medium text-white underline-offset-4 hover:underline"
                  >
                    {area.label}
                  </Link>
                </span>
              ))}
            </p>
          </nav>
        </div>
      </div>
    </section>
  )
}
