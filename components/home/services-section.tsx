import Link from 'next/link'
import {
  MessageCircle,
  ArrowRight,
  ChefHat,
  DoorOpen,
  Tv,
  Bath,
  Bed,
  Hammer,
  Brush,
  Home,
  type LucideIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Service {
  id: string
  name: string
  slug: string
  category: string
  description: string
  image_urls?: string[] | null
  is_bookable: boolean
  whatsapp_message: string
}

const SERVICE_ICONS: Record<string, LucideIcon> = {
  'modular-kitchen': ChefHat,
  'wardrobe': DoorOpen,
  'tv-panel': Tv,
  'vanity-unit': Bath,
  'beds-headboards': Bed,
  'carpentry-labour': Hammer,
  'wall-paint-labour': Brush,
}

const CATEGORY_COLORS: Record<string, string> = {
  interior: 'bg-amber-50 border-amber-200',
  labour: 'bg-green-50 border-green-200',
}

const ICON_COLORS: Record<string, string> = {
  interior: 'text-amber-700 bg-amber-100',
  labour: 'text-green-700 bg-green-100',
}

export default function ServicesSection({ services }: { services: Service[] }) {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-2">
            What We Offer
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Our Interior Services
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto leading-relaxed">
            From modular kitchens to complete home interiors, we handle every detail
            with precision and care.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service) => {
            const Icon = SERVICE_ICONS[service.slug] ?? Home
            const iconCls = ICON_COLORS[service.category] ?? 'text-primary bg-primary/10'
            const backgroundImage = service.image_urls?.[0]
            return (
              <div
                key={service.id}
                className={`group relative overflow-hidden rounded-xl border p-6 flex flex-col gap-3 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.01] hover:shadow-xl ${CATEGORY_COLORS[service.category] ?? 'bg-secondary border-border'}`}
                style={backgroundImage ? { backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
              >
                {backgroundImage && (
                  <div className="absolute inset-0 bg-black/55 transition-colors duration-300 group-hover:bg-black/45" aria-hidden="true" />
                )}
                <div className={`relative z-10 w-11 h-11 rounded-lg flex items-center justify-center ${iconCls}`}>
                  <Icon size={20} />
                </div>
                <div className="relative z-10">
                  <h3 className={`font-serif text-lg font-semibold ${backgroundImage ? 'text-white' : 'text-foreground'}`}>
                    {service.name}
                  </h3>
                  <p className={`text-sm mt-1 leading-relaxed line-clamp-3 ${backgroundImage ? 'text-white/90' : 'text-muted-foreground'}`}>
                    {service.description}
                  </p>
                </div>
                <div className="relative z-10 mt-auto pt-3">
                  <a
                    href={`https://wa.me/917389766396?text=${encodeURIComponent(service.whatsapp_message ?? 'Hello, I am interested in ' + service.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 text-sm font-medium transition-colors ${backgroundImage ? 'text-white hover:text-white/90' : 'text-[#25D366] hover:text-[#1ebe5d]'}`}
                  >
                    <MessageCircle size={15} />
                    {service.is_bookable ? 'Book via WhatsApp' : 'Enquire on WhatsApp'}
                  </a>
                </div>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-10">
          <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            <Link href="/services" className="flex items-center gap-2">
              View All Services <ArrowRight size={16} />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
