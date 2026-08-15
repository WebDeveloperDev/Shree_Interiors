import { createClient } from '@/lib/supabase/server'
import { Star } from 'lucide-react'
import ReviewForm from '@/components/review-form'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Customer Reviews for Shree Interiors Bhopal',
  description:
    'Read genuine customer reviews for Shree Interiors Bhopal and learn why homeowners trust us for plywood, interiors, wall paint, and hardware accessories in Bhopal.',
  keywords:
    'Shree Interiors reviews, plywood shop reviews Bhopal, interior company reviews Bhopal',
}

export default async function ReviewsPage() {
  const supabase = await createClient()
  const { data: reviews } = await supabase
    .from('reviews')
    .select('*')
    .eq('is_approved', true)
    .order('created_at', { ascending: false })

  const avgRating =
    reviews && reviews.length > 0
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
      : '5.0'

  return (
    <div className="py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-2">
            Testimonials
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Customer Reviews
          </h1>
          <div className="mt-4 flex items-center justify-center gap-2">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={18} className="text-amber-400 fill-amber-400" />
              ))}
            </div>
            <span className="font-serif text-2xl font-bold text-foreground">{avgRating}</span>
            <span className="text-sm text-muted-foreground">/ 5 — {reviews?.length ?? 0} reviews</span>
          </div>
        </div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
          {(reviews ?? []).map((review) => (
            <div
              key={review.id}
              className="bg-card border border-border rounded-xl p-6 flex flex-col gap-3 hover:shadow-md transition-shadow"
            >
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={14}
                    className={
                      s <= review.rating ? 'text-amber-400 fill-amber-400' : 'text-muted-foreground/30'
                    }
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                &ldquo;{review.review}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-border">
                <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold text-sm">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{review.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(review.created_at).toLocaleDateString('en-IN', {
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Leave a review */}
        <div className="bg-secondary rounded-2xl border border-border p-8">
          <div className="text-center mb-8">
            <h2 className="font-serif text-2xl font-bold text-foreground">Leave a Review</h2>
            <p className="text-sm text-muted-foreground mt-2">
              Share your experience and help others make the right choice.
            </p>
          </div>
          <div className="max-w-lg mx-auto">
            <ReviewForm />
          </div>
        </div>
      </div>
    </div>
  )
}
