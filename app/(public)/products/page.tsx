import { createClient } from '@/lib/supabase/server'
import Image from 'next/image'
import { MessageCircle } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Plywood, Laminates & Hardware Accessories in Bhopal',
  description:
    'Buy premium plywood, laminates, flush doors, acrylic sheets, hardware accessories, wallpaper and interior materials in Bhopal from Shree Interiors.',
  keywords:
    'plywood in Bhopal, laminate dealer in Bhopal, hardware accessories in Bhopal, interior materials in Bhopal, flush doors in Bhopal',
}

export default async function ProductsPage() {
  const supabase = await createClient()
  const { data: products } = await supabase
    .from('products')
    .select('*, categories(name)')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true })

  return (
    <div className="py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-2">
            Our Range
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Products & Materials
          </h1>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Premium building and interior materials sourced from trusted brands — available at
            the best prices.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {(products ?? []).map((product) => (
            <div
              key={product.id}
              className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow group"
            >
              <div className="relative h-52 overflow-hidden bg-muted">
                {product.image_urls?.[0] ? (
                  <Image
                    src={product.image_urls[0]}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-secondary">
                    <span className="text-sm text-muted-foreground">No image</span>
                  </div>
                )}
                {product.is_featured && (
                  <span className="absolute top-3 left-3 bg-accent text-foreground text-xs font-semibold px-2 py-0.5 rounded-full">
                    Featured
                  </span>
                )}
              </div>

              <div className="p-5">
                <h2 className="font-serif text-lg font-semibold text-foreground">{product.name}</h2>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                  {product.description}
                </p>

                {/* Specs */}
                {product.specifications && (
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {Object.entries(product.specifications as Record<string, string>).map(([k, v]) => (
                      <div key={k} className="bg-secondary rounded-lg p-2">
                        <p className="text-xs text-muted-foreground capitalize">{k}</p>
                        <p className="text-xs font-medium text-foreground mt-0.5">{v}</p>
                      </div>
                    ))}
                  </div>
                )}

                <a
                  href={`https://wa.me/917000956410?text=${encodeURIComponent('Hello, I want to know more about ' + product.name + '.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#1ebe5d] transition-colors"
                >
                  <MessageCircle size={15} />
                  Enquire on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
