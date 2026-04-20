-- Add detailed editorial commentary column to shloks for AdSense E-E-A-T content
ALTER TABLE public.shloks
  ADD COLUMN IF NOT EXISTS detailed_commentary TEXT,
  ADD COLUMN IF NOT EXISTS commentary_author TEXT,
  ADD COLUMN IF NOT EXISTS commentary_updated_at TIMESTAMPTZ;