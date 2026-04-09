import Link from 'next/link'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex flex-col leading-tight mb-4">
              <span className="font-serif text-xl font-semibold text-accent tracking-wide">
                Shree Interiors
              </span>
              <span className="text-xs text-primary-foreground/60 tracking-widest uppercase">
                Premium Interior Solutions
              </span>
            </Link>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Your trusted partner for modular kitchens, wardrobes, and premium
              interior materials. Quality craftsmanship since years.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-semibold text-accent mb-4">Quick Links</h3>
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
                    className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif font-semibold text-accent mb-4">Our Services</h3>
            <ul className="flex flex-col gap-2">
              {[
                'Modular Kitchen',
                'Wardrobe',
                'TV Panel',
                'Vanity Unit',
                'Beds & Headboards',
              ].map((s) => (
                <li key={s}>
                  <span className="text-sm text-primary-foreground/70">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif font-semibold text-accent mb-4">Contact Us</h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="text-accent mt-0.5 shrink-0" />
                <span className="text-sm text-primary-foreground/70 leading-relaxed">
                  123, Main Road, Andheri West,<br />Mumbai – 400053
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="text-accent shrink-0" />
                <a
                  href="tel:+917389766396"
                  className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="text-accent shrink-0" />
                <a
                  href="mailto:info@shreeinteriors.com"
                  className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  info@shreeinteriors.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock size={15} className="text-accent shrink-0" />
                <span className="text-sm text-primary-foreground/70">
                  Mon–Sat: 9:00 AM – 7:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-primary-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-primary-foreground/50">
            &copy; {year} Shree Interiors. All rights reserved.
          </p>
          <a
            href="https://wa.me/917389766396?text=Hello%2C%20I%20am%20interested%20in%20your%20interior%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs bg-accent text-foreground px-4 py-2 rounded-full font-medium hover:bg-accent/90 transition-colors"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </footer>
  )
}
