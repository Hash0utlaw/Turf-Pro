import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const stats = [
  { value: "500+", label: "Projects Completed" },
  { value: "5★", label: "Average Rating" },
  { value: "Charlotte", label: "Based In NC" },
  { value: "100%", label: "Satisfaction Guaranteed" },
]

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen flex flex-col justify-end overflow-hidden bg-black">
      {/* Background image */}
      <Image
        src="/portfolio/artificial-turf-aerial-backyard-drone-04.webp"
        alt="Backyard turf lawn with palm trees, a pool and patio umbrellas behind a large brick home"
        fill
        style={{ objectFit: "cover" }}
        sizes="100vw"
        quality={75}
        priority
      />

      {/* Short bottom fade into the stats bar */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 to-transparent z-[1]" />
      {/* Wide screens: dark behind the text, clear on the right. Smaller screens: a light even layer, plus the gradient on the text block below. */}
      <div className="absolute inset-0 bg-black/45 xl:bg-transparent xl:bg-[linear-gradient(to_right,rgb(0_0_0/0.85),rgb(0_0_0/0.81)_35%,rgb(0_0_0/0.62)_calc(50%+200px),transparent_calc(50%+520px))] z-[1]" />

      {/* Main content — left-aligned, sitting above the fold */}
      <div className="relative z-10 container px-4 md:px-8 pb-16 md:pb-24 pt-32 max-xl:bg-[linear-gradient(to_bottom,transparent,rgb(0_0_0/0.7)_7rem,rgb(0_0_0/0.58)_24rem,transparent_36rem)]">
        <div className="max-w-4xl">
          <p className="text-turf-green-light text-sm md:text-base font-semibold tracking-[0.2em] uppercase mb-4">
            Charlotte&apos;s Premier Installer
          </p>
          <h1 className="text-5xl font-extrabold tracking-tight leading-[1.05] text-white sm:text-6xl md:text-7xl lg:text-8xl text-balance mb-6 [text-shadow:_0_2px_20px_rgb(0_0_0_/_60%)]">
            Transform Your&nbsp;Yard.<br />
            <span className="text-turf-green-light">Zero Maintenance.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-xl leading-relaxed mb-10 text-balance">
            Premium artificial turf for residential lawns, commercial properties, and custom putting greens across the
            greater Charlotte area.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              className="bg-turf-green hover:bg-turf-green-dark text-white h-14 px-8 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all font-semibold"
            >
              <Link href="/contact">Get a Free Quote</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/40 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 h-14 px-8 text-lg rounded-lg transition-all"
            >
              <Link href="/portfolio">View Our Work</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Stats bar anchored to bottom of hero */}
      <div className="relative z-10 w-full bg-black/80 backdrop-blur-md border-t border-white/10">
        <div className="container px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center justify-center py-5 px-4 text-center">
                <span className="text-2xl md:text-3xl font-extrabold text-turf-green-light leading-none">{stat.value}</span>
                <span className="text-xs md:text-sm text-gray-400 mt-1 uppercase tracking-widest">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
