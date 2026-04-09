import { createClient } from '@/lib/supabase/server'
import HeroSection from '@/components/home/hero-section'
import StatsSection from '@/components/home/stats-section'
import ServicesSection from '@/components/home/services-section'
import ProductsSection from '@/components/home/products-section'
import GallerySection from '@/components/home/gallery-section'
import ReviewsSection from '@/components/home/reviews-section'
import ContactCTA from '@/components/home/contact-cta'

export default async function HomePage() {
  const supabase = await createClient()

  const [
    { data: heroSections },
    { data: services },
    { data: featuredProducts },
    { data: galleryItems },
    { data: reviews },
  ] = await Promise.all([
    supabase
      .from('hero_sections')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true }),
    supabase.from('services').select('*').order('created_at', { ascending: true }).limit(6),
    supabase
      .from('products')
      .select('*')
      .eq('is_featured', true)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true })
      .limit(6),
    supabase.from('gallery').select('*').order('created_at', { ascending: false }).limit(6),
    supabase.from('reviews').select('*').eq('is_approved', true).order('created_at', { ascending: false }).limit(6),
  ])

  return (
    <>
      <HeroSection heroSections={heroSections ?? []} />
      <StatsSection />
      <ServicesSection services={services ?? []} />
      <ProductsSection products={featuredProducts ?? []} />
      <GallerySection items={galleryItems ?? []} />
      <ReviewsSection reviews={reviews ?? []} />
      <ContactCTA />
    </>
  )
}
