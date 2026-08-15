import type { Metadata, Viewport } from 'next'
import { Lato, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  variable: '--font-sans',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif',
})

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.shreeinteriors.in'

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Shree Interiors Bhopal',
  description:
    'Shree Interiors Bhopal supplies plywood, modular kitchens, wardrobes, interior design solutions, wall paints, hardware accessories, laminates, and doors for homes and offices in Bhopal.',
  url: SITE_URL,
  telephone: '+91 70009 56410',
  email: 'info@shreeinteriors.com',
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Shop No 5, Balaji parisar, Ayodhya Bypass Rd, CRWS Colony, Nishatpura',
    addressLocality: 'Bhopal',
    addressRegion: 'Madhya Pradesh',
    postalCode: '462010',
    addressCountry: 'IN',
  },
  areaServed: 'Bhopal',
  openingHours: 'Mo-Sa 09:00-19:00',
  sameAs: ['https://maps.app.goo.gl/YSGXLC6pYsvCNJRd9'],
  keywords:
    'plywood in Bhopal, interior designers in Bhopal, wall paint in Bhopal, hardware accessories in Bhopal, modular kitchen in Bhopal',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Interior materials and services',
    itemListElement: [
      { '@type': 'Offer', 'itemOffered': { '@type': 'Product', name: 'Plywood' } },
      { '@type': 'Offer', 'itemOffered': { '@type': 'Product', name: 'Laminates' } },
      { '@type': 'Offer', 'itemOffered': { '@type': 'Product', name: 'Hardware Accessories' } },
      { '@type': 'Offer', 'itemOffered': { '@type': 'Service', name: 'Interior Design' } },
      { '@type': 'Offer', 'itemOffered': { '@type': 'Service', name: 'Wall Paint Service' } },
    ],
  },
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Shree Interiors Bhopal | Plywood, Interior Design, Wall Paint & Hardware',
    template: '%s | Shree Interiors Bhopal',
  },
  description:
    'Shree Interiors Bhopal offers premium plywood, modular kitchens, wardrobes, interior design services, wall paints, laminates, doors, and hardware accessories in Bhopal.',
  keywords:
    'Shree Interiors Bhopal, plywood in Bhopal, interior designers in Bhopal, modular kitchen in Bhopal, wall paint in Bhopal, hardware accessories in Bhopal, laminate dealer in Bhopal, wardrobe showroom in Bhopal',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Shree Interiors Bhopal | Interior, Plywood & Hardware Solutions',
    description:
      'Premium interior materials, modular kitchens, wardrobes, wall paint solutions, and hardware accessories for homes and offices in Bhopal.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Shree Interiors Bhopal',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shree Interiors Bhopal',
    description:
      'Plywood, interior solutions, wall paint and hardware accessories in Bhopal.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#6b4f2e',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${lato.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
