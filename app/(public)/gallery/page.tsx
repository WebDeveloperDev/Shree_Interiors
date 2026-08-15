import { createClient } from '@/lib/supabase/server'
import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Interior Design Gallery in Bhopal',
  description:
    'Explore our Bhopal interior design gallery featuring modular kitchens, wardrobes, TV panels, and premium residential spaces by Shree Interiors.',
  keywords:
    'interior design gallery Bhopal, modular kitchen designs in Bhopal, wardrobe designs in Bhopal',
}

export default async function GalleryPage() {
  const supabase = await createClient()
  const { data: items } = await supabase
    .from('gallery')
    .select('*')
    .order('created_at', { ascending: false })

  const categories = ['all', ...Array.from(new Set((items ?? []).map((i) => i.category).filter(Boolean)))]

  return (
    <div className="py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-2">Our Work</p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Project Gallery
          </h1>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Real projects, real homes. Browse through our portfolio of completed interior
            transformations.
          </p>
        </div>

        {/* Gallery grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {(items ?? []).map((item) => (
            <div
              key={item.id}
              className="relative overflow-hidden rounded-xl bg-muted group break-inside-avoid"
            >
              <Image
                src={item.image_url}
                alt={item.description ?? 'Interior project'}
                width={600}
                height={400}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-foreground/80 to-transparent">
                <p className="text-xs font-semibold text-primary-foreground capitalize">
                  {item.category}
                </p>
                {item.description && (
                  <p className="text-xs text-primary-foreground/80 mt-0.5">{item.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center bg-secondary rounded-2xl p-8 border border-border">
          <h2 className="font-serif text-2xl font-bold text-foreground mb-3">
            Love What You See?
          </h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Let us create something beautiful for your home too.
          </p>
          <a
            href="https://wa.me/917000956410?text=Hello%2C%20I%20saw%20your%20gallery%20and%20would%20like%20to%20discuss%20my%20home%20interior."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-[#1ebe5d] transition-all hover:scale-105"
          >
            Start Your Project on WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
