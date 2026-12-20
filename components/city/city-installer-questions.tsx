import type { CityPageData } from "@/lib/cities/types"

export function CityInstallerQuestions({ data }: { data: CityPageData }) {
  return (
    <section id="before-you-hire" className="scroll-mt-32 bg-brand-gray-light py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-turf-green-light">
            Before you compare quotes
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white md:text-4xl">
            Six questions to ask any {data.region} installer
          </h2>
          <p className="mt-3 text-lg text-brand-gray-text">
            A low bid usually skips something below the surface. These questions show you what.
          </p>
        </div>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.installerQuestions.map((question, i) => (
            <li key={question} className="flex gap-4 rounded-xl border border-brand-gray bg-background p-5">
              <span aria-hidden="true" className="text-2xl font-bold tabular-nums text-turf-green-light">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="pt-1 leading-relaxed text-white">{question}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
