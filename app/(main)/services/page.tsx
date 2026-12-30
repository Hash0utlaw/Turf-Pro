import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Target, PawPrint, Zap, Users, Wrench, Building } from "lucide-react"
import type { Metadata } from "next"
import ContactDialog from "@/components/contact-dialog"
import { StructuredData } from "@/components/structured-data"
import { generateBreadcrumbSchema } from "@/lib/structured-data"
import { buildShareMetadata } from "@/lib/seo/page-metadata"

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Our Artificial Turf Services",
    description:
      "Explore a comprehensive range of artificial turf services from Atlantic Turf Specialists, including putting greens, pet-friendly solutions, recreational turf, and professional installation.",
    alternates: {
      canonical: "https://www.atlanticturfspecialists.com/services",
    },
    keywords: [
      "artificial turf services",
      "synthetic grass solutions",
      "turf installation",
      "putting greens",
      "pet turf",
      "sports turf",
      "commercial turf",
      "residential turf",
    ],
    ...buildShareMetadata({
      title: "Comprehensive Artificial Turf Services | Atlantic Turf Specialists",
      description:
        "Discover all the ways Atlantic Turf Specialists can transform your outdoor and indoor spaces with premium turf.",
      path: "/services",
      image: "/portfolio/backyard-putting-green-turf.jpg",
      imageAlt: "Curved backyard putting green edged with boulders, with two Adirondack chairs behind it",
      imageWidth: 2400,
      imageHeight: 1800,
    }),
  }
}

const allServicesList = [
  {
    icon: Target,
    title: "Backyard Putting Greens",
    description: "Custom-designed golf greens for practice and leisure, right in your backyard.",
    href: "/putting-greens",
    imgSrc: "/portfolio/backyard-putting-green-turf.jpg",
    imgAlt: "Curved backyard putting green edged with boulders, with two Adirondack chairs behind it",
  },
  {
    icon: PawPrint,
    title: "Pet-Friendly Turf",
    description: "Safe, durable, and easy-to-clean turf solutions perfect for your furry companions.",
    href: "/pet-friendly-turf",
    imgSrc: "/portfolio/privacy-fence-general-turf-backyard.jpg",
    imgAlt: "Fenced backyard turf lawn with a retaining wall and a wood privacy fence",
  },
  {
    icon: Users,
    title: "Recreational & Sports Turf",
    description: "High-performance turf for playgrounds, sports courts, and active areas.",
    href: "/recreational-turf",
    imgSrc: "/portfolio/commercial-playground-side-view-turf.jpg",
    imgAlt: "Turf playground with wooden play structures, teal roofs and a curved gray path",
  },
  {
    icon: Zap,
    title: "Residential Lawn Turf",
    description: "Beautiful, low-maintenance artificial lawns that stay green all year round.",
    href: "/residential-lawn-turf",
    imgSrc: "/portfolio/artificial-turf-backyard-install-07.webp",
    imgAlt: "Turf lawn beside a black-and-white brick house, bordered by dark mulch and shrubs",
  },
  {
    icon: Building,
    title: "Commercial Turf Solutions",
    description: "Durable and attractive turf for businesses, public spaces, and commercial landscapes.",
    href: "/commercial-turf",
    imgSrc: "/portfolio/artificial-turf-commercial-install-01.webp",
    imgAlt: "Turf on both sides of a concrete walkway under a louvered pergola, with a white picket fence in front",
  },
  {
    icon: Wrench,
    title: "General Turf Installation",
    description: "Expert installation for any artificial turf project, ensuring a flawless finish.",
    href: "/general-turf-installation",
    imgSrc: "/portfolio/commercial-turf-installation-workers.jpg",
    imgAlt: "Three crew members rolling out turf over a gray stone base at a fenced site",
  },
]

export default function AllServicesPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.atlanticturfspecialists.com" },
    { name: "Services", url: "https://www.atlanticturfspecialists.com/services" },
  ])
  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <section className="py-12 md:py-20 bg-brand-gray-light">
        <div className="container px-4 md:px-6 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-turf-green-dark">
            Our Comprehensive Turf Services
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-brand-gray-text md:text-xl">
            Discover how Atlantic Turf Specialists can transform your space with our wide range of premium artificial turf
            solutions.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {allServicesList.map((service) => (
              <Card
                key={service.title}
                className="bg-card text-card-foreground rounded-2xl shadow-soft hover:shadow-soft-md transition-all h-full flex flex-col overflow-hidden group"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={service.imgSrc || "/placeholder.svg"}
                    alt={service.imgAlt}
                    fill
                    style={{ objectFit: "cover" }}
                    className="transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <CardHeader className="p-6">
                  <div className="flex items-center mb-3">
                    <div className="p-2 bg-turf-green-extralight rounded-full mr-3">
                      <service.icon className="h-6 w-6 text-turf-green" />
                    </div>
                    <CardTitle className="text-xl font-semibold group-hover:text-turf-green transition-colors">
                      {service.title}
                    </CardTitle>
                  </div>
                  <CardDescription className="text-brand-gray-text text-sm leading-relaxed min-h-[60px]">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6 pt-0 mt-auto">
                  <Button
                    asChild
                    variant="default"
                    className="w-full bg-turf-green hover:bg-turf-green-dark text-white shadow-soft hover:shadow-soft-md transition-shadow"
                  >
                    <Link href={service.href}>
                      Learn More
                      <span aria-hidden="true" className="ml-1">
                        {" "}
                        &rarr;
                      </span>
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-turf-green-extralight">
        <div className="container px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-turf-green-dark">
            Ready to Start Your Turf Project?
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-lg text-brand-gray-text md:text-xl">
            No matter the scope or type of turf you need, our experts are here to help.
          </p>
          <div className="mt-8">
            <ContactDialog
              triggerButtonText="Get Your Free Consultation"
              className="bg-turf-green hover:bg-turf-green-dark text-white px-10 py-4 h-14 text-xl rounded-lg shadow-soft-md hover:shadow-soft-lg transition-all"
            />
          </div>
        </div>
      </section>
    </>
  )
}
