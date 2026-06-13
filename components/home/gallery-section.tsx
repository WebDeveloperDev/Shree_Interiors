import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface GalleryItem {
  id: string
  image_url: string
  category: string
  description: string
}

export default function GallerySection({ items }: { items: GalleryItem[] }) {
  return (
    <section className="py-16 bg-background">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-6 lg:px-6 xl:px-6">
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-2">
            Our Work
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Project Gallery
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Browse through our recent interior projects and get inspired for your own home.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {items.map((item, i) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-[24px] border border-border bg-white shadow-sm ${i === 0 ? 'col-span-2 row-span-2' : ''}`}
              style={{ aspectRatio: i === 0 ? '16/9' : '4/3' }}
            >
              <Image
                src={item.image_url}
                alt={item.description ?? 'Interior project'}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full transition-transform duration-300 group-hover:translate-y-0 bg-gradient-to-t from-foreground/80 to-transparent">
                <p className="text-xs text-primary-foreground font-medium capitalize">{item.category}</p>
                {item.description && (
                  <p className="text-xs text-primary-foreground/80 line-clamp-1">{item.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            <Link href="/gallery" className="flex items-center gap-2">
              View Full Gallery <ArrowRight size={16} />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
