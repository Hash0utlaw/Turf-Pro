import type { Metadata } from "next"
import { CityPage } from "@/components/city/city-page"
import { StructuredData } from "@/components/structured-data"
import { indianTrail as data } from "@/lib/cities/indian-trail"
import { buildCityMetadata } from "@/lib/cities/metadata"
import { buildCityJsonLd } from "@/lib/cities/schema"

export const metadata: Metadata = buildCityMetadata(data, "indian-trail")

export default function IndianTrailPage() {
  return (
    <>
      {buildCityJsonLd(data).map((block) => (
        <StructuredData key={block["@type"]} data={block} />
      ))}
      <CityPage data={data} />
    </>
  )
}
