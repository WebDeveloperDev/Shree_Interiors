'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Phone, Mail, MessageSquare, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

type Inquiry = {
  id: string
  name: string
  phone: string
  email: string | null
  message: string | null
  source_type: string
  status: string
  created_at: string
}

const STATUS_OPTIONS = ['new', 'contacted', 'closed'] as const
const STATUS_COLORS: Record<string, string> = {
  new: 'bg-blue-100 text-blue-700',
  contacted: 'bg-green-100 text-green-700',
  closed: 'bg-muted text-muted-foreground',
}

export default function InquiriesClient({ initialInquiries }: { initialInquiries: Inquiry[] }) {
  const [inquiries, setInquiries] = useState(initialInquiries)
  const [filter, setFilter] = useState<'all' | 'new' | 'contacted' | 'closed'>('all')
  const supabase = createClient()

  const filtered = filter === 'all' ? inquiries : inquiries.filter((i) => i.status === filter)

  async function updateStatus(id: string, status: string) {
    await supabase.from('inquiries').update({ status }).eq('id', id)
    setInquiries((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)))
  }

  async function deleteInquiry(id: string) {
    if (!confirm('Delete this inquiry?')) return
    await supabase.from('inquiries').delete().eq('id', id)
    setInquiries((prev) => prev.filter((i) => i.id !== id))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">Inquiries</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{inquiries.length} total inquiries</p>
        </div>
        <div className="flex gap-2">
          {(['all', 'new', 'contacted', 'closed'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                filter === f
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-muted-foreground hover:text-foreground'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {filtered.length === 0 ? (
          <p className="text-center text-sm text-muted-foreground py-10">No inquiries found.</p>
        ) : (
          <div className="divide-y divide-border">
            {filtered.map((inq) => (
              <div key={inq.id} className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-semibold text-foreground">{inq.name}</h3>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[inq.status]}`}
                      >
                        {inq.status}
                      </span>
                      <span className="text-xs text-muted-foreground capitalize bg-muted px-2 py-0.5 rounded-full">
                        {inq.source_type}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 mt-2">
                      <a
                        href={`tel:${inq.phone}`}
                        className="flex items-center gap-1.5 text-xs text-foreground hover:text-primary transition-colors"
                      >
                        <Phone size={12} />
                        {inq.phone}
                      </a>
                      {inq.email && (
                        <a
                          href={`mailto:${inq.email}`}
                          className="flex items-center gap-1.5 text-xs text-foreground hover:text-primary transition-colors"
                        >
                          <Mail size={12} />
                          {inq.email}
                        </a>
                      )}
                    </div>
                    {inq.message && (
                      <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{inq.message}</p>
                    )}
                    <p className="mt-1.5 text-xs text-muted-foreground">
                      {new Date(inq.created_at).toLocaleString('en-IN')}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`https://wa.me/${inq.phone.replace(/\D/g, '')}?text=Hello ${inq.name}, thank you for contacting Shree Interiors.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 transition-colors"
                      aria-label="Reply on WhatsApp"
                    >
                      <MessageSquare size={14} />
                    </a>
                    <select
                      value={inq.status}
                      onChange={(e) => updateStatus(inq.id, e.target.value)}
                      className="text-xs border border-border rounded-lg px-2 py-1.5 bg-background text-foreground"
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => deleteInquiry(inq.id)}
                      className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                      aria-label="Delete inquiry"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
