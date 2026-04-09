-- Cleanup migration for legacy hero columns no longer used by the app.
-- Safe to run multiple times.

ALTER TABLE IF EXISTS public.hero_sections
  DROP COLUMN IF EXISTS subtitle,
  DROP COLUMN IF EXISTS badge;
