import type { Metadata } from "next"
import { CityPage } from "@/components/city/city-page"
import { StructuredData } from "@/components/structured-data"
import { mooresville as data } from "@/lib/cities/mooresville"
import { buildCityJsonLd } from "@/lib/cities/schema"

export const metadata: Metadata = {
  title: data.metadata.title,
  description: data.metadata.description,
  alternates: {
    canonical: "https://www.atlanticturfspecialists.com/mooresville",
  },
  openGraph: {
    title: "Artificial Turf Installation Mooresville NC | Atlantic Turf Specialists",
    description: data.metadata.description,
    images: [{ url: data.hero.image, width: 2400, height: 1800, alt: data.hero.imageAlt }],
  },
}

export default function MooresvillePage() {
  return (
    <>
      {buildCityJsonLd(data).map((block) => (
        <StructuredData key={block["@type"]} data={block} />
      ))}
      <CityPage data={data} />
    </>
  )
}
