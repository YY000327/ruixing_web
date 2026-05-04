-- Blog table for the rebuilt website.
-- It starts as a copy of public.blog but is independent from the old table.

CREATE TABLE IF NOT EXISTS public.website_blog_posts (
  id integer PRIMARY KEY,
  title text NOT NULL,
  excerpt text,
  date date,
  read_time text,
  category text,
  image text,
  image_alt text,
  content text,
  copied_from_old_blog_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO public.website_blog_posts (
  id,
  title,
  excerpt,
  date,
  read_time,
  category,
  image,
  image_alt,
  content
)
SELECT
  id,
  title,
  excerpt,
  NULLIF(date, '')::date,
  read_time,
  category,
  image,
  image_alt,
  content
FROM public.blog
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  excerpt = EXCLUDED.excerpt,
  date = EXCLUDED.date,
  read_time = EXCLUDED.read_time,
  category = EXCLUDED.category,
  image = EXCLUDED.image,
  image_alt = EXCLUDED.image_alt,
  content = EXCLUDED.content;

CREATE INDEX IF NOT EXISTS idx_website_blog_posts_date ON public.website_blog_posts(date DESC);
CREATE INDEX IF NOT EXISTS idx_website_blog_posts_category ON public.website_blog_posts(category);

ALTER TABLE public.website_blog_posts ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'website_blog_posts'
      AND policyname = 'Allow public read website blog posts'
  ) THEN
    CREATE POLICY "Allow public read website blog posts"
      ON public.website_blog_posts
      FOR SELECT
      TO anon
      USING (true);
  END IF;
END $$;
