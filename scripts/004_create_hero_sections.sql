-- Hero section content table (admin editable homepage hero slides)
CREATE TABLE IF NOT EXISTS public.hero_sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT NOT NULL,
  primary_button_label TEXT NOT NULL,
  primary_button_href TEXT NOT NULL,
  primary_button_new_tab BOOLEAN DEFAULT true,
  secondary_button_label TEXT NOT NULL,
  secondary_button_href TEXT NOT NULL,
  secondary_button_new_tab BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.hero_sections ENABLE ROW LEVEL SECURITY;

CREATE POLICY "hero_sections_public_read"
ON public.hero_sections
FOR SELECT
USING (is_active = true);

CREATE POLICY "hero_sections_admin_all"
ON public.hero_sections
USING (auth.role() = 'authenticated');

INSERT INTO public.hero_sections (
  title,
  description,
  image_url,
  primary_button_label,
  primary_button_href,
  primary_button_new_tab,
  secondary_button_label,
  secondary_button_href,
  secondary_button_new_tab,
  is_active,
  sort_order
)
VALUES (
  'Transform Your Home Into a Dream Space',
  'Shree Interiors brings you modular kitchens, wardrobes, interior furniture and quality building materials - all under one roof.',
  'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&q=80',
  'Get Free Consultation',
  'https://wa.me/917389766396?text=Hello%2C%20I%20want%20a%20free%20consultation%20for%20my%20home%20interior.',
  true,
  'View Our Work',
  '/gallery',
  false,
  true,
  1
)
ON CONFLICT DO NOTHING;
