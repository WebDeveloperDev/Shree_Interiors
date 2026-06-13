import Link from 'next/link'
import { Star, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Review {
  id: string
  name: string
  rating: number
  review: string
  created_at: string
}

export default function ReviewsSection({ reviews }: { reviews: Review[] }) {
  return (
    <section className="py-16 bg-[linear-gradient(180deg,#fafaf9,#f6f4ef)]">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-6 lg:px-6 xl:px-6">
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-2">
            Testimonials
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground text-balance">
            What Our Customers Say
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Real feedback from real customers who trusted us with their homes.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="rounded-[24px] border border-border bg-white p-6 flex flex-col gap-3 shadow-sm transition-all hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(17,24,39,0.08)]"
            >
              {/* Stars */}
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-muted-foreground/30'}
                  />
                ))}
              </div>
              {/* Text */}
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                &ldquo;{review.review}&rdquo;
              </p>
              {/* Author */}
              <div className="flex items-center gap-3 pt-3 border-t border-border">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-semibold">
                  {review.name.charAt(0)}
                </div>
                <span className="text-sm font-medium text-foreground">{review.name}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            <Link href="/reviews" className="flex items-center gap-2">
              Read All Reviews <ArrowRight size={16} />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
