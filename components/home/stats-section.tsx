import { Award, Users, Home, Wrench } from 'lucide-react'

const STATS = [
  { icon: Home, value: '500+', label: 'Projects Delivered' },
  { icon: Users, value: '450+', label: 'Happy Families' },
  { icon: Award, value: '10+', label: 'Years in Business' },
  { icon: Wrench, value: '50+', label: 'Expert Craftsmen' },
]

export default function StatsSection() {
  return (
    <section className="bg-[linear-gradient(180deg,#fafaf9,#f4f1ec)] py-10">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-6 lg:px-6 xl:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-3 rounded-[20px] border border-border bg-white/80 px-5 py-4 shadow-sm backdrop-blur-sm">
              <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon size={18} />
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-foreground">{value}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
