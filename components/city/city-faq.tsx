import { ChevronDown } from "lucide-react"
import type { CityPageData } from "@/lib/cities/types"

// Native details/summary (same pattern as /faq) so every answer is in the server HTML.
export function CityFaq({ data }: { data: CityPageData }) {
  return (
    <section id="faq" className="scroll-mt-32 bg-background py-16 md:py-24">
      <div className="container max-w-3xl px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">{data.name} turf FAQ</h2>
        <div className="mt-8 space-y-3">
          {data.faqs.map((faq) => (
            <details
              key={faq.question}
              name={`${data.slug}-faq`}
              className="group rounded-lg border border-turf-green/20 bg-brand-gray-light px-5 transition-colors hover:border-turf-green/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-lg font-medium text-white [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDown
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-brand-gray-text transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <p className="pb-5 leading-relaxed text-brand-gray-text">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
