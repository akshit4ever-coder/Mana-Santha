-- Enforce the one-rice-bag-per-order rule at the database level.
-- Rice identification uses category_name, subcategory_name, and product name.
CREATE OR REPLACE FUNCTION public.validate_one_rice_bag_per_order()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
  rice_quantity int := 0;
  is_rice_product boolean := false;
  category_name text;
  subcategory_name text;
  product_name text;
BEGIN
  IF NEW.product_id IS NULL THEN
    RETURN NEW;
  END IF;

  SELECT
    COALESCE(c.name, p.category_name, ''),
    COALESCE(s.name, p.subcategory_name, ''),
    COALESCE(p.name, NEW.name, '')
  INTO category_name, subcategory_name, product_name
  FROM public.products p
  LEFT JOIN public.categories c ON c.id = p.category_id
  LEFT JOIN public.subcategories s ON s.id = p.subcategory_id
  WHERE p.id = NEW.product_id;

  is_rice_product := lower(concat_ws(' ', category_name, subcategory_name, product_name)) ~
    '(rice|arisi|biyyam|basmati|sona masuri|masoori)';

  IF NOT is_rice_product THEN
    RETURN NEW;
  END IF;

  SELECT COALESCE(SUM(oi.quantity), 0)
  INTO rice_quantity
  FROM public.order_items oi
  JOIN public.products p ON p.id = oi.product_id
  LEFT JOIN public.categories c ON c.id = p.category_id
  LEFT JOIN public.subcategories s ON s.id = p.subcategory_id
  WHERE oi.order_id = NEW.order_id
    AND lower(concat_ws(' ', COALESCE(c.name, p.category_name, ''), COALESCE(s.name, p.subcategory_name, ''), COALESCE(p.name, oi.name, ''))) ~
      '(rice|arisi|biyyam|basmati|sona masuri|masoori)';

  rice_quantity := rice_quantity + COALESCE(NEW.quantity, 0);

  IF rice_quantity > 1 THEN
    RAISE EXCEPTION 'Only one rice bag is allowed per order.';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS order_items_one_rice_bag_guard ON public.order_items;
CREATE TRIGGER order_items_one_rice_bag_guard
BEFORE INSERT OR UPDATE OF quantity, product_id, order_id
ON public.order_items
FOR EACH ROW
EXECUTE FUNCTION public.validate_one_rice_bag_per_order();
