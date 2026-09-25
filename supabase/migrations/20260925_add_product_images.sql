-- ============================================================
-- PRODUCT IMAGES - MULTIPLE IMAGES PER PRODUCT
-- ============================================================

CREATE TABLE IF NOT EXISTS public.product_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  product_id uuid NOT NULL
    REFERENCES public.products(id)
    ON DELETE CASCADE,

  image_url text NOT NULL,

  alt_text text,

  sort_order integer NOT NULL DEFAULT 0,

  is_primary boolean NOT NULL DEFAULT false,

  created_at timestamptz NOT NULL DEFAULT now(),

  updated_at timestamptz NOT NULL DEFAULT now()
);


-- ============================================================
-- INDEXES
-- ============================================================

CREATE INDEX IF NOT EXISTS idx_product_images_product_id
ON public.product_images(product_id);

CREATE INDEX IF NOT EXISTS idx_product_images_product_sort
ON public.product_images(product_id, sort_order);


-- ============================================================
-- ONLY ONE PRIMARY IMAGE PER PRODUCT
-- ============================================================

CREATE UNIQUE INDEX IF NOT EXISTS ux_product_images_one_primary
ON public.product_images(product_id)
WHERE is_primary = true;


-- ============================================================
-- MIGRATE EXISTING products.image_url
-- ============================================================

INSERT INTO public.product_images (
  product_id,
  image_url,
  sort_order,
  is_primary
)
SELECT
  p.id,
  p.image_url,
  0,
  true
FROM public.products p
WHERE p.image_url IS NOT NULL
  AND trim(p.image_url) <> ''
  AND NOT EXISTS (
    SELECT 1
    FROM public.product_images pi
    WHERE pi.product_id = p.id
      AND pi.image_url = p.image_url
  );


-- ============================================================
-- ENABLE RLS
-- ============================================================

ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;


-- ============================================================
-- RESET POLICIES SAFELY
-- ============================================================

DROP POLICY IF EXISTS
  "Anyone views product images for active products"
ON public.product_images;

DROP POLICY IF EXISTS
  "Admins manage product images"
ON public.product_images;


-- ============================================================
-- PUBLIC READ
-- ============================================================

CREATE POLICY
  "Anyone views product images for active products"
ON public.product_images
FOR SELECT
USING (
  EXISTS (
    SELECT 1
    FROM public.products p
    WHERE p.id = product_images.product_id
      AND p.is_active = true
  )
);


-- ============================================================
-- ADMIN MANAGEMENT
-- ============================================================

CREATE POLICY
  "Admins manage product images"
ON public.product_images
FOR ALL
TO authenticated
USING (
  public.has_role(auth.uid(), 'admin')
)
WITH CHECK (
  public.has_role(auth.uid(), 'admin')
);
