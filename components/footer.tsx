import Link from 'next/link'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()
  const whatsappHref = 'https://wa.me/917000956410?text=Hello%2C%20I%20am%20interested%20in%20your%20interior%20services.'

  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-[1680px] px-5 py-12 sm:px-6 lg:px-6 xl:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex flex-col leading-tight mb-4">
              <span className="font-serif text-xl font-semibold text-foreground tracking-wide">
                Shree Interiors
              </span>
              <span className="text-xs text-muted-foreground tracking-widest uppercase">
                Premium Interior Solutions
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your trusted partner for modular kitchens, wardrobes, and premium
              interior materials. Quality craftsmanship since years.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="flex flex-col gap-2">
              {[
                { href: '/services', label: 'Services' },
                { href: '/products', label: 'Products' },
                { href: '/gallery', label: 'Gallery' },
                { href: '/reviews', label: 'Reviews' },
                { href: '/contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif font-semibold text-foreground mb-4">Our Services</h3>
            <ul className="flex flex-col gap-2">
              {[
                'Modular Kitchen',
                'Wardrobe',
                'TV Panel',
                'Vanity Unit',
                'Beds & Headboards',
              ].map((s) => (
                <li key={s}>
                  <span className="text-sm text-muted-foreground">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif font-semibold text-foreground mb-4">Contact Us</h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="text-primary mt-0.5 shrink-0" />
                <span className="text-sm text-muted-foreground leading-relaxed">
                  Shop No 5, Balaji parisar,<br />Ayodhya Bypass Rd, CRWS Colony, Nishatpura,<br />Bhopal, Madhya Pradesh 462010
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="text-primary shrink-0" />
                <a
                  href="tel:+917000956410"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  +91 70009 56410
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="text-primary shrink-0" />
                <a
                  href="tel:+919039056548"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  +91 90390 56548
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="text-primary shrink-0" />
                <a
                  href="mailto:info@shreeinteriors.com"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  info@shreeinteriors.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock size={15} className="text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">
                  Mon–Sat: 9:00 AM – 7:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {year} Shree Interiors. All rights reserved.
          </p>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </footer>
  )
}
