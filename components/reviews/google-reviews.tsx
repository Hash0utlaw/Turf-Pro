import { googleProfileUrl, googleRating, reviews } from "@/lib/reviews"

interface GoogleReviewsProps {
  /** Section heading. */
  title?: string
  /** 1-based review numbers from lib/reviews.ts, in display order. Default: 1, 2, 3. */
  reviewNumbers?: number[]
  /** Optional anchor id for in-page navigation. */
  id?: string
  className?: string
}

/**
 * Real Google reviews with a link to the profile. No review count, no stars,
 * and deliberately no review or rating schema markup.
 */
export function GoogleReviews({
  title = "What our customers say",
  reviewNumbers = [1, 2, 3],
  id,
  className = "",
}: GoogleReviewsProps) {
  const selected = reviewNumbers.map((n) => reviews[n - 1]).filter(Boolean)

  return (
    <section id={id} className={`scroll-mt-32 bg-brand-gray-light py-16 text-foreground md:py-24 ${className}`}>
      <div className="container px-4 md:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">{title}</h2>
            <p className="mt-3 text-lg font-medium text-brand-gray-text">Rated {googleRating} on Google</p>
          </div>
          <a
            href={googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-semibold text-turf-green-light underline-offset-4 hover:underline"
          >
            Read our reviews on Google →
          </a>
        </div>

        <ul className="mt-10 grid gap-6 lg:grid-cols-3">
          {selected.map((review) => (
            <li key={review.author}>
              <figure className="flex h-full flex-col rounded-xl border border-brand-gray bg-background p-6">
                <blockquote className="flex-1 leading-relaxed text-brand-gray-text">
                  <p>&ldquo;{review.text}&rdquo;</p>
                </blockquote>
                <figcaption className="mt-5 border-t border-brand-gray pt-4">
                  <span className="block font-semibold text-white">{review.author}</span>
                  <span className="block text-sm text-brand-gray-dark">Google review</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
