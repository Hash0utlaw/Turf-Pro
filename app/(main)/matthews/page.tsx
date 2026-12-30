import type { Metadata } from "next"
import { CityPage } from "@/components/city/city-page"
import { StructuredData } from "@/components/structured-data"
import { matthews as data } from "@/lib/cities/matthews"
import { buildCityMetadata } from "@/lib/cities/metadata"
import { buildCityJsonLd } from "@/lib/cities/schema"

export const metadata: Metadata = buildCityMetadata(data, "matthews")

export default function MatthewsPage() {
  return (
    <>
      {buildCityJsonLd(data).map((block) => (
        <StructuredData key={block["@type"]} data={block} />
      ))}
      <CityPage data={data} />
    </>
  )
}
