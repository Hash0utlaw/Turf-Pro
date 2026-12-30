import type { Metadata } from "next"
import { CityPage } from "@/components/city/city-page"
import { StructuredData } from "@/components/structured-data"
import { huntersville as data } from "@/lib/cities/huntersville"
import { buildCityMetadata } from "@/lib/cities/metadata"
import { buildCityJsonLd } from "@/lib/cities/schema"

export const metadata: Metadata = buildCityMetadata(data, "huntersville")

export default function HuntersvillePage() {
  return (
    <>
      {buildCityJsonLd(data).map((block) => (
        <StructuredData key={block["@type"]} data={block} />
      ))}
      <CityPage data={data} />
    </>
  )
}
