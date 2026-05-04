-- Existing remote migration retained so Supabase CLI can compare local and
-- remote migration history for this project. The remote project has already
-- applied this version.

ALTER TABLE public.customs
  ADD COLUMN IF NOT EXISTS phone text,
  ADD COLUMN IF NOT EXISTS company text,
  ADD COLUMN IF NOT EXISTS country text,
  ADD COLUMN IF NOT EXISTS product_name text,
  ADD COLUMN IF NOT EXISTS trade_term text,
  ADD COLUMN IF NOT EXISTS application text,
  ADD COLUMN IF NOT EXISTS message text,
  ADD COLUMN IF NOT EXISTS landing_page text,
  ADD COLUMN IF NOT EXISTS referrer text,
  ADD COLUMN IF NOT EXISTS utm_source text,
  ADD COLUMN IF NOT EXISTS utm_medium text,
  ADD COLUMN IF NOT EXISTS utm_campaign text,
  ADD COLUMN IF NOT EXISTS utm_term text,
  ADD COLUMN IF NOT EXISTS utm_content text,
  ADD COLUMN IF NOT EXISTS form_type text DEFAULT 'contact',
  ADD COLUMN IF NOT EXISTS status text DEFAULT 'new';

CREATE INDEX IF NOT EXISTS idx_customs_country ON public.customs(country);
CREATE INDEX IF NOT EXISTS idx_customs_status ON public.customs(status);
CREATE INDEX IF NOT EXISTS idx_customs_form_type ON public.customs(form_type);
CREATE INDEX IF NOT EXISTS idx_customs_created_at ON public.customs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_customs_utm_source ON public.customs(utm_source);
