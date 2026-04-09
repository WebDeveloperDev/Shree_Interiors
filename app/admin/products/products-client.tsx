'use client'

import { useState } from 'react'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import { Trash2, Pencil, Plus, Check, X, GripVertical } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'

type Product = {
  id: string
  name: string
  slug: string
  description: string
  image_urls: string[]
  is_featured: boolean
  specifications: Record<string, string>
  sort_order: number | null
  created_at: string
}

export default function AdminProductsClient({ initialProducts }: { initialProducts: Product[] }) {
  const [products, setProducts] = useState(initialProducts)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newProduct, setNewProduct] = useState({
    name: '',
    slug: '',
    description: '',
    image_url: '',
    is_featured: false,
  })
  const [editId, setEditId] = useState<string | null>(null)
  const [editData, setEditData] = useState<Partial<Product>>({})
  const [loading, setLoading] = useState(false)
  const [ordering, setOrdering] = useState(false)
  const [draggedId, setDraggedId] = useState<string | null>(null)
  const supabase = createClient()

  function autoSlug(value: string) {
    return value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }

  function getNextSortOrder(list: Product[]) {
    return list.reduce((max, product) => Math.max(max, product.sort_order ?? 0), 0) + 1
  }

  function compareProducts(a: Product, b: Product) {
    const orderA = a.sort_order ?? Number.MAX_SAFE_INTEGER
    const orderB = b.sort_order ?? Number.MAX_SAFE_INTEGER

    if (orderA !== orderB) return orderA - orderB
    return new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
  }

  function moveProduct(list: Product[], activeId: string, overId: string) {
    const fromIndex = list.findIndex((item) => item.id === activeId)
    const toIndex = list.findIndex((item) => item.id === overId)

    if (fromIndex === -1 || toIndex === -1 || fromIndex === toIndex) return list

    const next = [...list]
    const [moved] = next.splice(fromIndex, 1)
    next.splice(toIndex, 0, moved)
    return next
  }

  async function persistOrder(nextProducts: Product[]) {
    setOrdering(true)

    const payload = nextProducts.map((product, index) => ({
      id: product.id,
      sort_order: index + 1,
    }))

    const results = await Promise.all(
      payload.map(({ id, sort_order }) => supabase.from('products').update({ sort_order }).eq('id', id))
    )

    const hasError = results.some(({ error }) => error)

    if (!hasError) {
      setProducts(nextProducts.map((product, index) => ({ ...product, sort_order: index + 1 })))
    }

    setOrdering(false)
  }

  async function addProduct() {
    if (!newProduct.name.trim()) return

    setLoading(true)
    const nextSortOrder = getNextSortOrder(products)
    const { data, error } = await supabase
      .from('products')
      .insert({
        name: newProduct.name.trim(),
        slug: (newProduct.slug || autoSlug(newProduct.name)).trim(),
        description: newProduct.description.trim() || null,
        image_urls: newProduct.image_url.trim() ? [newProduct.image_url.trim()] : [],
        is_featured: newProduct.is_featured,
        sort_order: nextSortOrder,
      })
      .select()
      .single()

    if (!error && data) {
      setProducts((prev) => [...prev, data].sort(compareProducts))
      setNewProduct({ name: '', slug: '', description: '', image_url: '', is_featured: false })
      setShowAddForm(false)
    }

    setLoading(false)
  }

  function startEdit(p: Product) {
    setEditId(p.id)
    setEditData({ name: p.name, description: p.description, is_featured: p.is_featured })
  }

  async function saveEdit(id: string) {
    setLoading(true)
    await supabase
      .from('products')
      .update({ name: editData.name, description: editData.description, is_featured: editData.is_featured })
      .eq('id', id)
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, name: editData.name ?? p.name, description: editData.description ?? p.description, is_featured: editData.is_featured ?? p.is_featured }
          : p
      ).sort(compareProducts)
    )
    setEditId(null)
    setLoading(false)
  }

  async function toggleFeatured(id: string, current: boolean) {
    await supabase.from('products').update({ is_featured: !current }).eq('id', id)
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, is_featured: !current } : p)))
  }

  async function handleDrop(activeId: string, overId: string) {
    if (activeId === overId) return
    const nextProducts = moveProduct([...products].sort(compareProducts), activeId, overId)
    await persistOrder(nextProducts)
  }

  async function deleteProduct(id: string) {
    if (!confirm('Delete this product?')) return
    await supabase.from('products').delete().eq('id', id)
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  const orderedProducts = [...products].sort(compareProducts)

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">Products</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{products.length} products</p>
        </div>
        <Button
          onClick={() => setShowAddForm((v) => !v)}
          size="sm"
          className="bg-primary text-primary-foreground hover:bg-primary/90"
          disabled={ordering}
        >
          <Plus size={15} className="mr-1.5" />
          Add Product
        </Button>
      </div>

      {showAddForm && (
        <div className="mb-6 bg-card border border-border rounded-xl p-5 space-y-3">
          <h2 className="font-medium text-sm text-foreground">Add New Product</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              placeholder="Product name"
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct((prev) => ({
                  ...prev,
                  name: e.target.value,
                  slug: autoSlug(e.target.value),
                }))
              }
              className="bg-background"
            />
            <Input
              placeholder="Slug"
              value={newProduct.slug}
              onChange={(e) => setNewProduct((prev) => ({ ...prev, slug: e.target.value }))}
              className="bg-background"
            />
          </div>
          <Textarea
            placeholder="Description"
            value={newProduct.description}
            onChange={(e) => setNewProduct((prev) => ({ ...prev, description: e.target.value }))}
            rows={3}
            className="bg-background resize-none"
          />
          <Input
            placeholder="Primary image URL (optional)"
            value={newProduct.image_url}
            onChange={(e) => setNewProduct((prev) => ({ ...prev, image_url: e.target.value }))}
            className="bg-background"
          />
          <label className="flex items-center gap-2 text-sm text-foreground">
            <input
              type="checkbox"
              checked={newProduct.is_featured}
              onChange={(e) => setNewProduct((prev) => ({ ...prev, is_featured: e.target.checked }))}
            />
            Mark as featured
          </label>
          <div className="flex items-center gap-2">
            <Button
              onClick={addProduct}
              disabled={loading || !newProduct.name.trim()}
              size="sm"
              className="bg-primary text-primary-foreground"
            >
              {loading ? 'Adding...' : 'Add Product'}
            </Button>
            <Button
              onClick={() => setShowAddForm(false)}
              size="sm"
              variant="outline"
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="divide-y divide-border">
          {orderedProducts.map((product, index) => (
            <div
              key={product.id}
              className={`p-5 transition-colors ${draggedId === product.id ? 'bg-secondary/60' : ''}`}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (draggedId) {
                  void handleDrop(draggedId, product.id)
                  setDraggedId(null)
                }
              }}
            >
              {editId === product.id ? (
                <div className="space-y-3">
                  <Input
                    value={editData.name ?? ''}
                    onChange={(e) => setEditData((d) => ({ ...d, name: e.target.value }))}
                    className="bg-background font-medium"
                  />
                  <Textarea
                    value={editData.description ?? ''}
                    onChange={(e) => setEditData((d) => ({ ...d, description: e.target.value }))}
                    className="bg-background text-sm resize-none"
                    rows={2}
                  />
                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={editData.is_featured ?? false}
                        onChange={(e) => setEditData((d) => ({ ...d, is_featured: e.target.checked }))}
                      />
                      Featured
                    </label>
                    <Button onClick={() => saveEdit(product.id)} size="sm" disabled={loading} className="bg-primary text-primary-foreground">
                      <Check size={13} className="mr-1" /> Save
                    </Button>
                    <Button onClick={() => setEditId(null)} size="sm" variant="outline">
                      <X size={13} className="mr-1" /> Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-4">
                  <button
                    type="button"
                    className="mt-4 flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-muted-foreground hover:text-foreground cursor-grab active:cursor-grabbing shrink-0"
                    draggable
                    onDragStart={() => setDraggedId(product.id)}
                    onDragEnd={() => setDraggedId(null)}
                    aria-label={`Drag ${product.name} to reorder`}
                    title="Drag to reorder"
                  >
                    <GripVertical size={16} />
                  </button>
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-muted shrink-0">
                    {product.image_urls?.[0] ? (
                      <Image src={product.image_urls[0]} alt={product.name} fill className="object-cover" sizes="64px" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl">📦</div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-foreground">{product.name}</h3>
                      <span className="text-[11px] font-medium text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
                        #{product.sort_order ?? index + 1}
                      </span>
                      {product.is_featured && (
                        <span className="text-xs bg-accent/20 text-accent px-2 py-0.5 rounded-full font-medium">Featured</span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{product.description}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => toggleFeatured(product.id, product.is_featured)}
                      className={`p-2 rounded-lg text-xs transition-colors ${product.is_featured ? 'bg-accent/20 text-accent' : 'bg-secondary text-muted-foreground hover:text-foreground'}`}
                      title={product.is_featured ? 'Unfeature' : 'Feature'}
                    >
                      <Plus size={13} />
                    </button>
                    <button
                      onClick={() => startEdit(product)}
                      className="p-2 rounded-lg bg-secondary text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      onClick={() => deleteProduct(product.id)}
                      className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Drag the handle to change product order. The storefront uses the same order.
      </p>
    </div>
  )
}
