import Image from "next/image"
import Link from "next/link"
import type { CityPageData } from "@/lib/cities/types"

export function CityProjects({ data }: { data: CityPageData }) {
  return (
    <section id="our-work" className="scroll-mt-32 bg-background py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            {data.projectsTitle ?? "Recent projects"}
          </h2>
          <p className="mt-3 text-lg text-brand-gray-text">Every photo is our own crew&apos;s work.</p>
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.projects.map((project) => (
            <li key={project.image}>
              <figure className="overflow-hidden rounded-xl border border-brand-gray bg-brand-gray-light">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-4 py-3">
                  <span className="block font-semibold text-white">{project.title}</span>
                  {project.town && <span className="block text-sm text-brand-gray-dark">{project.town}</span>}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <Link
          href="/portfolio"
          className="mt-8 inline-flex min-h-11 items-center font-semibold text-turf-green-light underline-offset-4 hover:underline"
        >
          See the full portfolio →
        </Link>
      </div>
    </section>
  )
}
