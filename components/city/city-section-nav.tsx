export const CITY_SECTIONS = [
  { id: "our-work", label: "Our work" },
  { id: "reviews", label: "Reviews" },
  { id: "cost", label: "What affects cost" },
  { id: "before-you-hire", label: "Before you hire" },
  { id: "faq", label: "FAQ" },
] as const

/** Sticky in-page nav that sits under the site header (h-16). */
export function CitySectionNav() {
  return (
    <nav
      aria-label="On this page"
      className="sticky top-16 z-40 border-b border-brand-gray bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/90"
    >
      <div className="container px-4 md:px-6">
        <ul className="-mx-2 flex gap-1 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CITY_SECTIONS.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="inline-flex h-11 items-center rounded-md px-2 text-sm font-medium text-brand-gray-text transition-colors hover:text-white sm:px-3"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
