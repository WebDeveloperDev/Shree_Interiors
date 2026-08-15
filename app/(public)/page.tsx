import { createClient } from '@/lib/supabase/server'
import StatsSection from '@/components/home/stats-section'
import ServicesSection from '@/components/home/services-section'
import ProductsSection from '@/components/home/products-section'
import GallerySection from '@/components/home/gallery-section'
import ReviewsSection from '@/components/home/reviews-section'
import type { Metadata } from 'next'
import {
  BadgeCheck,
  Clock3,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import ContactForm from '@/components/contact-form'

export const metadata: Metadata = {
  title: 'Shree Interiors Bhopal | Plywood, Interior Design & Wall Paint',
  description:
    'Shree Interiors Bhopal supplies plywood, laminates, hardware accessories, modular kitchens, wardrobes, and wall paint solutions for homes and offices in Bhopal.',
  keywords:
    'Shree Interiors Bhopal, plywood in Bhopal, interior designers in Bhopal, hardware accessories in Bhopal, wall paint in Bhopal, modular kitchen in Bhopal',
}

const SHOP_ADDRESS = 'Shop No 5, Balaji parisar, Ayodhya Bypass Rd, CRWS Colony, Nishatpura, Bhopal, Madhya Pradesh 462010'
const LOCATION_URL = 'https://maps.app.goo.gl/YSGXLC6pYsvCNJRd9'
const WHATSAPP_NUMBER = '917000956410'
const WHATSAPP_MESSAGE = encodeURIComponent('Hello, I want to enquire about your products and services.')
const HERO_IMAGE =
  'https://cdn.home-designing.com/wp-content/uploads/2025/09/caramel-central-piece-sofa.jpeg'

const TRUST_CARDS = [
  {
    icon: Sparkles,
    title: 'Premium Quality Materials',
    description: 'Carefully sourced finishes, laminates, plywood, and hardware.',
  },
  {
    icon: ShieldCheck,
    title: 'Expert Interior Designers',
    description: 'Thoughtful layouts that balance function, style, and durability.',
  },
  {
    icon: Clock3,
    title: 'Timely Delivery',
    description: 'Reliable project timelines with clear communication at each stage.',
  },
  {
    icon: BadgeCheck,
    title: 'Customer Satisfaction',
    description: 'A service experience built around trust, refinement, and support.',
  },
]

function PremiumHeroSection({ heroImage }: { heroImage: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-background pb-14 pt-4 sm:pb-16 sm:pt-6">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(197,106,68,0.10),transparent_24%),radial-gradient(circle_at_top_right,rgba(17,24,39,0.06),transparent_26%),linear-gradient(180deg,#fafaf9_0%,#fafaf9_60%,#ffffff_100%)]" />
      <div className="mx-auto max-w-[1680px] px-5 sm:px-6 lg:px-6 xl:px-6">
        <div className="grid gap-6 lg:min-h-[calc(100vh-120px)] lg:grid-cols-[1.2fr_1fr_1.12fr]">
          <div
            className="relative min-h-[360px] overflow-hidden rounded-[32px] border border-border bg-card shadow-[0_30px_80px_rgba(17,24,39,0.12)] lg:min-h-full"
            style={{ backgroundImage: `url('${heroImage}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,24,39,0.10),rgba(17,24,39,0.35))]" />
            <div className="absolute left-6 top-6 rounded-full border border-white/20 bg-white/12 px-4 py-2 text-xs font-medium tracking-[0.24em] text-white/90 backdrop-blur-md">
              MODERN INTERIORS
            </div>
            <div className="absolute bottom-6 left-6 right-6">
              <div className="max-w-sm rounded-[24px] border border-white/10 bg-white/12 p-4 text-white shadow-lg backdrop-blur-md">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                  Luxury spaces with warmth
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  Premium kitchens, wardrobes, and interior materials curated with a refined finish.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center py-2 lg:py-8 lg:px-1 xl:px-4">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground shadow-sm">
              <Sparkles size={14} className="text-primary" />
              VISIT OUR SHOP
            </div>

            <h1 className="mt-6 max-w-[720px] font-serif text-5xl font-semibold leading-[0.98] tracking-tight text-foreground text-balance sm:text-6xl lg:text-7xl">
              Plywood, Interior Design & Wall Paint Solutions in Bhopal.
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Shree Interiors Bhopal helps homeowners, builders, and businesses with premium plywood, modular kitchens, wardrobes, hardware accessories, and wall paint services.
            </p>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2 rounded-[24px] border border-border bg-white p-5 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <MapPin size={19} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      Shop Address
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-foreground">
                      {SHOP_ADDRESS}
                    </p>
                    <a
                      href={LOCATION_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex text-sm font-medium text-primary hover:underline"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              </div>

              <a
                href="tel:+917000956410"
                className="rounded-[20px] border border-border bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Call Us
                </p>
                <p className="mt-2 text-base font-medium text-foreground">+91 70009 56410</p>
              </a>
              <a
                href="tel:+919039056548"
                className="rounded-[20px] border border-border bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Alternate Number
                </p>
                <p className="mt-2 text-base font-medium text-foreground">+91 90390 56548</p>
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#22C55E] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#16a34a] hover:shadow-lg"
              >
                <MessageCircle size={18} fill="currentColor" />
                Message on WhatsApp
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4 py-2 lg:justify-center lg:py-8">
            <div className="rounded-[28px] border border-border bg-white p-6 shadow-[0_25px_60px_rgba(17,24,39,0.08)] lg:p-8">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                    Premium Consultation
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-semibold text-foreground">
                    Send Us a Message
                  </h2>
                </div>
                <div className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  Quick response
                </div>
              </div>
              <ContactForm />
            </div>
            <div className="overflow-hidden rounded-[28px] border border-border bg-white shadow-[0_20px_50px_rgba(17,24,39,0.08)]">
              <div className="px-6 pt-6 pb-4 lg:px-8 lg:pt-8">
                <h2 className="font-serif text-2xl font-semibold text-foreground">Find Us on the Map</h2>
                <p className="mt-2 text-sm text-muted-foreground">Visit the showroom at our Bhopal location.</p>
              </div>
              <div className="aspect-[16/11] w-full bg-muted">
                <iframe
                  title="Shree Interiors location"
                  src="https://www.google.com/maps?q=Shop%20No%205%2C%20Balaji%20parisar%2C%20Ayodhya%20Bypass%20Rd%2C%20CRWS%20Colony%2C%20Nishatpura%2C%20Bhopal%2C%20Madhya%20Pradesh%20462010&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function TrustStrip() {
  return (
    <section className="py-6 sm:py-8">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-6 lg:px-6 xl:px-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {TRUST_CARDS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-[24px] border border-border bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_45px_rgba(17,24,39,0.08)]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Icon size={18} />
              </div>
              <h3 className="mt-4 font-medium text-foreground">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default async function HomePage() {
  const supabase = await createClient()

  const [
    { data: heroSections },
    { data: services },
    { data: featuredProducts },
    { data: galleryItems },
    { data: reviews },
  ] = await Promise.all([
    supabase
      .from('hero_sections')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true }),
    supabase.from('services').select('*').order('created_at', { ascending: true }).limit(6),
    supabase
      .from('products')
      .select('*')
      .eq('is_featured', true)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true })
      .limit(6),
    supabase.from('gallery').select('*').order('created_at', { ascending: false }).limit(6),
    supabase.from('reviews').select('*').eq('is_approved', true).order('created_at', { ascending: false }).limit(6),
  ])

  return (
    <>
      <PremiumHeroSection heroImage={HERO_IMAGE} />
      <StatsSection />
      <ServicesSection services={services ?? []} />
      <ProductsSection products={featuredProducts ?? []} />
      <GallerySection items={galleryItems ?? []} />
      <ReviewsSection reviews={reviews ?? []} />
      <TrustStrip />
    </>
  )
}
