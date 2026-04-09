'use client'

import { useState } from 'react'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import { Trash2, Plus } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

type GalleryItem = {
  id: string
  image_url: string
  category: string
  description: string
  created_at: string
}

export default function AdminGalleryClient({ initialItems }: { initialItems: GalleryItem[] }) {
  const [items, setItems] = useState(initialItems)
  const [adding, setAdding] = useState(false)
  const [form, setForm] = useState({ image_url: '', category: '', description: '' })
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  async function addItem() {
    if (!form.image_url.trim()) return
    setLoading(true)
    const { data, error } = await supabase
      .from('gallery')
      .insert({
        image_url: form.image_url.trim(),
        category: form.category.trim() || 'general',
        description: form.description.trim() || null,
      })
      .select()
      .single()

    if (!error && data) {
      setItems((prev) => [data, ...prev])
      setForm({ image_url: '', category: '', description: '' })
      setAdding(false)
    }
    setLoading(false)
  }

  async function deleteItem(id: string) {
    if (!confirm('Delete this image?')) return
    await supabase.from('gallery').delete().eq('id', id)
    setItems((prev) => prev.filter((i) => i.id !== id))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">Gallery</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{items.length} images</p>
        </div>
        <Button
          onClick={() => setAdding(!adding)}
          size="sm"
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Plus size={15} className="mr-1.5" />
          Add Image
        </Button>
      </div>

      {/* Add form */}
      {adding && (
        <div className="mb-6 bg-card border border-border rounded-xl p-5 space-y-3">
          <h2 className="font-medium text-sm text-foreground">Add Gallery Image</h2>
          <Input
            placeholder="Image URL (https://...)"
            value={form.image_url}
            onChange={(e) => setForm((f) => ({ ...f, image_url: e.target.value }))}
            className="bg-background"
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              placeholder="Category (kitchen, bedroom...)"
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              className="bg-background"
            />
            <Input
              placeholder="Description (optional)"
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              className="bg-background"
            />
          </div>
          <div className="flex gap-2">
            <Button
              onClick={addItem}
              disabled={loading}
              size="sm"
              className="bg-primary text-primary-foreground"
            >
              {loading ? 'Adding...' : 'Add Image'}
            </Button>
            <Button
              onClick={() => setAdding(false)}
              size="sm"
              variant="outline"
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map((item) => (
          <div key={item.id} className="relative group rounded-xl overflow-hidden bg-muted aspect-square">
            <Image
              src={item.image_url}
              alt={item.description ?? 'Gallery image'}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/50 transition-colors" />
            <button
              onClick={() => deleteItem(item.id)}
              className="absolute top-2 right-2 p-1.5 rounded-lg bg-destructive text-white opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Delete image"
            >
              <Trash2 size={13} />
            </button>
            <div className="absolute bottom-0 left-0 right-0 p-2 translate-y-full group-hover:translate-y-0 transition-transform bg-foreground/60">
              <p className="text-xs text-primary-foreground capitalize">{item.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
