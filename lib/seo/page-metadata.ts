import type { Metadata } from "next"

const SITE_URL = "https://www.atlanticturfspecialists.com"
const SITE_NAME = "Atlantic Turf Specialists"

interface ShareMetadataInput {
  title: string
  description: string
  /** Site path of the page, for example "/faq". */
  path: string
  /** Image path under public/, for example "/og-image.jpg". */
  image: string
  imageAlt: string
  /** The image file's real pixel size. */
  imageWidth: number
  imageHeight: number
}

/**
 * Open Graph and Twitter tags for a page. A page-level openGraph or twitter object replaces
 * the root layout's one entirely, so every share tag is set here.
 */
export function buildShareMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
}: ShareMetadataInput): Pick<Metadata, "openGraph" | "twitter"> {
  const images = [{ url: image, width: imageWidth, height: imageHeight, alt: imageAlt }]

  return {
    openGraph: {
      type: "website",
      locale: "en_US",
      url: `${SITE_URL}${path}`,
      siteName: SITE_NAME,
      title,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  }
}
