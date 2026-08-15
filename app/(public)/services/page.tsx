import { createClient } from '@/lib/supabase/server'
import {
  MessageCircle,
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
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Interior Designers & Wall Paint Services in Bhopal',
  description:
    'Hire Shree Interiors Bhopal for modular kitchens, wardrobes, TV panels, vanity units, beds, carpentry labour, and wall paint services in Bhopal.',
  keywords:
    'interior designers in Bhopal, modular kitchen in Bhopal, wardrobe in Bhopal, wall paint in Bhopal, carpentry services in Bhopal',
}

const CATEGORY_LABELS: Record<string, string> = {
  interior: 'Interior Work',
  labour: 'Labour Services',
}

const CATEGORY_BG: Record<string, string> = {
  interior: 'bg-amber-50 border-amber-200',
  labour: 'bg-green-50 border-green-200',
}

const ICON_COLORS: Record<string, string> = {
  interior: 'text-amber-700 bg-amber-100',
  labour: 'text-green-700 bg-green-100',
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

export default async function ServicesPage() {
  const supabase = await createClient()
  const { data: services } = await supabase
    .from('services')
    .select('*')
    .order('category', { ascending: true })
    .order('created_at', { ascending: true })

  const grouped = (services ?? []).reduce<Record<string, typeof services>>((acc, s) => {
    if (!s) return acc
    acc[s.category] = [...(acc[s.category] ?? []), s]
    return acc
  }, {})

  return (
    <div className="py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-2">
            What We Do
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Our Services
          </h1>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto leading-relaxed">
            From concept to completion, we offer comprehensive interior solutions tailored to your
            lifestyle and budget.
          </p>
        </div>

        {/* Grouped Sections */}
        {Object.entries(grouped).map(([category, items]) => (
          <div key={category} className="mb-14">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="font-serif text-xl font-semibold text-foreground">
                {CATEGORY_LABELS[category] ?? category}
              </h2>
              <div className="flex-1 h-px bg-border" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {(items ?? []).map((service) => {
                const Icon = SERVICE_ICONS[service!.slug] ?? Home
                const iconCls = ICON_COLORS[service!.category] ?? 'text-primary bg-primary/10'
                const backgroundImage = service!.image_urls?.[0]
                return (
                  <div
                    key={service!.id}
                    className={`group relative overflow-hidden rounded-xl border p-6 flex flex-col gap-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.01] hover:shadow-xl ${CATEGORY_BG[service!.category] ?? 'bg-secondary border-border'}`}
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
                        {service!.name}
                      </h3>
                      <p className={`text-sm mt-2 leading-relaxed ${backgroundImage ? 'text-white/90' : 'text-muted-foreground'}`}>
                        {service!.description}
                      </p>
                    </div>

                    <div className="relative z-10 mt-auto">
                      <a
                        href={`https://wa.me/917000956410?text=${encodeURIComponent(service!.whatsapp_message ?? 'Hello, I am interested in ' + service!.name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${backgroundImage ? 'bg-white text-black hover:bg-white/90' : 'bg-[#25D366] text-white hover:bg-[#1ebe5d]'}`}
                      >
                        <MessageCircle size={15} />
                        {service!.is_bookable ? 'Book via WhatsApp' : 'Get Quote on WhatsApp'}
                      </a>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
