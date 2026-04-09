'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Star, Check, Trash2, X } from 'lucide-react'

type Review = {
  id: string
  name: string
  rating: number
  review: string
  is_approved: boolean
  created_at: string
}

export default function AdminReviewsClient({ initialReviews }: { initialReviews: Review[] }) {
  const [reviews, setReviews] = useState(initialReviews)
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved'>('all')
  const supabase = createClient()

  const filtered =
    filter === 'all'
      ? reviews
      : filter === 'pending'
      ? reviews.filter((r) => !r.is_approved)
      : reviews.filter((r) => r.is_approved)

  async function approve(id: string) {
    await supabase.from('reviews').update({ is_approved: true }).eq('id', id)
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, is_approved: true } : r)))
  }

  async function reject(id: string) {
    await supabase.from('reviews').update({ is_approved: false }).eq('id', id)
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, is_approved: false } : r)))
  }

  async function deleteReview(id: string) {
    if (!confirm('Delete this review?')) return
    await supabase.from('reviews').delete().eq('id', id)
    setReviews((prev) => prev.filter((r) => r.id !== id))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">Reviews</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {reviews.filter((r) => !r.is_approved).length} pending approval
          </p>
        </div>
        <div className="flex gap-2">
          {(['all', 'pending', 'approved'] as const).map((f) => (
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
          <p className="text-center text-sm text-muted-foreground py-10">No reviews found.</p>
        ) : (
          <div className="divide-y divide-border">
            {filtered.map((review) => (
              <div key={review.id} className="p-5">
                <div className="flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold text-foreground">{review.name}</span>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            size={12}
                            className={
                              s <= review.rating
                                ? 'text-amber-400 fill-amber-400'
                                : 'text-muted-foreground/30'
                            }
                          />
                        ))}
                      </div>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          review.is_approved
                            ? 'bg-green-100 text-green-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {review.is_approved ? 'Approved' : 'Pending'}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      &ldquo;{review.review}&rdquo;
                    </p>
                    <p className="mt-1.5 text-xs text-muted-foreground">
                      {new Date(review.created_at).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {!review.is_approved ? (
                      <button
                        onClick={() => approve(review.id)}
                        className="p-2 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition-colors"
                        aria-label="Approve review"
                      >
                        <Check size={14} />
                      </button>
                    ) : (
                      <button
                        onClick={() => reject(review.id)}
                        className="p-2 rounded-lg bg-amber-50 text-amber-600 hover:bg-amber-100 transition-colors"
                        aria-label="Unapprove review"
                      >
                        <X size={14} />
                      </button>
                    )}
                    <button
                      onClick={() => deleteReview(review.id)}
                      className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                      aria-label="Delete review"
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
