'use client'

import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const rooms = [
  {
    name: "The Classic Suite",
    description:
      "A serene retreat with king-sized comfort, curated artwork, and views of the manicured courtyard gardens.",
    size: "45 sqm",
    price: "From $420",
    image: "/images/room-1.jpg",
  },
  {
    name: "The Grand Terrace",
    description:
      "Expansive living with a private terrace, freestanding bathtub, and panoramic city skyline views at sunset.",
    size: "72 sqm",
    price: "From $680",
    image: "/images/room-2.jpg",
  },
  {
    name: "The Penthouse",
    description:
      "Our crown jewel featuring a private dining room, personal butler service, and unparalleled rooftop access.",
    size: "120 sqm",
    price: "From $1,200",
    image: "/images/room-3.jpg",
  },
]

export default function Rooms() {
  const headerRef = useScrollAnimation({ rootMargin: '0px 0px -50px 0px' })
  
  return (
    <section id="rooms" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div 
          ref={headerRef.ref}
          className={`mb-16 flex flex-col gap-4 lg:mb-20 lg:flex-row lg:items-end lg:justify-between transition-all duration-700 ${
            headerRef.isVisible ? 'animate-fade-in-up' : 'scroll-animation-hidden'
          }`}
        >
          <div>
            <p className="mb-3 text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">
              Accommodations
            </p>
            <h2 className="font-serif text-4xl text-foreground md:text-5xl lg:text-6xl text-balance">
              A room for every occasion
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground">
            Each room has been thoughtfully designed to blend
            contemporary luxury with timeless sophistication.
          </p>
        </div>

        {/* Room cards */}
        <div className="flex flex-col gap-8 lg:gap-12">
          {rooms.map((room, index) => (
            <RoomCard key={room.name} room={room} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function RoomCard({ room, index }: { room: typeof rooms[0]; index: number }) {
  const cardRef = useScrollAnimation({ rootMargin: '0px 0px -100px 0px' })
  const animationClass = index % 2 !== 0 ? 'animate-fade-in-right' : 'animate-fade-in-left'
  
  return (
    <article
      ref={cardRef.ref}
      className={`group flex flex-col overflow-hidden border border-border lg:flex-row transition-all duration-700 ${
        index % 2 !== 0 ? "lg:flex-row-reverse" : ""
      } ${cardRef.isVisible ? animationClass : 'scroll-animation-hidden'}`}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:w-1/2">
        <Image
          src={room.image}
          alt={room.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          quality={85}
        />
      </div>

      {/* Content */}
      <div className="flex w-full flex-col justify-between p-8 lg:w-1/2 lg:p-12 xl:p-16">
        <div>
          <div className="mb-6 flex items-center gap-4">
            <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
              {room.size}
            </span>
            <span className="h-px w-8 bg-border" />
            <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
              {room.price}
            </span>
          </div>
          <h3 className="font-serif text-3xl text-foreground lg:text-4xl">
            {room.name}
          </h3>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
            {room.description}
          </p>
        </div>
        <div className="mt-8">
          <a
            href="#"
            className="group/link inline-flex items-center gap-3 text-xs font-medium tracking-widest uppercase text-foreground transition-colors hover:text-primary"
          >
            View details
            <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
          </a>
        </div>
      </div>
    </article>
  )
}
