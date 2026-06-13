'use client'

import Link from 'next/link'
import { Menu, X, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/products', label: 'Products' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/reviews', label: 'Reviews' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const whatsappHref = 'https://wa.me/917000956410?text=Hello%2C%20I%20am%20interested%20in%20your%20interior%20services.'

  return (
    <header className="sticky top-3 z-50">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-6 lg:px-6 xl:px-6">
        <div className="rounded-[28px] border border-border/70 bg-white/90 px-4 py-3 shadow-[0_18px_60px_rgba(17,24,39,0.10)] backdrop-blur-xl sm:px-5">
          <div className="flex items-center gap-4 md:grid md:grid-cols-[1fr_auto_1fr]">
            <Link href="/" className="flex items-center gap-3 justify-self-start">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f6ebe6] text-primary shadow-sm">
                <span className="h-2.5 w-2.5 rounded-full bg-primary" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-serif text-lg font-semibold tracking-wide text-foreground sm:text-xl">
                  Shree Interiors
                </span>
                <span className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
                  Premium Interior Solutions
                </span>
              </div>
            </Link>

            <nav className="hidden md:flex items-center justify-center gap-1 justify-self-center">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-4 py-2 text-sm font-medium text-foreground/70 transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="hidden md:flex items-center justify-end gap-3 justify-self-end">
              <a
                href="tel:+917000956410"
                className="flex items-center gap-1.5 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              >
                <Phone size={15} className="text-primary" />
                +91 70009 56410
              </a>
              <Button asChild size="sm" className="rounded-full bg-primary px-5 text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Free Quote
                </a>
              </Button>
            </div>

            <details className="group relative ml-auto md:hidden">
              <summary
                className="flex list-none items-center justify-center rounded-full p-2 text-foreground transition-colors hover:bg-secondary [&::-webkit-details-marker]:hidden"
                aria-label="Toggle menu"
              >
                <Menu size={22} className="pointer-events-none block group-open:hidden" />
                <X size={22} className="pointer-events-none hidden group-open:block" />
              </summary>

              <div className="absolute right-0 top-full z-50 mt-3 w-[min(20rem,calc(100vw-2rem))] rounded-[24px] border border-border bg-white p-4 shadow-[0_18px_50px_rgba(17,24,39,0.10)]">
                <nav className="flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="rounded-xl px-3 py-2.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href="tel:+917000956410"
                    className="flex items-center gap-2 rounded-xl border border-border px-3 py-2.5 text-sm font-medium text-foreground/80"
                  >
                    <Phone size={15} className="text-primary" />
                    +91 70009 56410
                  </a>
                  <Button asChild className="w-full rounded-full bg-primary text-primary-foreground shadow-sm hover:bg-primary/90">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get Free Quote on WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </details>
          </div>
        </div>
      </div>
    </header>
  )
}
