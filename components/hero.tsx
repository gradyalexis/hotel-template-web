import Image from "next/image"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-end overflow-hidden pb-20 lg:items-center lg:pb-0">
      {/* Background image */}
      <Image
        src="/images/hero.jpg"
        alt="Luxury hotel lobby with warm amber lighting and elegant furnishings"
        fill
        className="object-cover"
        priority
        quality={90}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#2C1810]/60" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-medium tracking-[0.3em] uppercase text-primary-foreground/70">
            Luxury Boutique Hotel
          </p>
          <h1 className="font-serif text-5xl leading-tight text-primary-foreground md:text-7xl lg:text-8xl text-balance">
            Timeless elegance meets refined comfort
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/80 lg:text-lg">
            Nestled in the heart of the city, The Aurelia offers an intimate escape
            where every detail has been curated for an unforgettable experience.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="#rooms"
              className="inline-block bg-primary-foreground px-8 py-4 text-xs font-medium tracking-widest uppercase text-foreground transition-opacity hover:opacity-90"
            >
              Explore Rooms
            </Link>
            <Link
              href="#experience"
              className="inline-block border border-primary-foreground/40 px-8 py-4 text-xs font-medium tracking-widest uppercase text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              Our Story
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
        <span className="text-[10px] tracking-[0.25em] uppercase text-primary-foreground/50">
          Scroll
        </span>
        <div className="h-12 w-px bg-primary-foreground/30" />
      </div>
    </section>
  )
}
