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

export const metadata: Metadata = {
  title: 'Shree Interiors – Modular Kitchens, Wardrobes & Interior Materials',
  description:
    'Shree Interiors offers premium modular kitchens, wardrobes, TV panels, plywood, laminates, doors, hardware and wallpaper. Expert interior solutions for your home.',
  keywords:
    'modular kitchen, wardrobe, interior design, plywood, laminates, doors, hardware, wallpaper, Shree Interiors',
  openGraph: {
    title: 'Shree Interiors – Premium Interior Solutions',
    description:
      'Transform your home with Shree Interiors. Modular kitchens, wardrobes, interior materials and more.',
    type: 'website',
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
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
