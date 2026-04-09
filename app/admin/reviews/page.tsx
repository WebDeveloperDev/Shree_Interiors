import { createClient } from '@/lib/supabase/server'
import AdminReviewsClient from './reviews-client'

export default async function AdminReviewsPage() {
  const supabase = await createClient()
  const { data: reviews } = await supabase
    .from('reviews')
    .select('*')
    .order('created_at', { ascending: false })

  return <AdminReviewsClient initialReviews={reviews ?? []} />
}
