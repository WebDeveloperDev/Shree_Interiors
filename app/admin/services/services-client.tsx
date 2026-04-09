'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Pencil, Trash2, Plus, X, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

type Service = {
  id: string
  name: string
  slug: string
  category: string
  description: string | null
  image_urls: string[] | null
  is_bookable: boolean
  whatsapp_message: string | null
  created_at: string
}

const CATEGORY_LABELS: Record<string, string> = {
  interior: 'Interior Work',
  labour: 'Labour Services',
}

const EMPTY_FORM = {
  name: '',
  slug: '',
  category: 'interior',
  description: '',
  image_url: '',
  is_bookable: false,
  whatsapp_message: '',
}

export default function AdminServicesClient({ initialServices }: { initialServices: Service[] }) {
  const [services, setServices] = useState(initialServices)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Service | null>(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const supabase = createClient()

  function openAdd() {
    setEditing(null)
    setForm(EMPTY_FORM)
    setShowForm(true)
  }

  function openEdit(s: Service) {
    setEditing(s)
    setForm({
      name: s.name,
      slug: s.slug,
      category: s.category,
      description: s.description ?? '',
      image_url: s.image_urls?.[0] ?? '',
      is_bookable: s.is_bookable,
      whatsapp_message: s.whatsapp_message ?? '',
    })
    setShowForm(true)
  }

  function autoSlug(name: string) {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }

  async function handleSave() {
    setSaving(true)
    const payload = {
      name: form.name,
      slug: form.slug || autoSlug(form.name),
      category: form.category,
      description: form.description || null,
      image_urls: form.image_url ? [form.image_url] : [],
      is_bookable: form.is_bookable,
      whatsapp_message: form.whatsapp_message || null,
    }

    if (editing) {
      const { data } = await supabase
        .from('services')
        .update(payload)
        .eq('id', editing.id)
        .select()
        .single()
      if (data) setServices((prev) => prev.map((s) => (s.id === editing.id ? data : s)))
    } else {
      const { data } = await supabase.from('services').insert(payload).select().single()
      if (data) setServices((prev) => [...prev, data])
    }
    setSaving(false)
    setShowForm(false)
  }

  async function deleteService(id: string) {
    if (!confirm('Delete this service?')) return
    await supabase.from('services').delete().eq('id', id)
    setServices((prev) => prev.filter((s) => s.id !== id))
  }

  const grouped = services.reduce<Record<string, Service[]>>((acc, s) => {
    acc[s.category] = [...(acc[s.category] ?? []), s]
    return acc
  }, {})

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">Services</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{services.length} services</p>
        </div>
        <Button
          onClick={openAdd}
          className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2"
          size="sm"
        >
          <Plus size={15} />
          Add Service
        </Button>
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <div className="bg-card border border-border rounded-xl p-6 mb-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-serif text-lg font-semibold text-foreground">
              {editing ? 'Edit Service' : 'Add New Service'}
            </h2>
            <button
              onClick={() => setShowForm(false)}
              className="p-1.5 rounded-lg text-muted-foreground hover:bg-secondary transition-colors"
            >
              <X size={16} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Name</label>
              <Input
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    name: e.target.value,
                    slug: autoSlug(e.target.value),
                  }))
                }
                placeholder="Modular Kitchen"
                className="bg-background"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Slug</label>
              <Input
                value={form.slug}
                onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                placeholder="modular-kitchen"
                className="bg-background"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                className="w-full text-sm border border-border rounded-lg px-3 py-2 bg-background text-foreground"
              >
                <option value="interior">Interior Work</option>
                <option value="labour">Labour Services</option>
              </select>
            </div>
            <div className="flex items-center gap-3 pt-5">
              <input
                type="checkbox"
                id="is_bookable"
                checked={form.is_bookable}
                onChange={(e) => setForm((f) => ({ ...f, is_bookable: e.target.checked }))}
                className="rounded border-border"
              />
              <label htmlFor="is_bookable" className="text-sm text-foreground">
                Bookable via WhatsApp
              </label>
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-medium text-muted-foreground mb-1 block">
                Description
              </label>
              <Textarea
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                placeholder="Service description..."
                rows={3}
                className="bg-background resize-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-medium text-muted-foreground mb-1 block">
                Image URL (Card Background)
              </label>
              <Input
                value={form.image_url}
                onChange={(e) => setForm((f) => ({ ...f, image_url: e.target.value }))}
                placeholder="https://images.unsplash.com/..."
                className="bg-background"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-medium text-muted-foreground mb-1 block">
                WhatsApp Message
              </label>
              <Input
                value={form.whatsapp_message}
                onChange={(e) => setForm((f) => ({ ...f, whatsapp_message: e.target.value }))}
                placeholder="Hello, I am interested in..."
                className="bg-background"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 mt-5">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={handleSave}
              disabled={saving || !form.name}
              className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2"
            >
              <Check size={14} />
              {saving ? 'Saving...' : editing ? 'Update Service' : 'Add Service'}
            </Button>
          </div>
        </div>
      )}

      {/* Grouped Services */}
      {Object.entries(grouped).map(([category, items]) => (
        <div key={category} className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              {CATEGORY_LABELS[category] ?? category}
            </h2>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="divide-y divide-border">
              {items.map((service) => (
                <div key={service.id} className="flex items-center justify-between px-5 py-4 gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-medium text-foreground">{service.name}</span>
                      {service.is_bookable && (
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                          Bookable
                        </span>
                      )}
                    </div>
                    {service.description && (
                      <p className="text-xs text-muted-foreground mt-0.5 truncate max-w-md">
                        {service.description}
                      </p>
                    )}
                    {service.image_urls?.[0] && (
                      <p className="text-xs text-muted-foreground mt-0.5 truncate max-w-md">
                        Image: {service.image_urls[0]}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => openEdit(service)}
                      className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
                      aria-label="Edit service"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => deleteService(service.id)}
                      className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                      aria-label="Delete service"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}

      {services.length === 0 && (
        <p className="text-center text-sm text-muted-foreground py-10">
          No services yet. Add your first service above.
        </p>
      )}
    </div>
  )
}
