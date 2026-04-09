-- ============================================================
-- Shree Interiors – Full Schema
-- ============================================================

-- 1. Categories
CREATE TABLE IF NOT EXISTS public.categories (
  id   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "categories_public_read" ON public.categories FOR SELECT USING (true);
CREATE POLICY "categories_admin_all"   ON public.categories USING (auth.role() = 'authenticated');

-- 2. Products
CREATE TABLE IF NOT EXISTS public.products (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name           TEXT NOT NULL,
  slug           TEXT NOT NULL UNIQUE,
  category_id    UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  description    TEXT,
  specifications JSONB,
  price          NUMERIC(10,2),
  image_urls     TEXT[] DEFAULT '{}',
  is_featured    BOOLEAN DEFAULT false,
  sort_order     INTEGER DEFAULT 0,
  created_at     TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "products_public_read" ON public.products FOR SELECT USING (true);
CREATE POLICY "products_admin_all"   ON public.products USING (auth.role() = 'authenticated');

-- 3. Services
CREATE TABLE IF NOT EXISTS public.services (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name              TEXT NOT NULL,
  slug              TEXT NOT NULL UNIQUE,
  category          TEXT DEFAULT 'interior',
  description       TEXT,
  image_urls        TEXT[] DEFAULT '{}',
  is_bookable       BOOLEAN DEFAULT false,
  whatsapp_message  TEXT,
  created_at        TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "services_public_read" ON public.services FOR SELECT USING (true);
CREATE POLICY "services_admin_all"   ON public.services USING (auth.role() = 'authenticated');

-- 4. Gallery
CREATE TABLE IF NOT EXISTS public.gallery (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url   TEXT NOT NULL,
  category    TEXT,
  description TEXT,
  created_at  TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.gallery ENABLE ROW LEVEL SECURITY;
CREATE POLICY "gallery_public_read" ON public.gallery FOR SELECT USING (true);
CREATE POLICY "gallery_admin_all"   ON public.gallery USING (auth.role() = 'authenticated');

-- 5. Reviews
CREATE TABLE IF NOT EXISTS public.reviews (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  rating      INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  review      TEXT NOT NULL,
  is_approved BOOLEAN DEFAULT false,
  created_at  TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reviews_public_read"  ON public.reviews FOR SELECT USING (is_approved = true);
CREATE POLICY "reviews_public_insert" ON public.reviews FOR INSERT WITH CHECK (true);
CREATE POLICY "reviews_admin_all"    ON public.reviews USING (auth.role() = 'authenticated');

-- 6. Inquiries
CREATE TABLE IF NOT EXISTS public.inquiries (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  phone       TEXT NOT NULL,
  email       TEXT,
  message     TEXT,
  source_type TEXT DEFAULT 'general',
  source_id   UUID,
  status      TEXT DEFAULT 'new' CHECK (status IN ('new','contacted','closed')),
  created_at  TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "inquiries_public_insert" ON public.inquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "inquiries_admin_all"     ON public.inquiries USING (auth.role() = 'authenticated');

-- 7. Hero Sections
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
CREATE POLICY "hero_sections_public_read" ON public.hero_sections FOR SELECT USING (is_active = true);
CREATE POLICY "hero_sections_admin_all"  ON public.hero_sections USING (auth.role() = 'authenticated');

-- 8. Settings
CREATE TABLE IF NOT EXISTS public.settings (
  id    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key   TEXT NOT NULL UNIQUE,
  value TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "settings_public_read" ON public.settings FOR SELECT USING (true);
CREATE POLICY "settings_admin_all"   ON public.settings USING (auth.role() = 'authenticated');

-- ============================================================
-- Seed: Categories
-- ============================================================
INSERT INTO public.categories (name, slug) VALUES
  ('Plywood & Boards', 'plywood-boards'),
  ('Doors & Panels',   'doors-panels'),
  ('Laminates & Surfaces', 'laminates-surfaces'),
  ('Hardware',         'hardware'),
  ('Wallpaper',        'wallpaper')
ON CONFLICT (slug) DO NOTHING;

-- ============================================================
-- Seed: Products
-- ============================================================
INSERT INTO public.products (name, slug, description, specifications, is_featured, image_urls, sort_order) VALUES
  (
    'Plywood', 'plywood',
    'Premium grade plywood for modular furniture and interiors.',
    '{"thickness": "6mm – 25mm", "grade": "BWR / MR Grade", "brand": "Century / Greenply", "sizes": "8×4 ft"}',
    true,
    ARRAY['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600'],
    1
  ),
  (
    'Flush Doors', 'flush-doors',
    'High-quality flush doors for interior and exterior use.',
    '{"thickness": "30mm – 45mm", "core": "Solid / Hollow", "finish": "Raw / Pre-laminated", "sizes": "7×3 ft, 7×2.5 ft"}',
    true,
    ARRAY['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600'],
    2
  ),
  (
    'Laminates', 'laminates',
    'Wide range of decorative laminates for furniture and walls.',
    '{"thickness": "0.8mm – 1mm", "finish": "Matte / Gloss / Suede", "size": "8×4 ft", "brands": "Merino / Greenlam"}',
    true,
    ARRAY['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600'],
    3
  ),
  (
    'Acrylic Sheets', 'acrylic-sheets',
    'High-gloss acrylic sheets for premium kitchen and wardrobe shutters.',
    '{"thickness": "1mm – 3mm", "finish": "High Gloss", "size": "8×4 ft", "colors": "50+ shades"}',
    false,
    ARRAY['https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600'],
    4
  ),
  (
    'Louvers', 'louvers',
    'Decorative PVC and wooden louvers for walls and ceilings.',
    '{"material": "PVC / WPC", "width": "100mm – 200mm", "length": "Customizable", "finish": "Wood Texture / Solid"}',
    false,
    ARRAY['https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600'],
    5
  ),
  (
    'Mortise Locks', 'mortise-locks',
    'Durable mortise locks for bedroom and bathroom doors.',
    '{"material": "Stainless Steel / Brass", "finish": "SS Matt / Gold", "compatibility": "35mm – 50mm door thickness"}',
    false,
    ARRAY['https://images.unsplash.com/photo-1558618047-3c8c76ca9b2a?w=600'],
    6
  ),
  (
    'Door Handles', 'door-handles',
    'Elegant door handles in stainless steel and brass finishes.',
    '{"material": "SS 304 / Zinc Alloy", "finish": "Matt / Chrome / Gold", "length": "8 inch – 24 inch"}',
    true,
    ARRAY['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600'],
    7
  ),
  (
    'Cabinet Handles', 'cabinet-handles',
    'Sleek cabinet handles for kitchen and wardrobe cabinets.',
    '{"material": "Stainless Steel / Aluminium", "finish": "Matt Black / Chrome / Gold", "sizes": "96mm – 256mm"}',
    false,
    ARRAY['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600'],
    8
  ),
  (
    'Wallpaper', 'wallpaper',
    'Premium imported and domestic wallpapers for living rooms and bedrooms.',
    '{"material": "Vinyl / Non-woven", "width": "53cm roll", "usage": "All walls", "MOQ": "1 roll"}',
    true,
    ARRAY['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600'],
    9
  )
ON CONFLICT (slug) DO NOTHING;

-- ============================================================
-- Seed: Services
-- ============================================================
INSERT INTO public.services (name, slug, category, description, is_bookable, whatsapp_message) VALUES
  (
    'Modular Kitchen', 'modular-kitchen', 'interior',
    'Custom modular kitchens designed to maximise space and beauty. German shutters, soft-close hinges, and premium finishes.',
    false,
    'Hello, I am interested in a Modular Kitchen. Please share more details and pricing.'
  ),
  (
    'Wardrobe', 'wardrobe', 'interior',
    'Spacious sliding and hinged wardrobes with mirror options, internal fittings, and premium laminates.',
    false,
    'Hello, I am interested in a Wardrobe. Please share more details and pricing.'
  ),
  (
    'TV Panel', 'tv-panel', 'interior',
    'Designer TV units and feature walls with backlit panels, storage, and premium finishes.',
    false,
    'Hello, I am interested in a TV Panel. Please share more details and pricing.'
  ),
  (
    'Vanity Unit', 'vanity-unit', 'interior',
    'Elegant bathroom vanity units with waterproof materials and stylish countertops.',
    false,
    'Hello, I am interested in a Vanity Unit. Please share more details and pricing.'
  ),
  (
    'Beds & Headboards', 'beds-headboards', 'interior',
    'Custom beds with hydraulic storage, upholstered headboards, and premium wood finishes.',
    false,
    'Hello, I am interested in Beds & Headboards. Please share more details and pricing.'
  ),
  (
    'Carpentry Labour', 'carpentry-labour', 'labour',
    'Skilled carpenters for furniture assembly, installation, and repair work.',
    true,
    'Hello, I want to book Carpentry Labour. Please share availability and rates.'
  ),
  (
    'Wall Paint Labour', 'wall-paint-labour', 'labour',
    'Experienced painters for interior and exterior wall painting jobs.',
    true,
    'Hello, I want to book Wall Paint Labour. Please share availability and rates.'
  )
ON CONFLICT (slug) DO NOTHING;

-- ============================================================
-- Seed: Gallery
-- ============================================================
INSERT INTO public.gallery (image_url, category, description) VALUES
  ('https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800', 'kitchen',   'Modern modular kitchen in white and wood finish'),
  ('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800', 'wardrobe', 'Spacious 3-door sliding wardrobe with mirror'),
  ('https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800', 'living',   'Contemporary TV panel with backlit feature wall'),
  ('https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800', 'kitchen',  'L-shaped kitchen with acrylic shutters'),
  ('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', 'bedroom',    'Custom bed with hydraulic storage and headboard'),
  ('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800', 'living',   'Full home interior transformation'),
  ('https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800', 'bathroom', 'Premium vanity unit with marble countertop'),
  ('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800', 'bedroom',  'Elegant bedroom interior with wardrobe')
ON CONFLICT DO NOTHING;

-- ============================================================
-- Seed: Reviews
-- ============================================================
INSERT INTO public.reviews (name, rating, review, is_approved) VALUES
  ('Priya Sharma',    5, 'Excellent work on our modular kitchen! The quality of materials and finish is outstanding. Highly recommend Shree Interiors.', true),
  ('Rahul Mehta',     5, 'Got our entire home interior done. The team was professional, on-time, and the results exceeded our expectations.', true),
  ('Sunita Patel',    4, 'Great quality wardrobes with smooth operation. Minor delay in delivery but overall very happy with the outcome.', true),
  ('Vikram Singh',    5, 'Best price for plywood and laminates in the area. The staff helped me choose the right materials for my project.', true),
  ('Anita Desai',     5, 'The wall paint service was flawless. Clean work, no mess, and perfect finish. Will definitely use their services again.', true),
  ('Rajesh Kumar',    4, 'Good quality products. Got door handles and cabinet handles for my new kitchen. Very satisfied with the product quality.', true)
ON CONFLICT DO NOTHING;

-- ============================================================
-- Seed: Hero Sections
-- ============================================================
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
) VALUES
  (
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

-- ============================================================
-- Seed: Settings
-- ============================================================
INSERT INTO public.settings (key, value) VALUES
  ('whatsapp_number', '917389766396'),
  ('business_email',  'info@shreeinteriors.com'),
  ('business_phone',  '+91 98765 43210'),
  ('business_address','123, Main Road, Andheri West, Mumbai – 400053'),
  ('business_hours',  'Mon–Sat: 9:00 AM – 7:00 PM')
ON CONFLICT (key) DO NOTHING;
