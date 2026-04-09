import { createClient } from '@/lib/supabase/server'
import AdminGalleryClient from './gallery-client'

export default async function AdminGalleryPage() {
  const supabase = await createClient()
  const { data: items } = await supabase
    .from('gallery')
    .select('*')
    .order('created_at', { ascending: false })

  return <AdminGalleryClient initialItems={items ?? []} />
}
