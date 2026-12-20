import Image from "next/image"
import Link from "next/link"
import { ContactForm } from "@/app/(main)/contact/ContactForm"
import type { CityPageData } from "@/lib/cities/types"

export const ESTIMATE_ANCHOR = "estimate"

export function CityHero({ data }: { data: CityPageData }) {
  return (
    <section className="relative isolate overflow-hidden bg-background">
      <Image
        src={data.hero.image}
        alt={data.hero.imageAlt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      {/* Dark left-to-right gradient keeps the text side readable; an even scrim (heavier on mobile, where text spans the full width) covers the rest. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/50 lg:bg-black/35" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/45 to-black/0"
      />

      <div className="container px-4 py-10 md:px-6 md:py-16 lg:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:gap-16">
          <div className="max-w-2xl lg:pt-6">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1 text-sm text-white">
                <li>
                  <Link
                    href="/"
                    className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="px-1">
                  /
                </li>
                <li aria-current="page" className="inline-flex min-h-11 items-center font-medium">
                  {data.name}, NC
                </li>
              </ol>
            </nav>

            <h1 className="mt-2 text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl lg:text-6xl">
              {data.hero.h1}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white md:text-xl">{data.hero.lead}</p>

            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Why homeowners choose us">
              {data.chips.map((chip) =>
                typeof chip === "string" ? (
                  <li
                    key={chip}
                    className="rounded-full border border-white/25 bg-black/60 px-3.5 py-1.5 text-sm font-medium text-white"
                  >
                    {chip}
                  </li>
                ) : (
                  <li key={chip.label}>
                    <a
                      href={chip.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center rounded-full border border-white/40 bg-black/60 px-3.5 text-sm font-medium text-white underline-offset-4 hover:underline"
                    >
                      {chip.label}
                      <span aria-hidden="true">&nbsp;↗</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div
            id={ESTIMATE_ANCHOR}
            className="scroll-mt-32 rounded-2xl border border-turf-green/30 bg-brand-gray-light p-6 text-foreground shadow-soft-lg sm:p-8"
          >
            <h2 className="text-2xl font-bold text-white">Free on-site estimate</h2>
            {/*
              ContactForm is reused unchanged. These wrapper styles only adapt it to this card:
              44px-tall fields and button (tap targets), and a lighter red for validation
              messages so they stay readable on the dark card.
            */}
            <div className="mt-5 [&_.text-destructive]:text-red-400 [&_button]:h-11 [&_input]:h-11">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
