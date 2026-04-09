import { createClient } from '@/lib/supabase/server'
import AdminProductsClient from './products-client'

export default async function AdminProductsPage() {
  const supabase = await createClient()
  const { data: products } = await supabase
    .from('products')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true })

  return <AdminProductsClient initialProducts={products ?? []} />
}
