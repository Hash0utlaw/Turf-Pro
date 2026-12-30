import type { Metadata } from "next"
import { CityPage } from "@/components/city/city-page"
import { StructuredData } from "@/components/structured-data"
import { cornelius as data } from "@/lib/cities/cornelius"
import { buildCityMetadata } from "@/lib/cities/metadata"
import { buildCityJsonLd } from "@/lib/cities/schema"

export const metadata: Metadata = buildCityMetadata(data, "cornelius")

export default function CorneliusPage() {
  return (
    <>
      {buildCityJsonLd(data).map((block) => (
        <StructuredData key={block["@type"]} data={block} />
      ))}
      <CityPage data={data} />
    </>
  )
}
