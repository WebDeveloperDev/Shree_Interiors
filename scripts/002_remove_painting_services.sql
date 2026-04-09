-- ============================================================
-- Remove legacy painting services from services table
-- Safe to run multiple times
-- ============================================================

BEGIN;

DELETE FROM public.services
WHERE category = 'painting'
   OR slug = 'wall-paint-services'
   OR lower(name) = 'wall paint services';

COMMIT;

-- Optional verification query
SELECT id, name, slug, category
FROM public.services
WHERE category = 'painting'
   OR slug = 'wall-paint-services'
ORDER BY created_at ASC;
