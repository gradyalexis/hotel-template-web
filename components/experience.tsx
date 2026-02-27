import Image from "next/image"
import { Utensils, Waves, Wine, Leaf } from "lucide-react"

const amenities = [
  {
    icon: Utensils,
    title: "Fine Dining",
    description:
      "Award-winning cuisine crafted from locally sourced ingredients by our Michelin-starred chef.",
  },
  {
    icon: Waves,
    title: "Wellness Spa",
    description:
      "Rejuvenate with bespoke treatments in our world-class spa and infinity pool sanctuary.",
  },
  {
    icon: Wine,
    title: "Wine Cellar",
    description:
      "Explore our curated collection of over 500 rare vintages in private tasting sessions.",
  },
  {
    icon: Leaf,
    title: "Gardens",
    description:
      "Wander through our award-winning botanical gardens, a tranquil oasis in the heart of the city.",
  },
]

export default function Experience() {
  return (
    <section id="experience" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Top section with image and text */}
        <div className="mb-20 flex flex-col gap-12 lg:mb-28 lg:flex-row lg:items-center lg:gap-16">
          <div className="relative aspect-[3/4] w-full overflow-hidden lg:w-5/12">
            <Image
              src="/images/experience.jpg"
              alt="Elegant hotel lounge with warm lighting and rich textures"
              fill
              className="object-cover"
              quality={85}
            />
          </div>
          <div className="lg:w-7/12">
            <p className="mb-3 text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">
              The Experience
            </p>
            <h2 className="font-serif text-4xl text-foreground md:text-5xl lg:text-6xl text-balance">
              Where every moment becomes a memory
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground lg:text-lg">
              At The Aurelia, we believe luxury is found in the details. From the
              hand-stitched linens to the artisanal welcome amenities, every
              element of your stay has been considered with care and intention.
            </p>
            <div className="mt-8 flex items-center gap-12">
              <div>
                <p className="font-serif text-4xl text-foreground">98%</p>
                <p className="mt-1 text-xs tracking-[0.15em] uppercase text-muted-foreground">
                  Guest satisfaction
                </p>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <p className="font-serif text-4xl text-foreground">15+</p>
                <p className="mt-1 text-xs tracking-[0.15em] uppercase text-muted-foreground">
                  Years of excellence
                </p>
              </div>
              <div className="hidden h-12 w-px bg-border sm:block" />
              <div className="hidden sm:block">
                <p className="font-serif text-4xl text-foreground">5</p>
                <p className="mt-1 text-xs tracking-[0.15em] uppercase text-muted-foreground">
                  Star rating
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Amenities grid */}
        <div id="dining">
          <p className="mb-3 text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">
            Amenities
          </p>
          <h3 className="mb-12 font-serif text-3xl text-foreground md:text-4xl">
            Curated for you
          </h3>
          <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {amenities.map((amenity) => (
              <div
                key={amenity.title}
                className="group flex flex-col bg-secondary p-8 transition-colors hover:bg-background lg:p-10"
              >
                <amenity.icon className="mb-6 h-6 w-6 text-primary" strokeWidth={1.5} />
                <h4 className="font-serif text-xl text-foreground">
                  {amenity.title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {amenity.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
