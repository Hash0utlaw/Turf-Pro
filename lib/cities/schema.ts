import { generateBreadcrumbSchema, generateFaqSchema } from "@/lib/structured-data"
import type { CityPageData } from "./types"

const SITE_URL = "https://www.atlanticturfspecialists.com"
export const BUSINESS_ID = `${SITE_URL}/#business`

/**
 * The three JSON-LD blocks every city page outputs: Service, BreadcrumbList, FAQPage.
 * The Service points at the site-wide business by @id. No offers, prices, address,
 * geo or ratings.
 */
export function buildCityJsonLd(data: CityPageData) {
  const url = `${SITE_URL}/${data.slug}`

  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Artificial turf installation in ${data.name}, NC`,
    serviceType: "Artificial turf installation",
    url,
    areaServed: {
      "@type": data.areaServedType ?? "City",
      name: data.name,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: data.county,
      },
    },
    provider: { "@id": BUSINESS_ID },
  }

  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: data.name, url },
  ])

  const faq = generateFaqSchema(data.faqs)

  return [service, breadcrumb, faq]
}
