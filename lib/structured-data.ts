// Structured Data (Schema.org JSON-LD) utilities for SEO

export interface OrganizationSchema {
  "@context": "https://schema.org"
  "@type": "LocalBusiness"
  "@id": string
  name: string
  description: string
  url: string
  logo?: {
    "@type": "ImageObject"
    url: string
    width: number
    height: number
  }
  telephone: string
  email?: string
  address: {
    "@type": "PostalAddress"
    streetAddress?: string
    addressLocality: string
    addressRegion: string
    postalCode?: string
    addressCountry: string
  }
  geo?: {
    "@type": "GeoCoordinates"
    latitude: number
    longitude: number
  }
  areaServed: Array<{
    "@type": "City" | "State"
    name: string
  }>
  openingHours?: string[]
  hasOfferCatalog?: {
    "@type": "OfferCatalog"
    name: string
    itemListElement: Array<{
      "@type": "Offer"
      itemOffered: {
        "@type": "Service"
        name: string
        description: string
      }
    }>
  }
  sameAs?: string[]
  image?: string
}

export interface ArticleSchema {
  "@context": "https://schema.org"
  "@type": "BlogPosting"
  headline: string
  description: string
  image: string
  datePublished: string
  dateModified: string
  author: {
    "@type": "Organization"
    name: string
    url: string
  }
  publisher: {
    "@type": "Organization"
    name: string
    url: string
    logo: {
      "@type": "ImageObject"
      url: string
    }
  }
  mainEntityOfPage: {
    "@type": "WebPage"
    "@id": string
  }
}

export interface BreadcrumbSchema {
  "@context": "https://schema.org"
  "@type": "BreadcrumbList"
  itemListElement: Array<{
    "@type": "ListItem"
    position: number
    name: string
    item?: string
  }>
}

export interface FaqSchema {
  "@context": "https://schema.org"
  "@type": "FAQPage"
  mainEntity: Array<{
    "@type": "Question"
    name: string
    acceptedAnswer: {
      "@type": "Answer"
      text: string
    }
  }>
}

export interface ServiceSchema {
  "@context": "https://schema.org"
  "@type": "Service"
  name: string
  description: string
  provider: {
    "@type": "LocalBusiness"
    name: string
    url: string
  }
  areaServed: Array<{
    "@type": "City" | "State"
    name: string
  }>
  serviceType: string
  offers?: {
    "@type": "Offer"
    availability: string
  }
}

export interface VideoSchema {
  "@context": "https://schema.org"
  "@type": "VideoObject"
  name: string
  description: string
  thumbnailUrl: string
  uploadDate: string
  contentUrl: string
  embedUrl?: string
  duration?: string
  publisher?: {
    "@type": "Organization"
    name: string
    logo: {
      "@type": "ImageObject"
      url: string
    }
  }
}

export function generateOrganizationSchema(): OrganizationSchema {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.atlanticturfspecialists.com/#business",
    name: "Atlantic Turf Specialists",
    description:
      "Professional artificial turf installation services for residential, commercial, and recreational properties in Charlotte, NC and surrounding areas including Matthews, Huntersville, Concord, and Lake Norman.",
    url: "https://www.atlanticturfspecialists.com",
    logo: {
      "@type": "ImageObject",
      url: "https://www.atlanticturfspecialists.com/atlantic-turf-specialists-logo.png",
      width: 512,
      height: 512,
    },
    image: "https://www.atlanticturfspecialists.com/og-image.jpg",
    telephone: "+1-704-995-6265",
    email: "zach@atlanticturfspecialists.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Charlotte",
      addressRegion: "NC",
      postalCode: "28202",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 35.2271,
      longitude: -80.8431,
    },
    areaServed: [
      { "@type": "City", name: "Charlotte, NC" },
      { "@type": "City", name: "Matthews, NC" },
      { "@type": "City", name: "Huntersville, NC" },
      { "@type": "City", name: "Concord, NC" },
      { "@type": "City", name: "Cornelius, NC" },
      { "@type": "City", name: "Davidson, NC" },
      { "@type": "City", name: "Mooresville, NC" },
      { "@type": "City", name: "Waxhaw, NC" },
      { "@type": "City", name: "Weddington, NC" },
      { "@type": "City", name: "Indian Trail, NC" },
      { "@type": "City", name: "Mint Hill, NC" },
      { "@type": "City", name: "Lake Norman Area" },
      { "@type": "State", name: "North Carolina" },
    ],
    openingHours: ["Monday-Friday 08:00-18:00", "Saturday 09:00-14:00"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Artificial Turf Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Residential Artificial Turf Installation",
            description: "Professional artificial turf installation for Charlotte NC homes",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Commercial Turf Installation",
            description: "Commercial artificial grass for Charlotte businesses",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Putting Green Installation",
            description: "Custom backyard putting greens in Charlotte NC",
          },
        },
      ],
    },
    sameAs: [
      "https://www.facebook.com/profile.php?id=61592075003013",
      "https://www.instagram.com/atlanticturfspecialists/",
      "https://maps.google.com/?cid=9841287235089913500",
    ],
  }
}

export function generateArticleSchema(
  title: string,
  description: string,
  image: string,
  datePublished: string,
  dateModified: string,
  url: string,
): ArticleSchema {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: description,
    image: image,
    datePublished: datePublished,
    dateModified: dateModified,
    author: {
      "@type": "Organization",
      name: "Atlantic Turf Specialists",
      url: "https://www.atlanticturfspecialists.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Atlantic Turf Specialists",
      url: "https://www.atlanticturfspecialists.com",
      logo: {
        "@type": "ImageObject",
        url: "https://www.atlanticturfspecialists.com/atlantic-turf-specialists-logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  }
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url?: string }>): BreadcrumbSchema {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function generateFaqSchema(questions: Array<{ question: string; answer: string }>): FaqSchema {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  }
}

export function generateServiceSchema(name: string, description: string, serviceType: string): ServiceSchema {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: name,
    description: description,
    provider: {
      "@type": "LocalBusiness",
      name: "Atlantic Turf Specialists",
      url: "https://www.atlanticturfspecialists.com",
    },
    areaServed: [
      { "@type": "City", name: "Charlotte" },
      { "@type": "City", name: "Concord" },
      { "@type": "City", name: "Matthews" },
      { "@type": "City", name: "Huntersville" },
      { "@type": "State", name: "North Carolina" },
    ],
    serviceType: serviceType,
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
    },
  }
}

export function generateVideoSchema(
  name: string,
  description: string,
  thumbnailUrl: string,
  contentUrl: string,
  uploadDate: string,
  duration?: string,
): VideoSchema {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: name,
    description: description,
    thumbnailUrl: thumbnailUrl,
    uploadDate: uploadDate,
    contentUrl: contentUrl,
    duration: duration,
    publisher: {
      "@type": "Organization",
      name: "Atlantic Turf Specialists",
      logo: {
        "@type": "ImageObject",
        url: "https://www.atlanticturfspecialists.com/atlantic-turf-specialists-logo.png",
      },
    },
  }
}
