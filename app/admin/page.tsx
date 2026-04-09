import { createClient } from '@/lib/supabase/server'
import { MessageSquare, Star, Image, Package, Wrench, Users, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default async function AdminDashboard() {
  const supabase = await createClient()

  const [
    { count: inquiries },
    { count: pendingReviews },
    { count: approvedReviews },
    { count: gallery },
    { count: heroSections },
    { count: products },
    { count: services },
  ] = await Promise.all([
    supabase.from('inquiries').select('*', { count: 'exact', head: true }).eq('status', 'new'),
    supabase.from('reviews').select('*', { count: 'exact', head: true }).eq('is_approved', false),
    supabase.from('reviews').select('*', { count: 'exact', head: true }).eq('is_approved', true),
    supabase.from('gallery').select('*', { count: 'exact', head: true }),
    supabase.from('hero_sections').select('*', { count: 'exact', head: true }),
    supabase.from('products').select('*', { count: 'exact', head: true }),
    supabase.from('services').select('*', { count: 'exact', head: true }),
  ])

  const { data: recentInquiries } = await supabase
    .from('inquiries')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5)

  const CARDS = [
    { icon: MessageSquare, label: 'New Inquiries', value: inquiries ?? 0, href: '/admin/inquiries', color: 'text-blue-600', bg: 'bg-blue-50' },
    { icon: Star, label: 'Pending Reviews', value: pendingReviews ?? 0, href: '/admin/reviews', color: 'text-amber-600', bg: 'bg-amber-50' },
    { icon: Users, label: 'Approved Reviews', value: approvedReviews ?? 0, href: '/admin/reviews', color: 'text-green-600', bg: 'bg-green-50' },
    { icon: Image, label: 'Gallery Images', value: gallery ?? 0, href: '/admin/gallery', color: 'text-purple-600', bg: 'bg-purple-50' },
    { icon: Sparkles, label: 'Hero Slides', value: heroSections ?? 0, href: '/admin/hero', color: 'text-teal-600', bg: 'bg-teal-50' },
    { icon: Package, label: 'Products', value: products ?? 0, href: '/admin/products', color: 'text-primary', bg: 'bg-primary/10' },
    { icon: Wrench, label: 'Services', value: services ?? 0, href: '/admin/services', color: 'text-orange-600', bg: 'bg-orange-50' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Welcome back. Here&apos;s an overview of your business.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {CARDS.map(({ icon: Icon, label, value, href, color, bg }) => (
          <Link
            key={label}
            href={href}
            className="bg-card border border-border rounded-xl p-5 flex items-center gap-4 hover:shadow-md transition-shadow"
          >
            <div className={`w-11 h-11 rounded-lg ${bg} flex items-center justify-center shrink-0`}>
              <Icon size={20} className={color} />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{value}</p>
              <p className="text-xs text-muted-foreground">{label}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Inquiries */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-lg font-semibold text-foreground">Recent Inquiries</h2>
          <Link href="/admin/inquiries" className="text-sm text-primary hover:underline">
            View all
          </Link>
        </div>
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          {recentInquiries && recentInquiries.length > 0 ? (
            <div className="divide-y divide-border">
              {recentInquiries.map((inq) => (
                <div key={inq.id} className="flex items-center justify-between px-5 py-4">
                  <div>
                    <p className="text-sm font-medium text-foreground">{inq.name}</p>
                    <p className="text-xs text-muted-foreground">{inq.phone}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        inq.status === 'new'
                          ? 'bg-blue-100 text-blue-700'
                          : inq.status === 'contacted'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {inq.status}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(inq.created_at).toLocaleDateString('en-IN')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-sm text-muted-foreground py-8">No inquiries yet.</p>
          )}
        </div>
      </div>
    </div>
  )
}
