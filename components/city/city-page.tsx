import Script from "next/script"
import type { CityPageData } from "@/lib/cities/types"
import { CityHero } from "./city-hero"
import { CitySectionNav } from "./city-section-nav"
import { CityProjects } from "./city-projects"
import { CityCost } from "./city-cost"
import { GoogleReviews } from "@/components/reviews/google-reviews"
import { CityInstallerQuestions } from "./city-installer-questions"
import { CityFaq } from "./city-faq"
import { CityGuides } from "./city-guides"
import { CityCta } from "./city-cta"

/**
 * Renders any city landing page from its CityPageData.
 * Header and footer come from the (main) layout.
 */
export function CityPage({ data }: { data: CityPageData }) {
  const googleMapsApiKey = process.env.GOOGLE_MAPS_API_KEY || ""

  return (
    <div className="bg-background text-foreground">
      {/* Places library for the quote form's address autocomplete (same as /contact). */}
      {googleMapsApiKey && (
        <Script
          src={`https://maps.googleapis.com/maps/api/js?key=${googleMapsApiKey}&libraries=places&loading=async`}
          strategy="afterInteractive"
        />
      )}
      <CityHero data={data} />
      <CitySectionNav />
      <CityProjects data={data} />
      <GoogleReviews id="reviews" title="What our customers say" reviewNumbers={[1, 2, 3]} />
      <CityCost data={data} />
      <CityInstallerQuestions data={data} />
      <CityFaq data={data} />
      <CityGuides data={data} />
      <CityCta data={data} />
    </div>
  )
}
