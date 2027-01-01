ALTER TABLE public.reviews
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'pending';

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'reviews_status_check'
      AND conrelid = 'public.reviews'::regclass
  ) THEN
    ALTER TABLE public.reviews
      ADD CONSTRAINT reviews_status_check
      CHECK (status IN ('pending', 'approved', 'rejected'));
  END IF;
END
$$;

DROP POLICY IF EXISTS "Allow public insert access" ON public.reviews;
DROP POLICY IF EXISTS "Allow public read access" ON public.reviews;
REVOKE ALL ON TABLE public.reviews FROM anon, authenticated;
GRANT SELECT, INSERT ON TABLE public.reviews TO anon;

CREATE POLICY "Visitors can read approved reviews"
  ON public.reviews
  FOR SELECT
  TO anon
  USING (status = 'approved');

CREATE POLICY "Visitors can submit pending reviews"
  ON public.reviews
  FOR INSERT
  TO anon
  WITH CHECK (
    status = 'pending'
    AND name IS NOT NULL
    AND char_length(btrim(name)) BETWEEN 1 AND 80
    AND rating BETWEEN 1 AND 5
    AND text IS NOT NULL
    AND char_length(btrim(text)) BETWEEN 10 AND 1500
  );

DROP POLICY IF EXISTS "Allow public insert access" ON public.blogs;
DROP POLICY IF EXISTS "Allow public read access" ON public.blogs;
REVOKE ALL ON TABLE public.blogs FROM anon, authenticated;
