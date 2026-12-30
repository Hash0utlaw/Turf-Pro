import type { Metadata } from "next"
import type { CityPageData } from "./types"

const SITE_URL = "https://www.atlanticturfspecialists.com"
const SITE_NAME = "Atlantic Turf Specialists"

/** Per-city share details: the share title, and the hero photo's real pixel size. */
const shareDetails = {
  "lake-norman": {
    ogTitle: "Artificial Turf Installation Lake Norman NC | Atlantic Turf Specialists",
    heroWidth: 2400,
    heroHeight: 1600,
  },
  cornelius: {
    ogTitle: "Artificial Turf Installation Cornelius NC | Lake Norman | Atlantic Turf Specialists",
    heroWidth: 2400,
    heroHeight: 1800,
  },
  davidson: {
    ogTitle: "Artificial Turf Installation Davidson NC | Atlantic Turf Specialists",
    heroWidth: 2400,
    heroHeight: 1800,
  },
  huntersville: {
    ogTitle: "Artificial Turf Installation Huntersville NC | Atlantic Turf Specialists",
    heroWidth: 2400,
    heroHeight: 1800,
  },
  charlotte: {
    ogTitle: "Artificial Turf Installation Company Charlotte NC | Atlantic Turf Specialists",
    heroWidth: 2400,
    heroHeight: 1800,
  },
  matthews: {
    ogTitle: "Artificial Turf Installation Matthews NC | Atlantic Turf Specialists",
    heroWidth: 2400,
    heroHeight: 1800,
  },
  "mint-hill": {
    ogTitle: "Artificial Turf Installation Mint Hill NC | Atlantic Turf Specialists",
    heroWidth: 2400,
    heroHeight: 1369,
  },
  "indian-trail": {
    ogTitle: "Artificial Turf Installation Indian Trail NC | Atlantic Turf Specialists",
    heroWidth: 2400,
    heroHeight: 1800,
  },
  waxhaw: {
    ogTitle: "Artificial Turf Installation Waxhaw NC | Atlantic Turf Specialists",
    heroWidth: 2400,
    heroHeight: 1350,
  },
  concord: {
    ogTitle: "Artificial Turf Installation Concord NC | Atlantic Turf Specialists",
    heroWidth: 2400,
    heroHeight: 1800,
  },
  mooresville: {
    ogTitle: "Artificial Turf Installation Mooresville NC | Atlantic Turf Specialists",
    heroWidth: 2400,
    heroHeight: 1800,
  },
} satisfies Record<string, { ogTitle: string; heroWidth: number; heroHeight: number }>

export type CitySlug = keyof typeof shareDetails

/**
 * Full metadata for a city page. A page-level openGraph or twitter object replaces the
 * root layout's one entirely, so every share tag is set here.
 */
export function buildCityMetadata(data: CityPageData, slug: CitySlug): Metadata {
  const url = `${SITE_URL}/${slug}`
  const { title, description } = data.metadata
  const { ogTitle, heroWidth, heroHeight } = shareDetails[slug]
  const images = [{ url: data.hero.image, width: heroWidth, height: heroHeight, alt: data.hero.imageAlt }]

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: SITE_NAME,
      title: ogTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images,
    },
  }
}
