'use client'

import Image from "next/image"
import Link from "next/link"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function CtaBanner() {
  const contentRef = useScrollAnimation({ rootMargin: '0px 0px -50px 0px' })

  return (
    <section className="relative flex min-h-[60vh] items-center overflow-hidden">
      <Image
        src="/images/cta.jpg"
        alt="Sunset view from The Aurelia hotel terrace"
        fill
        className="object-cover"
        quality={85}
      />
      <div className="absolute inset-0 bg-[#2C1810]/65" />
      <div 
        ref={contentRef.ref}
        className={`relative z-10 mx-auto w-full max-w-7xl px-6 text-center lg:px-8 transition-all duration-700 ${
          contentRef.isVisible ? 'animate-fade-in-up' : 'scroll-animation-hidden'
        }`}
      >
        <p className="mb-3 text-xs font-medium tracking-[0.3em] uppercase text-primary-foreground/70">
          Reserve Your Stay
        </p>
        <h2 className="mx-auto max-w-3xl font-serif text-4xl text-primary-foreground md:text-5xl lg:text-6xl text-balance">
          Begin your unforgettable journey
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/80">
          Whether it is a romantic getaway, a family celebration, or a moment of
          solitude, The Aurelia awaits to create memories you will treasure forever.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="#rooms"
            className="inline-block bg-primary-foreground px-10 py-4 text-xs font-medium tracking-widest uppercase text-foreground transition-opacity hover:opacity-90"
          >
            Book Now
          </Link>
          <Link
            href="#contact"
            className="inline-block border border-primary-foreground/40 px-10 py-4 text-xs font-medium tracking-widest uppercase text-primary-foreground transition-colors hover:bg-primary-foreground/10"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  )
}
