import { createClient } from '@/lib/supabase/server'
import AdminHeroClient from './hero-client'

export default async function AdminHeroPage() {
  const supabase = await createClient()
  const { data: heroSections } = await supabase
    .from('hero_sections')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true })

  return <AdminHeroClient initialSections={heroSections ?? []} />
}
