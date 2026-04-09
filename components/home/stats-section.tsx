import { Award, Users, Home, Wrench } from 'lucide-react'

const STATS = [
  { icon: Home, value: '500+', label: 'Projects Delivered' },
  { icon: Users, value: '450+', label: 'Happy Families' },
  { icon: Award, value: '10+', label: 'Years in Business' },
  { icon: Wrench, value: '50+', label: 'Expert Craftsmen' },
]

export default function StatsSection() {
  return (
    <section className="bg-primary py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                <Icon size={18} className="text-primary-foreground/80" />
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-primary-foreground">{value}</p>
                <p className="text-xs text-primary-foreground/70">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
