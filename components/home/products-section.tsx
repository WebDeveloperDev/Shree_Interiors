import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Product {
  id: string
  name: string
  slug: string
  description: string
  image_urls: string[]
  is_featured: boolean
  specifications: Record<string, string>
}

export default function ProductsSection({ products }: { products: Product[] }) {
  return (
    <section className="py-16 bg-[linear-gradient(180deg,#fafaf9,#f7f5f1)]">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-6 lg:px-6 xl:px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-2">
            Materials & Products
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Quality Products We Carry
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Top-grade plywood, laminates, doors, hardware and more —
            sourced from trusted brands and available at the best prices.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-[24px] border border-border bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(17,24,39,0.08)]"
            >
              <div className="relative h-48 overflow-hidden bg-muted">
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
              </div>
              <div className="p-5">
                <h3 className="font-serif text-lg font-semibold text-foreground">{product.name}</h3>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed line-clamp-2">
                  {product.description}
                </p>
                {product.specifications && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {Object.entries(product.specifications)
                      .slice(0, 2)
                      .map(([k, v]) => (
                        <span
                          key={k}
                          className="text-xs bg-secondary px-2 py-0.5 rounded-full text-secondary-foreground"
                        >
                          {v}
                        </span>
                      ))}
                  </div>
                )}
                <div className="mt-4">
                  <a
                    href={`https://wa.me/917000956410?text=${encodeURIComponent('Hello, I want to know more about ' + product.name + '.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#25D366] hover:text-[#1ebe5d] transition-colors"
                  >
                    <MessageCircle size={14} />
                    Ask for Price
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            <Link href="/products" className="flex items-center gap-2">
              View All Products <ArrowRight size={16} />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
