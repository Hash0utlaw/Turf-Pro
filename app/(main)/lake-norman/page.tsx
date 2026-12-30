import type { Metadata } from "next"
import { CityPage } from "@/components/city/city-page"
import { StructuredData } from "@/components/structured-data"
import { lakeNorman as data } from "@/lib/cities/lake-norman"
import { buildCityMetadata } from "@/lib/cities/metadata"
import { buildCityJsonLd } from "@/lib/cities/schema"

export const metadata: Metadata = buildCityMetadata(data, "lake-norman")

export default function LakeNormanPage() {
  return (
    <>
      {buildCityJsonLd(data).map((block) => (
        <StructuredData key={block["@type"]} data={block} />
      ))}
      <CityPage data={data} />
    </>
  )
}
