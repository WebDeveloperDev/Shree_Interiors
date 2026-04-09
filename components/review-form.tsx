'use client'

import { useState } from 'react'
import { Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { createClient } from '@/lib/supabase/client'

export default function ReviewForm() {
  const [rating, setRating] = useState(5)
  const [hovered, setHovered] = useState(0)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const form = e.currentTarget
    const data = new FormData(form)
    const name = data.get('name') as string
    const review = data.get('review') as string

    if (!name.trim() || !review.trim()) {
      setError('Please fill in all fields.')
      setLoading(false)
      return
    }

    const supabase = createClient()
    const { error: dbError } = await supabase
      .from('reviews')
      .insert({ name: name.trim(), review: review.trim(), rating, is_approved: false })

    if (dbError) {
      setError('Something went wrong. Please try again.')
    } else {
      setSubmitted(true)
      form.reset()
    }
    setLoading(false)
  }

  if (submitted) {
    return (
      <div className="text-center py-10 bg-secondary rounded-xl border border-border">
        <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
          <Star size={24} className="text-amber-400 fill-amber-400" />
        </div>
        <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
          Thank You for Your Review!
        </h3>
        <p className="text-sm text-muted-foreground">
          Your review has been submitted and will appear after approval.
        </p>
        <Button
          className="mt-4 bg-primary text-primary-foreground"
          onClick={() => setSubmitted(false)}
        >
          Write Another Review
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Rating */}
      <div>
        <label className="text-sm font-medium text-foreground mb-2 block">Your Rating</label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHovered(star)}
              onMouseLeave={() => setHovered(0)}
              className="transition-transform hover:scale-110"
              aria-label={`Rate ${star} stars`}
            >
              <Star
                size={28}
                className={
                  star <= (hovered || rating)
                    ? 'text-amber-400 fill-amber-400'
                    : 'text-muted-foreground/30'
                }
              />
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="name" className="text-sm font-medium text-foreground mb-1.5 block">
          Your Name
        </label>
        <Input
          id="name"
          name="name"
          placeholder="e.g. Priya Sharma"
          required
          className="bg-background"
        />
      </div>

      <div>
        <label htmlFor="review" className="text-sm font-medium text-foreground mb-1.5 block">
          Your Review
        </label>
        <Textarea
          id="review"
          name="review"
          placeholder="Share your experience with Shree Interiors..."
          required
          rows={4}
          className="bg-background resize-none"
        />
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
      >
        {loading ? 'Submitting...' : 'Submit Review'}
      </Button>
    </form>
  )
}
