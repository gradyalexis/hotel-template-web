'use client'

import { Star } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const testimonials = [
  {
    quote:
      "The Aurelia redefines what a boutique hotel can be. Every detail, from the welcome champagne to the handwritten farewell note, was impeccable.",
    author: "Charlotte M.",
    origin: "London, UK",
    rating: 5,
  },
  {
    quote:
      "We've stayed at luxury hotels around the world, but nothing compares to the warmth and elegance of The Aurelia. It truly feels like a second home.",
    author: "James & Sofia R.",
    origin: "New York, US",
    rating: 5,
  },
  {
    quote:
      "The penthouse suite was breathtaking. The rooftop views alone are worth the stay, but the impeccable service made it an unforgettable anniversary.",
    author: "Yuki T.",
    origin: "Tokyo, Japan",
    rating: 5,
  },
]

export default function Testimonials() {
  const headerRef = useScrollAnimation({ rootMargin: '0px 0px -50px 0px' })

  return (
    <section id="testimonials" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div 
          ref={headerRef.ref}
          className={`mb-16 text-center lg:mb-20 transition-all duration-700 ${
            headerRef.isVisible ? 'animate-fade-in-up' : 'scroll-animation-hidden'
          }`}
        >
          <p className="mb-3 text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">
            Testimonials
          </p>
          <h2 className="font-serif text-4xl text-foreground md:text-5xl lg:text-6xl text-balance">
            Words from our guests
          </h2>
        </div>

        <div className="grid gap-px bg-border md:grid-cols-3">
          {testimonials.map((testimonial, index) => {
            const cardRef = useScrollAnimation({ rootMargin: '0px 0px -80px 0px' })
            
            return (
            <div
              ref={cardRef.ref}
              key={testimonial.author}
              className={`flex flex-col justify-between bg-background p-8 lg:p-12 transition-all duration-700 ${
                cardRef.isVisible ? 'animate-fade-in-up' : 'scroll-animation-hidden'
              }`}
              style={{
                transitionDelay: cardRef.isVisible ? `${index * 100}ms` : '0ms',
              }}
            >
              <div>
                <div className="mb-6 flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <blockquote className="font-serif text-lg leading-relaxed text-foreground italic lg:text-xl">
                  {`"${testimonial.quote}"`}
                </blockquote>
              </div>
              <div className="mt-8 border-t border-border pt-6">
                <p className="text-sm font-medium text-foreground">
                  {testimonial.author}
                </p>
                <p className="mt-1 text-xs tracking-wide text-muted-foreground">
                  {testimonial.origin}
                </p>
              </div>
            </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
