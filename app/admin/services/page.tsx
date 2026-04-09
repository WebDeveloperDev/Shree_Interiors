import { createClient } from '@/lib/supabase/server'
import AdminServicesClient from './services-client'

export default async function AdminServicesPage() {
  const supabase = await createClient()
  const { data: services } = await supabase
    .from('services')
    .select('*')
    .order('category', { ascending: true })
    .order('created_at', { ascending: true })

  return <AdminServicesClient initialServices={services ?? []} />
}
