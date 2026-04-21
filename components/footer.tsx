'use client'

import Link from "next/link"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const footerLinks = {
  Hotel: [
    { label: "Our Story", href: "#experience" },
    { label: "Rooms & Suites", href: "#rooms" },
    { label: "Dining", href: "#dining" },
    { label: "Wellness & Spa", href: "#experience" },
  ],
  Services: [
    { label: "Concierge", href: "#" },
    { label: "Private Events", href: "#" },
    { label: "Airport Transfer", href: "#" },
    { label: "Gift Cards", href: "#" },
  ],
  Connect: [
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "Pinterest", href: "#" },
    { label: "Newsletter", href: "#" },
  ],
}

export default function Footer() {
  const brandingRef = useScrollAnimation({ rootMargin: '0px 0px -50px 0px' })
  const linksRef = useScrollAnimation({ rootMargin: '0px 0px -50px 0px' })

  return (
    <footer id="contact" className="bg-foreground py-20 text-background lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          {/* Branding */}
          <div 
            ref={brandingRef.ref}
            className={`max-w-sm transition-all duration-700 ${
              brandingRef.isVisible ? 'animate-fade-in-left' : 'scroll-animation-hidden'
            }`}
          >
            <Link href="/" className="font-serif text-3xl tracking-wide text-background">
              The Aurelia
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-background/60">
              A luxury boutique hotel dedicated to the art of refined
              hospitality. Located in the heart of the city.
            </p>
            <div className="mt-6">
              <p className="text-xs tracking-[0.2em] uppercase text-background/40">
                Address
              </p>
              <p className="mt-2 text-sm text-background/70">
                42 Maison Boulevard
                <br />
                Central District, 10001
              </p>
            </div>
            <div className="mt-4">
              <p className="text-xs tracking-[0.2em] uppercase text-background/40">
                Reservations
              </p>
              <p className="mt-2 text-sm text-background/70">
                +1 (555) 820-4000
              </p>
            </div>
          </div>

          {/* Link columns */}
          <div 
            ref={linksRef.ref}
            className={`grid grid-cols-2 gap-8 sm:grid-cols-3 lg:gap-16 transition-all duration-700 ${
              linksRef.isVisible ? 'animate-fade-in-right' : 'scroll-animation-hidden'
            }`}
          >
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="mb-4 text-xs font-medium tracking-[0.2em] uppercase text-background/40">
                  {category}
                </h4>
                <ul className="flex flex-col gap-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-background/70 transition-colors hover:text-background"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-background/10 pt-8 sm:flex-row">
          <p className="text-xs text-background/40">
            {`© ${new Date().getFullYear()} The Aurelia. All rights reserved.`}
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="text-xs text-background/40 transition-colors hover:text-background/70"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-xs text-background/40 transition-colors hover:text-background/70"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
