'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Pencil, Trash2, Plus, X, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

type HeroSection = {
  id: string
  title: string
  description: string | null
  image_url: string
  primary_button_label: string
  primary_button_href: string
  primary_button_new_tab: boolean
  secondary_button_label: string
  secondary_button_href: string
  secondary_button_new_tab: boolean
  is_active: boolean
  sort_order: number | null
  created_at: string
}

const EMPTY_FORM = {
  title: '',
  description: '',
  image_url: '',
  primary_button_label: '',
  primary_button_href: '',
  primary_button_new_tab: true,
  secondary_button_label: '',
  secondary_button_href: '',
  secondary_button_new_tab: false,
  is_active: true,
  sort_order: 0,
}

export default function AdminHeroClient({ initialSections }: { initialSections: HeroSection[] }) {
  const [sections, setSections] = useState(initialSections)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<HeroSection | null>(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const supabase = createClient()

  function openAdd() {
    const nextSortOrder = sections.reduce((max, item) => Math.max(max, item.sort_order ?? 0), 0) + 1
    setEditing(null)
    setForm({ ...EMPTY_FORM, sort_order: nextSortOrder })
    setShowForm(true)
  }

  function openEdit(section: HeroSection) {
    setEditing(section)
    setForm({
      title: section.title,
      description: section.description ?? '',
      image_url: section.image_url,
      primary_button_label: section.primary_button_label,
      primary_button_href: section.primary_button_href,
      primary_button_new_tab: section.primary_button_new_tab,
      secondary_button_label: section.secondary_button_label,
      secondary_button_href: section.secondary_button_href,
      secondary_button_new_tab: section.secondary_button_new_tab,
      is_active: section.is_active,
      sort_order: section.sort_order ?? 0,
    })
    setShowForm(true)
  }

  async function handleSave() {
    setSaving(true)

    const payload = {
      title: form.title.trim(),
      description: form.description.trim() || null,
      image_url: form.image_url.trim(),
      primary_button_label: form.primary_button_label.trim(),
      primary_button_href: form.primary_button_href.trim(),
      primary_button_new_tab: form.primary_button_new_tab,
      secondary_button_label: form.secondary_button_label.trim(),
      secondary_button_href: form.secondary_button_href.trim(),
      secondary_button_new_tab: form.secondary_button_new_tab,
      is_active: form.is_active,
      sort_order: Number.isFinite(form.sort_order) ? Number(form.sort_order) : 0,
    }

    if (editing) {
      const { data } = await supabase
        .from('hero_sections')
        .update(payload)
        .eq('id', editing.id)
        .select()
        .single()

      if (data) {
        setSections((prev) =>
          prev
            .map((item) => (item.id === editing.id ? data : item))
            .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
        )
      }
    } else {
      const { data } = await supabase.from('hero_sections').insert(payload).select().single()

      if (data) {
        setSections((prev) => [...prev, data].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)))
      }
    }

    setSaving(false)
    setShowForm(false)
  }

  async function deleteSection(id: string) {
    if (!confirm('Delete this hero slide?')) return
    await supabase.from('hero_sections').delete().eq('id', id)
    setSections((prev) => prev.filter((section) => section.id !== id))
  }

  const ordered = [...sections].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">Hero Section</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{sections.length} hero slides</p>
        </div>
        <Button
          onClick={openAdd}
          className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2"
          size="sm"
        >
          <Plus size={15} />
          Add Hero Slide
        </Button>
      </div>

      {showForm && (
        <div className="bg-card border border-border rounded-xl p-6 mb-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-serif text-lg font-semibold text-foreground">
              {editing ? 'Edit Hero Slide' : 'Add Hero Slide'}
            </h2>
            <button
              onClick={() => setShowForm(false)}
              className="p-1.5 rounded-lg text-muted-foreground hover:bg-secondary transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Title</label>
              <Input
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                placeholder="Transform Your Home Into a Dream Space"
                className="bg-background"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Description</label>
              <Textarea
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                placeholder="Describe this hero message..."
                rows={3}
                className="bg-background resize-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Background Image URL</label>
              <Input
                value={form.image_url}
                onChange={(e) => setForm((f) => ({ ...f, image_url: e.target.value }))}
                placeholder="https://images.unsplash.com/..."
                className="bg-background"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Sort Order</label>
              <Input
                type="number"
                value={form.sort_order}
                onChange={(e) => setForm((f) => ({ ...f, sort_order: Number(e.target.value) || 0 }))}
                className="bg-background"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Primary Button Label</label>
              <Input
                value={form.primary_button_label}
                onChange={(e) => setForm((f) => ({ ...f, primary_button_label: e.target.value }))}
                placeholder="Get Free Consultation"
                className="bg-background"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Primary Button Link</label>
              <Input
                value={form.primary_button_href}
                onChange={(e) => setForm((f) => ({ ...f, primary_button_href: e.target.value }))}
                placeholder="https://wa.me/..."
                className="bg-background"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Secondary Button Label</label>
              <Input
                value={form.secondary_button_label}
                onChange={(e) => setForm((f) => ({ ...f, secondary_button_label: e.target.value }))}
                placeholder="View Our Work"
                className="bg-background"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Secondary Button Link</label>
              <Input
                value={form.secondary_button_href}
                onChange={(e) => setForm((f) => ({ ...f, secondary_button_href: e.target.value }))}
                placeholder="/gallery"
                className="bg-background"
              />
            </div>

            <div className="flex items-center gap-3 pt-5">
              <input
                type="checkbox"
                id="primary_button_new_tab"
                checked={form.primary_button_new_tab}
                onChange={(e) => setForm((f) => ({ ...f, primary_button_new_tab: e.target.checked }))}
                className="rounded border-border"
              />
              <label htmlFor="primary_button_new_tab" className="text-sm text-foreground">
                Primary button opens in new tab
              </label>
            </div>
            <div className="flex items-center gap-3 pt-5">
              <input
                type="checkbox"
                id="secondary_button_new_tab"
                checked={form.secondary_button_new_tab}
                onChange={(e) => setForm((f) => ({ ...f, secondary_button_new_tab: e.target.checked }))}
                className="rounded border-border"
              />
              <label htmlFor="secondary_button_new_tab" className="text-sm text-foreground">
                Secondary button opens in new tab
              </label>
            </div>
            <div className="flex items-center gap-3 sm:col-span-2">
              <input
                type="checkbox"
                id="is_active"
                checked={form.is_active}
                onChange={(e) => setForm((f) => ({ ...f, is_active: e.target.checked }))}
                className="rounded border-border"
              />
              <label htmlFor="is_active" className="text-sm text-foreground">
                Show this slide on website
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-5">
            <Button variant="outline" size="sm" onClick={() => setShowForm(false)}>
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={handleSave}
              disabled={
                saving ||
                !form.title.trim() ||
                !form.image_url.trim() ||
                !form.primary_button_label.trim() ||
                !form.primary_button_href.trim() ||
                !form.secondary_button_label.trim() ||
                !form.secondary_button_href.trim()
              }
              className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2"
            >
              <Check size={14} />
              {saving ? 'Saving...' : editing ? 'Update Hero Slide' : 'Add Hero Slide'}
            </Button>
          </div>
        </div>
      )}

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="divide-y divide-border">
          {ordered.map((section) => (
            <div key={section.id} className="flex items-center justify-between px-5 py-4 gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-medium text-foreground">{section.title}</span>
                  <span className="text-xs bg-secondary px-2 py-0.5 rounded-full text-muted-foreground">
                    #{section.sort_order ?? 0}
                  </span>
                  {section.is_active ? (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                      Active
                    </span>
                  ) : (
                    <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full font-medium">
                      Hidden
                    </span>
                  )}
                </div>
                {section.description && (
                  <p className="text-xs text-muted-foreground mt-0.5 truncate max-w-2xl">{section.description}</p>
                )}
                <p className="text-xs text-muted-foreground mt-0.5 truncate max-w-2xl">
                  Primary: {section.primary_button_label} {'->'} {section.primary_button_href}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 truncate max-w-2xl">
                  Secondary: {section.secondary_button_label} {'->'} {section.secondary_button_href}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => openEdit(section)}
                  className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
                  aria-label="Edit hero slide"
                >
                  <Pencil size={14} />
                </button>
                <button
                  onClick={() => deleteSection(section.id)}
                  className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                  aria-label="Delete hero slide"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {ordered.length === 0 && (
        <p className="text-center text-sm text-muted-foreground py-10">
          No hero slides yet. Add your first hero slide above.
        </p>
      )}
    </div>
  )
}
