import ContactForm from '@/components/contact-form'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { WhatsAppMark } from '@/components/whatsapp-button'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Shree Interiors Bhopal',
  description:
    'Contact Shree Interiors Bhopal for plywood, interior design services, wall paint solutions, and hardware accessories. Call, WhatsApp or visit our showroom in Nishatpura, Bhopal.',
  keywords:
    'contact Shree Interiors Bhopal, interior showroom in Bhopal, hardware shop in Bhopal, plywood shop in Bhopal',
}

const WHATSAPP_NUMBER = '917000956410'
const LOCATION_URL = 'https://maps.app.goo.gl/YSGXLC6pYsvCNJRd9'

const CONTACT_INFO = [
  {
    icon: MapPin,
    label: 'Visit Us',
    value: 'Shop No 5, Balaji parisar, Ayodhya Bypass Rd, CRWS Colony, Nishatpura, Bhopal, Madhya Pradesh 462010',
    href: LOCATION_URL,
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: '+91 70009 56410',
    href: 'tel:+917000956410',
  },
  {
    icon: Phone,
    label: 'Alternate Number',
    value: '+91 90390 56548',
    href: 'tel:+919039056548',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: 'info@shreeinteriors.com',
    href: 'mailto:info@shreeinteriors.com',
  },
  {
    icon: Clock,
    label: 'Business Hours',
    value: 'Mon–Sat: 9:00 AM – 7:00 PM',
    href: null,
  },
]

export default function ContactPage() {
  return (
    <div className="py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-2">
            Get In Touch
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Contact Shree Interiors
          </h1>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Have a project in mind? Reach out to us for a free consultation and customised quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Details */}
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
                Reach Out to Us
              </h2>
              <div className="flex flex-col gap-4">
                {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4 bg-secondary rounded-xl p-4 border border-border">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="text-sm text-foreground hover:text-primary transition-colors mt-0.5 block leading-relaxed"
                          target={href.startsWith('http') ? '_blank' : undefined}
                          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm text-foreground mt-0.5">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="bg-foreground rounded-xl p-6 text-center">
              <WhatsAppMark size={32} className="text-[#25D366] mx-auto mb-3" />
              <h3 className="font-serif text-lg font-semibold text-primary-foreground mb-2">
                Prefer WhatsApp?
              </h3>
              <p className="text-sm text-primary-foreground/70 mb-4">
                Chat with us instantly for quick quotes and consultations.
              </p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%2C%20I%20want%20to%20enquire%20about%20your%20services.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-[#1ebe5d] transition-all hover:scale-105"
              >
                <WhatsAppMark size={16} />
                Start WhatsApp Chat
              </a>
            </div>

            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
              <div className="px-6 pt-6 pb-4">
                <h3 className="font-serif text-lg font-semibold text-foreground">Location Map</h3>
                <p className="mt-2 text-sm text-muted-foreground">Find us easily using the embedded map below.</p>
              </div>
              <div className="aspect-[16/11] w-full bg-muted">
                <iframe
                  title="Shree Interiors showroom map"
                  src="https://www.google.com/maps?q=Shop%20No%205%2C%20Balaji%20parisar%2C%20Ayodhya%20Bypass%20Rd%2C%20CRWS%20Colony%2C%20Nishatpura%2C%20Bhopal%2C%20Madhya%20Pradesh%20462010&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
              Send Us a Message
            </h2>
            <div className="bg-card rounded-xl border border-border p-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
