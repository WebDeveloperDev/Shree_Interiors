-- ============================================================
-- Add product sort order for manual positioning in admin
-- ============================================================

ALTER TABLE public.products
  ADD COLUMN IF NOT EXISTS sort_order INTEGER DEFAULT 0;

UPDATE public.products p
SET sort_order = ordered.position
FROM (
  SELECT id, ROW_NUMBER() OVER (ORDER BY created_at ASC, id ASC) AS position
  FROM public.products
) AS ordered
WHERE p.id = ordered.id
  AND COALESCE(p.sort_order, 0) = 0;

ALTER TABLE public.products
  ALTER COLUMN sort_order SET DEFAULT 0;