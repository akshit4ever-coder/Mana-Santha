import { o as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-BvGaYObg.mjs";
import { a as supabase } from "./client-CgxpJSBq.mjs";
import { n as useAuth } from "./auth-xpKw26Cp.mjs";
import { t as Input } from "./input-Ceah8uUG.mjs";
import { _ as Link, l as useLocation, v as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { F as Heart, H as Circle, K as ChevronRight, M as LayoutDashboard, O as LogOut, Y as Check, b as Search, h as ShoppingCart, i as User, j as Leaf, w as Package } from "../_libs/lucide-react.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { a as Label2, c as Root2, d as SubTrigger2, f as Trigger, i as ItemIndicator2, l as Separator2, n as Content2, o as Portal2, r as Item2, s as RadioItem2, t as CheckboxItem2, u as SubContent2 } from "../_libs/@radix-ui/react-dropdown-menu+[...].mjs";
import { n as isComboStatusActive, r as isComboVisibleOnDate } from "./combo-status-ZLFuf1cU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Footer-O0HZQW-f.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ManaSantha_Logo_default = "./assets/ManaSantha_Logo-DHtIdeVI.jpeg";
var Mana_Santa_Title_default = "./assets/Mana%20Santa%20Title-DqZPVoko.jpg";
var RICE_LIMIT_MESSAGE = "ఒక్క కార్ట్‌కు ఒక రైస్ బ్యాగ్ మాత్రమే అనుమతించబడుతుంది.";
var LARGE_OIL_LIMIT_MESSAGE = "ఒక్క కార్ట్‌కు ఒక 15L / 15Kg ఆయిల్ మాత్రమే అనుమతించబడుతుంది.";
var COMBO_FREE_DELIVERY_MESSAGE = "నేటి కాంబోతో ఉచిత డెలివరీ";
function normalizeText(value) {
	return String(value ?? "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9\u0c00-\u0c7f]+/g, " ").trim();
}
function isComboCartItem(item) {
	return Boolean(item?.combo_id || item?.combo_snapshot || item?.type === "combo");
}
function getProductClassificationStrings(product) {
	if (!product) return [];
	const categoryName = product?.categories?.name ?? product?.category_name ?? product?.category?.name ?? "";
	const categorySlug = product?.categories?.slug ?? product?.category_slug ?? product?.category?.slug ?? "";
	const subcategoryName = product?.subcategories?.name ?? product?.subcategory_name ?? product?.subcategory?.name ?? "";
	const subcategorySlug = product?.subcategories?.slug ?? product?.subcategory_slug ?? product?.subcategory?.slug ?? "";
	return [...new Set([
		categoryName,
		categorySlug,
		subcategoryName,
		subcategorySlug
	].map(normalizeText).filter(Boolean))];
}
function getProductClassificationText(product) {
	return getProductClassificationStrings(product).join(" ");
}
function isRiceProductByClassification(product) {
	if (!product) return false;
	const classificationEntries = getProductClassificationStrings(product);
	const hasOilSignal = classificationEntries.some((entry) => /(^|\s)oil(\s|$)|edible oils|groundnut|sunflower|mustard|cooking oil/.test(entry));
	const hasRiceSignal = classificationEntries.some((entry) => /(^|\s)rice(\s|$)|arisi|biyyam|basmati|sona masuri|pl rice|masoori/.test(entry));
	if (hasOilSignal) return false;
	if (hasRiceSignal) return true;
	const rawProductText = normalizeText(product?.name ?? "");
	if (!rawProductText || /\boil\b/.test(rawProductText)) return false;
	return /(^|\s)rice(\s|$)|arisi|biyyam|basmati|sona masuri|pl rice|masoori/.test(rawProductText);
}
function normalizeOilUnitText(value) {
	return String(value ?? "").trim().toLowerCase().replace(/\s+/g, "").replace(/\./g, "").replace(/\bkgs?\b/g, "kg").replace(/\blitres?\b/g, "liter").replace(/\bltrs?\b/g, "liter").replace(/\bl\b/g, "l");
}
function parseVariantQuantity(variant) {
	if (!variant) return null;
	const explicitValue = Number(variant?.quantity_value ?? NaN);
	const valueFromName = (() => {
		const match = String(variant?.name ?? variant?.option_name ?? "").match(/(\d+(?:\.\d+)?)\s*(l|kg|liter|litre|ltr|kgs)/i);
		return match ? Number(match[1]) : NaN;
	})();
	const value = Number.isFinite(explicitValue) ? explicitValue : Number.isFinite(valueFromName) ? valueFromName : NaN;
	const unit = normalizeOilUnitText(variant?.unit || String(variant?.name ?? variant?.option_name ?? "").match(/(?:\d+(?:\.\d+)?)\s*([a-z]+)$/i)?.[1] || "");
	if (!Number.isFinite(value) || value <= 0) return null;
	return {
		value,
		unit: unit || null,
		label: `${value} ${unit || ""}`.trim()
	};
}
function isLargeOilVariantByClassification(product, variant) {
	const classificationText = getProductClassificationText(product || {});
	const isOilProduct = /(^|\s)oil(\s|$)|edible oils|groundnut|sunflower|mustard|cooking oil/.test(classificationText) || /oil/i.test(String(product?.name ?? ""));
	const quantityInfo = parseVariantQuantity(variant);
	if (!isOilProduct || !quantityInfo) return false;
	const unit = normalizeOilUnitText(quantityInfo.unit ?? "");
	const label = normalizeOilUnitText(quantityInfo.label);
	const isLarge = quantityInfo.value === 15 && (unit === "l" || unit === "kg" || unit === "liter" || unit === "litre") || /15\s*(l|liter|litre|kg)/i.test(label) || /15\s*(l|liter|litre|kg)/i.test(String(variant?.name ?? variant?.option_name ?? ""));
	return Boolean(isLarge);
}
function getRiceQuantityForItem(item) {
	if (!item) return 0;
	if (isComboCartItem(item)) {
		const comboItems = item?.combo_snapshot?.items ?? item?.combo_items ?? [];
		if (Array.isArray(comboItems) && comboItems.length > 0) return comboItems.reduce((sum, comboItem) => {
			return sum + (isRiceProductByClassification(comboItem?.product ?? comboItem?.products ?? comboItem?.product_details ?? null) ? Number(comboItem.quantity ?? 1) : 0);
		}, 0);
		return 0;
	}
	if (!isRiceProductByClassification(item?.products ?? item)) return 0;
	return Number(item?.quantity ?? 0);
}
function getLargeOilQuantityForItem(item) {
	if (!item || isComboCartItem(item)) return 0;
	if (!isLargeOilVariantByClassification(item?.products ?? item, item?.variant ?? null ?? item)) return 0;
	return Number(item?.quantity ?? 0);
}
function getCartRiceQuantity(cartItems = []) {
	return (cartItems ?? []).reduce((sum, item) => sum + getRiceQuantityForItem(item), 0);
}
function getCartLargeOilQuantity(cartItems = []) {
	return (cartItems ?? []).reduce((sum, item) => sum + getLargeOilQuantityForItem(item), 0);
}
function getCartSubtotal(cartItems = []) {
	return (cartItems ?? []).reduce((sum, item) => {
		if (item?.variant_missing === true) return sum;
		return sum + Number(item?.variant_price ?? item?.products?.price ?? item?.combo_snapshot?.offer_price ?? item?.combo_snapshot?.price ?? 0) * Number(item?.quantity ?? 0);
	}, 0);
}
function calculateDeliveryFee(cartItems = [], subtotalOverride) {
	const subtotal = typeof subtotalOverride === "number" ? subtotalOverride : getCartSubtotal(cartItems);
	if ((cartItems ?? []).some((item) => isComboCartItem(item))) return 0;
	if (subtotal <= 0) return 0;
	return subtotal >= 499 ? 0 : 29;
}
function getCartOrderSummary(cartItems = [], subtotalOverride) {
	const subtotal = typeof subtotalOverride === "number" ? subtotalOverride : getCartSubtotal(cartItems);
	const deliveryFee = calculateDeliveryFee(cartItems, subtotal);
	const total = subtotal + deliveryFee;
	const hasCombo = (cartItems ?? []).some((item) => isComboCartItem(item));
	return {
		subtotal,
		deliveryFee,
		total,
		hasCombo,
		freeDeliveryLabel: hasCombo ? COMBO_FREE_DELIVERY_MESSAGE : ""
	};
}
function validateRiceRule(cartItems = []) {
	const riceQuantity = getCartRiceQuantity(cartItems);
	const allowed = riceQuantity <= 1;
	return {
		allowed,
		riceQuantity,
		limit: 1,
		message: allowed ? "" : RICE_LIMIT_MESSAGE
	};
}
function validateLargeOilRule(cartItems = []) {
	const oilQuantity = getCartLargeOilQuantity(cartItems);
	const allowed = oilQuantity <= 1;
	return {
		allowed,
		oilQuantity,
		limit: 1,
		message: allowed ? "" : LARGE_OIL_LIMIT_MESSAGE
	};
}
function getCartRestrictionForProduct(product, variant, cartItems = [], quantity = 1) {
	const effectiveQuantity = Number(quantity ?? 1);
	if (isRiceProductByClassification(product ?? variant ?? null)) return getCartRiceQuantity(cartItems) + effectiveQuantity > 1 ? RICE_LIMIT_MESSAGE : null;
	if (isLargeOilVariantByClassification(product, variant ?? null)) return getCartLargeOilQuantity(cartItems) + effectiveQuantity > 1 ? LARGE_OIL_LIMIT_MESSAGE : null;
	return null;
}
function getCartRestrictionMessage({ product, variant, cartItems = [], quantity = 1 } = {}) {
	return getCartRestrictionForProduct(product ?? variant ?? null, variant ?? null, cartItems, quantity);
}
function canAddRiceProduct(cartItems = [], nextProduct, nextQuantity = 1) {
	if (!isRiceProductByClassification(nextProduct)) return {
		allowed: true,
		riceQuantity: getCartRiceQuantity(cartItems)
	};
	const nextRice = getCartRiceQuantity(cartItems) + Number(nextQuantity ?? 1);
	return {
		allowed: nextRice <= 1,
		riceQuantity: nextRice,
		message: nextRice <= 1 ? "" : RICE_LIMIT_MESSAGE
	};
}
function canAddLargeOilProduct(cartItems = [], nextProduct, nextVariant, nextQuantity = 1) {
	if (!isLargeOilVariantByClassification(nextProduct, nextVariant)) return {
		allowed: true,
		oilQuantity: getCartLargeOilQuantity(cartItems)
	};
	const nextOil = getCartLargeOilQuantity(cartItems) + Number(nextQuantity ?? 1);
	return {
		allowed: nextOil <= 1,
		oilQuantity: nextOil,
		message: nextOil <= 1 ? "" : LARGE_OIL_LIMIT_MESSAGE
	};
}
var useCategories = () => useQuery({
	queryKey: ["categories"],
	queryFn: async () => {
		const { data, error } = await supabase.from("categories").select("*, subcategories(*)").eq("is_active", true).order("sort_order");
		if (error) throw error;
		return data;
	}
});
var shopFreshCategoryPattern = /fruit|veget|milk|dairy|egg|meat|dry fruit|nut/i;
function getShopFreshCategories(categories = []) {
	return (categories || []).filter((category) => {
		const name = (category?.name ?? "").toLowerCase();
		const slug = (category?.slug ?? "").toLowerCase();
		return shopFreshCategoryPattern.test(name) || shopFreshCategoryPattern.test(slug);
	});
}
var useProducts = (opts) => useQuery({
	queryKey: ["products", opts],
	queryFn: async () => {
		if (opts?.categoryIds && opts.categoryIds.length === 0) return [];
		let q = supabase.from("products").select("*, categories(name, slug), subcategories(name, slug), product_variants(*)").eq("is_active", true);
		if (opts?.featured) q = q.eq("is_featured", true);
		if (opts?.search) q = q.ilike("name", `%${opts.search}%`);
		if (opts?.categoryId) q = q.eq("category_id", opts.categoryId);
		if (opts?.categoryIds && opts.categoryIds.length > 0) q = q.in("category_id", opts.categoryIds);
		if (opts?.limit) q = q.limit(opts.limit);
		const { data, error } = await q.order("sort_order", { ascending: true }).order("created_at", { ascending: false });
		if (error) throw error;
		let rows = data ?? [];
		if (opts?.categorySlug) rows = rows.filter((r) => r.categories?.slug === opts.categorySlug);
		return rows;
	}
});
var useShopFreshProducts = () => {
	const { data: categories = [] } = useCategories();
	const categoryIds = getShopFreshCategories(categories).map((category) => category.id).filter(Boolean);
	return useProducts({
		categoryIds: categoryIds.length > 0 ? categoryIds : [],
		limit: 12
	});
};
var useProduct = (slug) => useQuery({
	queryKey: ["product", slug],
	queryFn: async () => {
		try {
			const { data, error } = await supabase.from("products").select("*, categories(name, slug), subcategories(name, slug), product_variants(*)").eq("slug", slug).maybeSingle();
			if (error) throw error;
			return data;
		} catch (err) {
			const msg = err?.message ?? String(err);
			if (typeof msg === "string" && (msg.includes("product_variants") || msg.includes("Could not find") || msg.includes("relation \"product_variants\""))) {
				const { data, error } = await supabase.from("products").select("*, categories(name, slug), subcategories(name, slug)").eq("slug", slug).maybeSingle();
				if (error) throw error;
				return data;
			}
			throw err;
		}
	}
});
function isMissingTableError(error) {
	if (!error || typeof error !== "object") return false;
	const message = error.message;
	return typeof message === "string" && message.includes("Could not find the table");
}
var GUEST_CART_KEY = "mana_santha_guest_cart";
function normalizeGuestCartItem(item) {
	const productId = item?.product_id ?? item?.productId ?? null;
	const comboId = item?.combo_id ?? item?.comboId ?? null;
	const variantId = item?.variant_id ?? item?.variantId ?? null;
	const quantity = Number(item?.quantity ?? 0);
	return {
		...item,
		id: item?.id ?? `${comboId ?? productId ?? "guest"}:${variantId ?? "default"}`,
		product_id: productId,
		combo_id: comboId,
		variant_id: variantId,
		quantity: Number.isFinite(quantity) && quantity > 0 ? quantity : 0,
		variant_name: item?.variant_name ?? item?.variantName ?? null,
		variant_price: item?.variant_price ?? item?.variantPrice ?? null,
		variant_image_url: item?.variant_image_url ?? item?.variantImageUrl ?? null,
		variant_unit: item?.variant_unit ?? item?.variantUnit ?? null,
		variant_max_qty: item?.variant_max_qty ?? item?.variantMaxQty ?? null
	};
}
function getGuestCartItems() {
	if (typeof window === "undefined") return [];
	try {
		const raw = window.localStorage.getItem(GUEST_CART_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return parsed.map((item) => normalizeGuestCartItem(item)).filter((item) => item && (item.product_id || item.combo_id) && Number(item.quantity ?? 0) > 0);
	} catch (error) {
		console.warn("Failed to read guest cart:", error);
		return [];
	}
}
function writeGuestCartItems(items) {
	if (typeof window === "undefined") return;
	const normalized = (items ?? []).map((item) => normalizeGuestCartItem(item)).filter((item) => item && (item.product_id || item.combo_id) && Number(item.quantity ?? 0) > 0);
	window.localStorage.setItem(GUEST_CART_KEY, JSON.stringify(normalized));
}
var useCart = (userId) => useQuery({
	queryKey: ["cart", userId ?? "guest"],
	enabled: !!userId,
	queryFn: async () => {
		if (!userId) return [];
		const { data: cartRows, error } = await supabase.from("cart_items").select("*").eq("user_id", userId).order("id", { ascending: true });
		if (error) {
			if (isMissingTableError(error)) {
				console.warn("Supabase cart_items table missing; returning empty cart.", error.message);
				return [];
			}
			throw error;
		}
		const productIds = [...new Set((cartRows ?? []).map((item) => item.product_id).filter(Boolean))];
		const variantIds = [...new Set((cartRows ?? []).map((item) => item.variant_id).filter((id) => Boolean(id) && typeof id === "string"))];
		const productMap = /* @__PURE__ */ new Map();
		const variantMap = /* @__PURE__ */ new Map();
		let variantFetchError = false;
		let variantFetchDetails = null;
		if (productIds.length > 0) {
			const { data: products, error: productsError } = await supabase.from("products").select("*, product_variants(*)").in("id", productIds);
			if (productsError) throw productsError;
			for (const product of products ?? []) productMap.set(product.id, product);
		}
		if (variantIds.length > 0) {
			console.log("Cart variant fetch ids:", variantIds);
			const { data: variants, error: variantsError } = await supabase.from("product_variants").select("*").in("id", variantIds);
			console.log("Cart variant fetch response:", {
				data: variants,
				error: variantsError,
				count: variants?.length ?? 0,
				variantIds
			});
			if (variantsError) {
				console.error("Cart variant fetch failed:", {
					variantIds,
					error: variantsError,
					message: variantsError.message,
					details: variantsError.details,
					hint: variantsError.hint,
					code: variantsError.code
				});
				variantFetchError = true;
				variantFetchDetails = variantsError;
			} else for (const variant of variants ?? []) variantMap.set(variant.id, variant);
		}
		return (cartRows ?? []).map((item) => {
			const product = productMap.get(item.product_id) ?? null;
			const variant = item.variant_id ? variantMap.get(item.variant_id) ?? null : null;
			const comboSnapshot = item.combo_snapshot ?? null;
			const isMissingVariant = Boolean(item.variant_id) && !variant && !variantFetchError;
			if (isMissingVariant) console.warn("Cart item references a missing variant record:", {
				cartItemId: item.id,
				productId: item.product_id,
				variantId: item.variant_id,
				requestedIds: variantIds
			});
			return {
				...item,
				products: product,
				combo_snapshot: comboSnapshot,
				variant,
				variant_fetch_error: variantFetchError,
				variant_missing: isMissingVariant,
				variant_price: item.variant_price ?? variant?.selling_price ?? product?.price ?? comboSnapshot?.offer_price ?? comboSnapshot?.price ?? null,
				variant_image_url: item.variant_image_url ?? variant?.image_url ?? product?.image_url ?? comboSnapshot?.image_url ?? null,
				variant_unit: item.variant_unit ?? variant?.unit ?? product?.unit ?? product?.weight ?? (item.combo_id ? "combo" : null),
				variant_max_qty: item.variant_max_qty ?? variant?.max_qty ?? product?.max_qty ?? null,
				variant_stock: item.variant_stock ?? variant?.stock ?? product?.stock ?? null,
				variant_name: item.variant_name ?? variant?.name ?? (item.combo_id ? "Combo" : null),
				_variantFetchDetails: variantFetchDetails
			};
		});
	}
});
async function getAuthenticatedCartUser() {
	const { data: { user }, error } = await supabase.auth.getUser();
	console.log("Supabase user:", user);
	if (error) {
		console.error("Supabase getUser error:", error);
		throw new Error("Your Supabase session is invalid or expired. Please sign in again.");
	}
	if (!user?.id) {
		console.error("Supabase user is null. Session was not restored.");
		throw new Error("Please sign in to add items to cart.");
	}
	return user;
}
function useAddToCart(userId) {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async ({ productId, quantity = 1, variant }) => {
			if (!userId) {
				if (typeof window !== "undefined") {
					const redirect = encodeURIComponent(`${window.location.pathname}${window.location.search}` || "/");
					window.location.assign(`/auth?redirect=${redirect}`);
				}
				return;
			}
			const authUser = await getAuthenticatedCartUser();
			const resolvedUserId = userId ?? authUser.id;
			if (!resolvedUserId) throw new Error("Please sign in");
			if (resolvedUserId !== authUser.id) {
				console.error("User mismatch in cart write:", {
					propUserId: userId,
					authUserId: authUser.id
				});
				throw new Error("Session mismatch detected. Please sign in again.");
			}
			const { data: targetProduct } = await supabase.from("products").select("*, categories(name, slug), subcategories(name, slug)").eq("id", productId).maybeSingle();
			if (targetProduct) {
				const { data: existingRows } = await supabase.from("cart_items").select("id, product_id, quantity, variant_id, products(*, categories(name, slug), subcategories(name, slug))").eq("user_id", authUser.id);
				const nextCart = [...existingRows ?? []];
				const restrictionMessage = getCartRestrictionMessage({
					product: targetProduct,
					variant,
					cartItems: nextCart,
					quantity
				});
				if (restrictionMessage) throw new Error(restrictionMessage);
				const riceCheck = canAddRiceProduct(nextCart, targetProduct, quantity);
				if (!riceCheck.allowed) throw new Error(riceCheck.message || "ఒక్క కార్ట్‌కు ఒక రైస్ బ్యాగ్ మాత్రమే అనుమతించబడుతుంది.");
				const oilCheck = canAddLargeOilProduct(nextCart, targetProduct, variant ?? null, quantity);
				if (!oilCheck.allowed) throw new Error(oilCheck.message || "ఒక్క కార్ట్‌కు ఒక 15L / 15Kg ఆయిల్ మాత్రమే అనుమతించబడుతుంది.");
			}
			const { data: existingRows, error: selectError } = await supabase.from("cart_items").select("id, quantity, variant_id").eq("user_id", authUser.id).eq("product_id", productId);
			if (selectError) {
				if (isMissingTableError(selectError)) throw new Error("Cart is unavailable because the cart_items table is missing. Run database migrations.");
				throw selectError;
			}
			let existing = null;
			if (selectError) {
				if (isMissingTableError(selectError)) throw new Error("Cart is unavailable because the cart_items table is missing. Run database migrations.");
				throw selectError;
			}
			if (existingRows && existingRows.length > 0) if (variant?.id) existing = existingRows.find((r) => String(r.variant_id) === String(variant.id));
			else existing = existingRows.find((r) => r.variant_id === null || r.variant_id === "" || typeof r.variant_id === "undefined");
			if (existing) {
				const { error } = await supabase.from("cart_items").update({ quantity: existing.quantity + quantity }).eq("id", existing.id).eq("user_id", authUser.id);
				if (error) {
					if (isMissingTableError(error)) throw new Error("Cart is unavailable because the cart_items table is missing. Run database migrations.");
					throw error;
				}
			} else {
				const insertPayload = {
					user_id: authUser.id,
					product_id: productId,
					quantity
				};
				if (variant) {
					insertPayload.variant_id = variant.id ?? null;
					insertPayload.variant_name = variant.name ?? null;
					insertPayload.variant_price = variant.price ?? null;
					insertPayload.variant_image_url = variant.image_url ?? null;
					insertPayload.variant_unit = variant.unit ?? null;
					insertPayload.variant_max_qty = variant.max_qty ?? null;
				}
				console.log("Insert payload:", insertPayload);
				const { error } = await supabase.from("cart_items").insert(insertPayload);
				if (error) {
					if (isMissingTableError(error)) throw new Error("Cart is unavailable because the cart_items table is missing. Run database migrations.");
					throw error;
				}
			}
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["cart", userId ?? "guest"] });
			toast.success("Added to cart");
		},
		onError: (e) => toast.error(e.message)
	});
}
function useUpdateCartQty(userId) {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async ({ id, quantity }) => {
			if (!userId) {
				const guestItems = getGuestCartItems();
				const item = guestItems.find((it) => it.id === id);
				const restrictedItem = item && item.product_id ? item : null;
				if (restrictedItem) {
					const nextItems = guestItems.map((entry) => entry.id === id ? {
						...entry,
						quantity: Math.max(0, Number(quantity))
					} : entry).filter((entry) => Number(entry.quantity ?? 0) > 0);
					const restrictionMessage = getCartRestrictionMessage({
						product: restrictedItem.products ?? restrictedItem,
						variant: restrictedItem.variant ?? null,
						cartItems: nextItems,
						quantity: Number(quantity ?? 0)
					});
					if (restrictionMessage) throw new Error(restrictionMessage);
				}
				writeGuestCartItems(guestItems.map((item) => item.id === id ? {
					...item,
					quantity: Math.max(0, Number(quantity))
				} : item).filter((item) => Number(item.quantity ?? 0) > 0));
				return;
			}
			const authUser = await getAuthenticatedCartUser();
			const resolvedUserId = userId ?? authUser.id;
			if (!resolvedUserId || resolvedUserId !== authUser.id) throw new Error("Your cart session is invalid. Please sign in again.");
			const { data: cartRows } = await supabase.from("cart_items").select("*, products(*, categories(name, slug), subcategories(name, slug))").eq("user_id", authUser.id);
			const targetRow = (cartRows ?? []).find((row) => row.id === id);
			const nextRows = (cartRows ?? []).map((row) => row.id === id ? {
				...row,
				quantity: Math.max(0, Number(quantity))
			} : row).filter((row) => Number(row.quantity ?? 0) > 0);
			const restrictionMessage = targetRow && targetRow.product_id ? getCartRestrictionMessage({
				product: targetRow.products ?? null,
				variant: targetRow.variant ?? null,
				cartItems: nextRows,
				quantity: Math.max(0, Number(quantity))
			}) : null;
			if (restrictionMessage) throw new Error(restrictionMessage);
			if (quantity <= 0) {
				const { error } = await supabase.from("cart_items").delete().eq("id", id).eq("user_id", authUser.id);
				if (error) {
					if (isMissingTableError(error)) throw new Error("Cart is unavailable because the cart_items table is missing. Run database migrations.");
					throw error;
				}
			} else {
				const { error } = await supabase.from("cart_items").update({ quantity }).eq("id", id).eq("user_id", authUser.id);
				if (error) {
					if (isMissingTableError(error)) throw new Error("Cart is unavailable because the cart_items table is missing. Run database migrations.");
					throw error;
				}
			}
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["cart", userId ?? "guest"] })
	});
}
function useRemoveCartItem(userId) {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (id) => {
			if (!userId) {
				writeGuestCartItems(getGuestCartItems().filter((item) => item.id !== id));
				return;
			}
			const authUser = await getAuthenticatedCartUser();
			const resolvedUserId = userId ?? authUser.id;
			if (!resolvedUserId || resolvedUserId !== authUser.id) throw new Error("Your cart session is invalid. Please sign in again.");
			const { error } = await supabase.from("cart_items").delete().eq("id", id).eq("user_id", authUser.id);
			if (error) {
				if (isMissingTableError(error)) throw new Error("Cart is unavailable because the cart_items table is missing. Run database migrations.");
				throw error;
			}
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["cart", userId ?? "guest"] })
	});
}
var useWishlist = (userId) => useQuery({
	queryKey: ["wishlist", userId],
	enabled: !!userId,
	queryFn: async () => {
		const { data, error } = await supabase.from("wishlist_items").select("*").eq("user_id", userId);
		if (error) throw error;
		const rows = data ?? [];
		const productIds = [...new Set(rows.map((row) => row.product_id).filter(Boolean))];
		if (productIds.length === 0) return [];
		const { data: productRows, error: productError } = await supabase.from("products").select("*, product_variants(*)").in("id", productIds);
		if (productError) throw productError;
		const productMap = new Map((productRows ?? []).map((product) => [product.id, product]));
		return rows.filter((row) => row.product_id).map((row) => ({
			...row,
			products: productMap.get(row.product_id) ?? null
		}));
	}
});
function useToggleWishlist(userId) {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (input) => {
			if (!userId) throw new Error("Sign in to save your favorite products.");
			const { productId } = typeof input === "string" ? { productId: input } : input ?? {};
			if (!productId) throw new Error("Select a product to save.");
			const { data: existing } = await supabase.from("wishlist_items").select("id").eq("user_id", userId).eq("product_id", productId).maybeSingle();
			if (existing) {
				const { error } = await supabase.from("wishlist_items").delete().eq("id", existing.id).eq("user_id", userId);
				if (error) throw error;
				return "removed";
			}
			const { error } = await supabase.from("wishlist_items").insert({
				user_id: userId,
				product_id: productId
			});
			if (error) throw error;
			return "added";
		},
		onSuccess: (res) => {
			qc.invalidateQueries({ queryKey: ["wishlist", userId] });
			toast.success(res === "added" ? "Added to wishlist" : "Removed from wishlist");
		},
		onError: (e) => {
			const message = e?.message || "Unable to update wishlist.";
			toast.error(message.includes("Sign in") ? "Sign in to save your favorite products." : message);
		}
	});
}
async function getActiveCombo() {
	const SUPABASE_URL = "https://jbdfcqycvmekkuaedtug.supabase.co";
	console.log("[Combo DEBUG] getActiveCombo START");
	console.log("[Combo DEBUG] Supabase project URL:", SUPABASE_URL);
	const { data: sessionData } = await supabase.auth.getSession();
	console.log("[Combo DEBUG] auth:", { authenticated: !!sessionData?.session });
	const directQuery = await supabase.from("combos").select("*");
	console.log("[Combo DEBUG] flat query:", {
		data: directQuery.data,
		error: directQuery.error
	});
	const nestedQuery = await supabase.from("combos").select("*, combo_items(*)");
	console.log("[Combo DEBUG] nested query:", {
		data: nestedQuery.data,
		error: nestedQuery.error
	});
	const directActiveQuery = await supabase.from("combos").select("*").eq("status", "active");
	console.log("[Combo DEBUG] direct active query:", {
		data: directActiveQuery.data,
		error: directActiveQuery.error
	});
	const { data, error } = await supabase.from("combos").select("*, combo_items(*)").order("date_valid_from", { ascending: false }).limit(20);
	console.log("[Combo DEBUG] raw data:", data);
	console.log("[Combo DEBUG] raw error:", error);
	console.log("[Combo DEBUG] raw row count:", (data || []).length);
	if (error) console.error("[Combo DEBUG] getActiveCombo Supabase error", {
		table: "combos",
		error
	});
	const rows = (data || []).map((row) => ({
		id: row.id,
		name: row.name,
		status: row.status,
		date_valid_from: row.date_valid_from,
		date_valid_to: row.date_valid_to,
		combo_items_count: Array.isArray(row.combo_items) ? row.combo_items.length : 0
	}));
	console.log("[Combo DEBUG] raw rows:", rows);
	const eligible = (data || []).filter((c) => {
		const isActive = isComboStatusActive(c.status);
		const isVisible = isComboVisibleOnDate(c);
		const final = isActive && isVisible;
		if (!final) console.log("[Combo DEBUG] filtered out row:", {
			id: c.id,
			name: c.name,
			status: c.status,
			date_valid_from: c.date_valid_from,
			date_valid_to: c.date_valid_to,
			isActive,
			isVisible
		});
		return final;
	});
	if (eligible.length > 1) console.warn("[Combo DEBUG] multiple active date-valid combos found for storefront; using the latest valid range only.", eligible.map((row) => ({
		id: row.id,
		name: row.name,
		status: row.status,
		date_valid_from: row.date_valid_from,
		date_valid_to: row.date_valid_to
	})));
	console.log("[Combo DEBUG] status/date eligible rows:", eligible.map((row) => ({
		id: row.id,
		name: row.name,
		status: row.status,
		date_valid_from: row.date_valid_from,
		date_valid_to: row.date_valid_to,
		combo_items_count: Array.isArray(row.combo_items) ? row.combo_items.length : 0
	})));
	let combo = eligible.sort((a, b) => {
		const aDate = a?.date_valid_from || a?.date_valid_to || "";
		const bDate = b?.date_valid_from || b?.date_valid_to || "";
		return String(bDate).localeCompare(String(aDate));
	})[0] || null;
	if (!combo && directQuery.data && directQuery.data.length > 0) {
		const fallbackEligible = directQuery.data.filter((c) => isComboStatusActive(c.status) && isComboVisibleOnDate(c));
		if (fallbackEligible[0]) {
			combo = fallbackEligible[0];
			const { data: comboItems } = await supabase.from("combo_items").select("*").eq("combo_id", combo.id);
			combo.combo_items = comboItems || [];
			console.log("[Combo DEBUG] final combo from fallback:", {
				id: combo.id,
				name: combo.name,
				status: combo.status,
				date_valid_from: combo.date_valid_from,
				date_valid_to: combo.date_valid_to,
				combo_items_count: combo.combo_items.length
			});
		}
	}
	if (combo) console.log("[Combo DEBUG] final combo:", {
		id: combo.id,
		name: combo.name,
		status: combo.status,
		date_valid_from: combo.date_valid_from,
		date_valid_to: combo.date_valid_to,
		combo_items_count: Array.isArray(combo.combo_items) ? combo.combo_items.length : 0
	});
	if (!combo) {
		console.log("[Combo DEBUG] final combo: null");
		return null;
	}
	try {
		const items = Array.isArray(combo.combo_items) ? combo.combo_items : [];
		const productIds = items.map((it) => it.product_id).filter(Boolean);
		const variantIds = items.map((it) => it.variant_id).filter(Boolean);
		let products = [];
		let variants = [];
		if (productIds.length > 0) {
			const { data: p } = await supabase.from("products").select("id,name,image_url,unit").in("id", productIds);
			products = p || [];
		}
		if (variantIds.length > 0) {
			const { data: v } = await supabase.from("product_variants").select("*").in("id", variantIds);
			variants = v || [];
		}
		combo.combo_items = items.map((it) => ({
			...it,
			product: products.find((p) => p.id === it.product_id) || null,
			variant: variants.find((v) => v.id === it.variant_id) || null
		}));
	} catch (e) {
		console.warn("Failed to enrich combo items", e);
	}
	return combo;
}
async function searchActiveCombos(q) {
	const wantsComboList = typeof q === "string" && q.toLowerCase().includes("combo");
	const qb = supabase.from("combos").select("*, combo_items(*)");
	console.debug("[combo-debug] searchActiveCombos query", {
		table: "combos",
		q,
		wantsComboList,
		query: "select *, combo_items(*) from combos order by date_valid_from desc limit 20"
	});
	if (q && !wantsComboList) {
		const esc = q.replace(/%/g, "\\%").replace(/_/g, "\\_");
		const orClause = `name.ilike.%${esc}%,slug.ilike.%${esc}%,description.ilike.%${esc}%`;
		qb.or(orClause, { foreignTable: false });
	}
	const { data, error } = await qb.order("date_valid_from", { ascending: false }).limit(20);
	if (error) {
		console.error("[combo-debug] searchActiveCombos Supabase error", {
			table: "combos",
			error,
			q,
			wantsComboList
		});
		return [];
	}
	console.debug("[combo-debug] searchActiveCombos raw rows before filtering", (data || []).map((row) => ({
		id: row.id,
		name: row.name,
		status: row.status,
		date_valid_from: row.date_valid_from,
		date_valid_to: row.date_valid_to
	})));
	const combos = (data || []).filter((c) => {
		const isActive = isComboStatusActive(c.status);
		const isVisible = isComboVisibleOnDate(c);
		const final = isActive && isVisible;
		if (!final) console.debug("[combo-debug] searchActiveCombos filtered out row", {
			id: c.id,
			name: c.name,
			status: c.status,
			date_valid_from: c.date_valid_from,
			date_valid_to: c.date_valid_to,
			isActive,
			isVisible
		});
		return final;
	});
	console.debug("[combo-debug] searchActiveCombos rows after active/date filters", combos.map((row) => ({
		id: row.id,
		name: row.name,
		status: row.status,
		date_valid_from: row.date_valid_from,
		date_valid_to: row.date_valid_to
	})));
	return combos;
}
function useAddComboToCart(userId) {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async ({ comboId, quantity = 1 }) => {
			if (!userId) {
				const guestItems = getGuestCartItems();
				const { data: combo } = await supabase.from("combos").select("*").eq("id", comboId).maybeSingle();
				if (!combo) throw new Error("Combo not found");
				const snapshot = {
					id: combo.id,
					name: combo.name,
					price: combo.price,
					offer_price: combo.offer_price,
					status: combo.status,
					date_valid_from: combo.date_valid_from,
					date_valid_to: combo.date_valid_to,
					image_url: combo.image_url || "/src/assets/combos/daily_combo_poster.png",
					items: []
				};
				const nextItems = guestItems.slice();
				const existingIndex = nextItems.findIndex((it) => it.combo_id === comboId);
				if (existingIndex !== -1) nextItems[existingIndex].quantity = Number(nextItems[existingIndex].quantity || 0) + Number(quantity);
				else nextItems.push({
					id: `combo:${comboId}`,
					combo_id: comboId,
					combo_snapshot: snapshot,
					product_id: null,
					quantity: Number(quantity)
				});
				writeGuestCartItems(nextItems);
				return;
			}
			const authUser = await getAuthenticatedCartUser();
			const resolvedUserId = userId ?? authUser.id;
			if (!resolvedUserId || resolvedUserId !== authUser.id) throw new Error("Please sign in");
			const { data: combo } = await supabase.from("combos").select("*").eq("id", comboId).maybeSingle();
			if (!combo) throw new Error("Combo not found");
			const { data: existingRows } = await supabase.from("cart_items").select("id, quantity").eq("user_id", authUser.id).eq("combo_id", comboId);
			if (existingRows && existingRows.length > 0) {
				const existing = existingRows[0];
				const { error } = await supabase.from("cart_items").update({ quantity: existing.quantity + quantity }).eq("id", existing.id).eq("user_id", authUser.id);
				if (error) throw error;
			} else {
				const snapshot = {
					id: combo.id,
					name: combo.name,
					price: combo.price,
					offer_price: combo.offer_price,
					status: combo.status,
					date_valid_from: combo.date_valid_from,
					date_valid_to: combo.date_valid_to,
					image_url: combo.image_url || "/src/assets/combos/daily_combo_poster.png"
				};
				const insertPayload = {
					user_id: authUser.id,
					combo_id: combo.id,
					combo_snapshot: snapshot,
					quantity
				};
				const { error } = await supabase.from("cart_items").insert(insertPayload);
				if (error) throw error;
			}
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["cart", userId ?? "guest"] })
	});
}
var useOrders = (userId) => useQuery({
	queryKey: ["orders", userId],
	enabled: !!userId,
	queryFn: async () => {
		const { data, error } = await supabase.from("orders").select("*, order_items(*)").eq("user_id", userId).order("created_at", { ascending: false });
		if (error) {
			console.error("ORDER_ITEMS FETCH ERROR", {
				code: error?.code,
				message: error?.message,
				details: error?.details,
				hint: error?.hint
			});
			throw error;
		}
		return data;
	}
});
var DropdownMenu = Root2;
var DropdownMenuTrigger = Trigger;
var DropdownMenuSubTrigger = import_react.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SubTrigger2, {
	ref,
	className: cn("flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", inset && "pl-8", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-auto" })]
}));
DropdownMenuSubTrigger.displayName = SubTrigger2.displayName;
var DropdownMenuSubContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubContent2, {
	ref,
	className: cn("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}));
DropdownMenuSubContent.displayName = SubContent2.displayName;
var DropdownMenuContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal2, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	sideOffset,
	className: cn("z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}) }));
DropdownMenuContent.displayName = Content2.displayName;
var DropdownMenuItem = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item2, {
	ref,
	className: cn("relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0", inset && "pl-8", className),
	...props
}));
DropdownMenuItem.displayName = Item2.displayName;
var DropdownMenuCheckboxItem = import_react.forwardRef(({ className, children, checked, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CheckboxItem2, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	checked,
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemIndicator2, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), children]
}));
DropdownMenuCheckboxItem.displayName = CheckboxItem2.displayName;
var DropdownMenuRadioItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadioItem2, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemIndicator2, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-2 w-2 fill-current" }) })
	}), children]
}));
DropdownMenuRadioItem.displayName = RadioItem2.displayName;
var DropdownMenuLabel = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label2, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className),
	...props
}));
DropdownMenuLabel.displayName = Label2.displayName;
var DropdownMenuSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator2, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
DropdownMenuSeparator.displayName = Separator2.displayName;
var DropdownMenuShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("ml-auto text-xs tracking-widest opacity-60", className),
		...props
	});
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";
var CUT_OFF_LOCAL_TIME = {
	hour: 19,
	minute: 30,
	second: 0
};
var TIMEZONE = "Asia/Kolkata";
function toIstDate(date) {
	const parts = new Intl.DateTimeFormat("en-US", {
		timeZone: TIMEZONE,
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hour12: false
	}).formatToParts(date);
	const map = Object.fromEntries(parts.filter((part) => part.type !== "literal").map((part) => [part.type, part.value]));
	const isoLike = `${map.year}-${map.month}-${map.day}T${map.hour}:${map.minute}:${map.second}`;
	return /* @__PURE__ */ new Date(`${isoLike}+05:30`);
}
function getOrderCutoffStatus(inputDate = /* @__PURE__ */ new Date()) {
	const istNow = toIstDate(inputDate);
	const cutoffToday = new Date(istNow);
	cutoffToday.setHours(CUT_OFF_LOCAL_TIME.hour, CUT_OFF_LOCAL_TIME.minute, CUT_OFF_LOCAL_TIME.second, 0);
	const isAfterCutoff = istNow.getTime() >= cutoffToday.getTime();
	const deliveryDate = new Date(istNow);
	deliveryDate.setHours(12, 0, 0, 0);
	if (isAfterCutoff) deliveryDate.setDate(deliveryDate.getDate() + 1);
	return {
		isAfterCutoff,
		cutoffTime: "7:30 PM",
		deliveryDate,
		cutoffHour: CUT_OFF_LOCAL_TIME.hour,
		cutoffMinute: CUT_OFF_LOCAL_TIME.minute,
		cutoffSeconds: CUT_OFF_LOCAL_TIME.second
	};
}
function Header() {
	const { user, isAdmin, signOut } = useAuth();
	const { data: cart } = useCart(user?.id);
	const { data: wishlist } = useWishlist(user?.id);
	const navigate = useNavigate();
	const location = useLocation();
	const [q, setQ] = (0, import_react.useState)("");
	const [isMobileMenuOpen, setIsMobileMenuOpen] = (0, import_react.useState)(false);
	const cartCount = cart?.reduce((s, i) => s + (i.quantity ?? 0), 0) ?? 0;
	const wishlistCount = wishlist?.length ?? 0;
	const cutoffStatus = getOrderCutoffStatus();
	const displayName = user?.user_metadata?.full_name || user?.user_metadata?.username || user?.email?.split("@")[0] || "Account";
	const onSearch = (e) => {
		e.preventDefault();
		if (q.trim()) navigate({
			to: "/search",
			search: { q: q.trim() }
		});
	};
	(0, import_react.useEffect)(() => {
		setIsMobileMenuOpen(false);
	}, [location.pathname]);
	(0, import_react.useEffect)(() => {
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = isMobileMenuOpen ? "hidden" : previousOverflow;
		return () => {
			document.body.style.overflow = previousOverflow;
		};
	}, [isMobileMenuOpen]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-40 bg-[rgba(255,249,236,0.95)] backdrop-blur supports-[backdrop-filter]:bg-[rgba(255,249,236,0.85)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hidden w-full border-b bg-[#176B3A] px-4 py-1 text-[13px] text-[#fff9ec] md:block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container mx-auto flex items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🚚 Same Day Delivery in Your Area" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "opacity-70",
								children: "🌿 Fresh & Quality Products"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "opacity-70",
								children: "❤️ Best Prices Always"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-sm opacity-90",
						children: ["📍 Deliver to ", " Your Area"]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container mx-auto px-4 md:hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex h-12 items-center justify-between gap-2 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "flex min-w-0 items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: ManaSantha_Logo_default,
								alt: "Mana Santa logo",
								className: "h-11 w-11 object-contain rounded-lg"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate text-lg font-bold text-[#173522]",
								children: "మన సంత"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "ghost",
									size: "icon",
									className: "relative",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/wishlist",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "h-5 w-5 text-[#176B3A]" }), wishlistCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F97316] px-1 text-xs font-bold text-white",
											children: wishlistCount
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "ghost",
									size: "icon",
									className: "relative",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/cart",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "h-5 w-5 text-[#176B3A]" }), cartCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F97316] px-1 text-xs font-bold text-white",
											children: cartCount
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									"aria-label": "Open menu",
									onClick: () => setIsMobileMenuOpen(true),
									variant: "ghost",
									size: "icon",
									className: "ml-0.5 flex h-9 w-9 items-center justify-center rounded-full border border-[#d9c9a4] bg-[#f4ead3] shadow-sm ring-1 ring-[#f3e2b6]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
										xmlns: "http://www.w3.org/2000/svg",
										className: "h-5 w-5",
										viewBox: "0 0 24 24",
										fill: "none",
										stroke: "#173522",
										strokeWidth: "2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											strokeLinecap: "round",
											strokeLinejoin: "round",
											d: "M4 6h16M4 12h16M4 18h16"
										})
									})
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
						onSubmit: onSearch,
						className: "mb-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#173522]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: q,
								onChange: (e) => setQ(e.target.value),
								placeholder: "Search products...",
								className: "h-12 w-full rounded-full bg-[#fff] pl-12 pr-4 text-sm shadow-sm"
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex gap-3 overflow-x-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/daily-combo",
								className: "shrink-0 rounded-full bg-[#238B45] px-4 py-2 text-sm font-semibold text-white",
								children: "నేటి కాంబో"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/shop-fresh",
								className: "shrink-0 rounded-full bg-[#238B45] px-4 py-2 text-sm font-semibold text-white",
								children: "Shop Fresh"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/kirana-essentials",
								className: "shrink-0 rounded-full bg-[#F97316] px-4 py-2 text-sm font-semibold text-white shadow-sm",
								children: "Kirana Essentials"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-medium text-emerald-900",
								children: cutoffStatus.isAfterCutoff ? "Orders now for tomorrow delivery" : "Order before 7:30 PM for today’s delivery"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hidden container mx-auto md:flex h-[88px] items-center gap-4 px-4 py-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "flex items-center gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-17 w-17 items-center justify-center rounded-lg bg-transparent p-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: ManaSantha_Logo_default,
									alt: "Mana Santa logo",
									className: "h-[3.6rem] w-[3.6rem] object-contain rounded-lg"
								})
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "hidden sm:block",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: Mana_Santa_Title_default,
								alt: "Mana Santa",
								className: "h-12 object-contain rounded-lg"
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: onSearch,
						className: "relative mx-4 flex flex-1 items-center sm:mx-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#173522]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: q,
							onChange: (e) => setQ(e.target.value),
							placeholder: "Search for atta, dal, milk, snacks...",
							className: "h-11 w-full rounded-full border border-[#e6eadf] bg-[#fff9ec] pl-12 text-[#173522] shadow-sm"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "ml-auto flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "ghost",
								size: "icon",
								className: "relative hidden md:inline-flex",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/wishlist",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "h-5 w-5 text-[#176B3A]" }), wishlistCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F97316] px-1 text-xs font-bold text-white",
										children: wishlistCount
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "ghost",
								className: "relative",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/cart",
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "h-5 w-5 text-[#176B3A]" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "hidden md:inline text-sm font-medium text-[#173522]",
											children: "Cart"
										}),
										cartCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F97316] px-1 text-xs font-bold text-white",
											children: cartCount
										})
									]
								})
							}),
							user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									className: "gap-2 rounded-full px-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "h-4 w-4 text-[#176B3A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "max-w-[100px] truncate text-xs font-semibold text-[#173522]",
										children: displayName
									})]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
								align: "end",
								className: "w-56",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuLabel, {
										className: "font-normal",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-semibold text-sm",
											children: displayName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-muted-foreground truncate",
											children: user.email
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											to: "/orders",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "mr-2 h-4 w-4" }), "My Orders"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											to: "/wishlist",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "mr-2 h-4 w-4" }), "Wishlist"]
										})
									}),
									isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											to: "/admin",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, { className: "mr-2 h-4 w-4 text-primary" }), "Admin Dashboard"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
										onClick: () => signOut(),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "mr-2 h-4 w-4 text-destructive" }), "Sign out"]
									})
								]
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "sm",
								className: "rounded-full px-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/auth",
									children: "Sign in"
								})
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hidden md:block border-t bg-[#FFF9EC] px-4 md:px-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "container mx-auto flex items-center gap-3 overflow-x-auto py-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "shrink-0 rounded-full bg-[#238B45] px-4 py-2 text-sm font-semibold text-white shadow-sm",
							children: "Home"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/daily-combo",
							className: "shrink-0 rounded-full bg-[#238B45] px-4 py-2 text-sm font-semibold text-white shadow-sm",
							children: "నేటి కాంబో"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/shop-fresh",
							className: "shrink-0 rounded-full bg-[#238B45] px-4 py-2 text-sm font-semibold text-white shadow-sm",
							children: "Shop Fresh"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/kirana-essentials",
							className: "shrink-0 rounded-full bg-[#F97316] px-4 py-2 text-sm font-semibold text-white shadow-sm",
							children: "Kirana Essentials"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-medium text-emerald-900",
							children: cutoffStatus.isAfterCutoff ? "Orders now for tomorrow delivery" : "Order before 7:30 PM for today’s delivery"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden md:flex md:items-center md:gap-3" })
					]
				})
			}),
			isMobileMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-[100]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 bg-black/50 transition-opacity duration-300 opacity-100",
					onClick: () => setIsMobileMenuOpen(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-y-0 right-0 z-[101] h-full w-[85%] max-w-sm overflow-y-auto rounded-l-3xl bg-white shadow-[0_20px_60px_rgba(10,22,15,0.22)] ring-1 ring-black/5 transition-transform duration-300 ease-out translate-x-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-[#e6eadf] p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "./assets/ManaSantha_Logo-DHtIdeVI.jpeg",
								alt: "Mana Santa",
								className: "h-13 w-13 object-contain rounded-lg"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-semibold text-[#173522]",
								children: "మన సంత"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setIsMobileMenuOpen(false),
							"aria-label": "Close menu",
							className: "flex h-9 w-9 items-center justify-center rounded-full border border-[#d9c9a4] bg-[#f7f1e2] text-lg font-semibold text-[#173522] shadow-sm",
							children: "×"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "flex flex-col gap-3 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								onClick: () => setIsMobileMenuOpen(false),
								className: "rounded-md px-2 py-2 text-base font-medium text-[#173522] hover:bg-[#f7f3ea]",
								children: "Home"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/daily-combo",
								onClick: () => setIsMobileMenuOpen(false),
								className: "rounded-md px-2 py-2 text-base font-medium text-[#173522] hover:bg-[#f7f3ea]",
								children: "నేటి కాంబో"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/shop-fresh",
								onClick: () => setIsMobileMenuOpen(false),
								className: "rounded-md px-2 py-2 text-base font-medium text-[#173522] hover:bg-[#f7f3ea]",
								children: "Shop Fresh"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/kirana-essentials",
								onClick: () => setIsMobileMenuOpen(false),
								className: "rounded-md px-2 py-2 text-base font-medium text-[#173522] hover:bg-[#f7f3ea]",
								children: "Kirana Essentials"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/shop-fresh",
								onClick: () => setIsMobileMenuOpen(false),
								className: "rounded-md px-2 py-2 text-base font-medium text-[#173522] hover:bg-[#f7f3ea]",
								children: "Categories"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/orders",
								onClick: () => setIsMobileMenuOpen(false),
								className: "rounded-md px-2 py-2 text-base font-medium text-[#173522] hover:bg-[#f7f3ea]",
								children: "Orders"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/wishlist",
								onClick: () => setIsMobileMenuOpen(false),
								className: "rounded-md px-2 py-2 text-base font-medium text-[#173522] hover:bg-[#f7f3ea]",
								children: "Wishlist"
							}),
							user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 border-t border-[#e6eadf] pt-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-2 px-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#6c7a68]",
									children: "Account"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										signOut();
										setIsMobileMenuOpen(false);
									},
									className: "w-full rounded-md px-2 py-2 text-left text-base font-medium text-[#173522] hover:bg-[#f7f3ea]",
									children: "Sign out"
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/auth",
								onClick: () => setIsMobileMenuOpen(false),
								className: "mt-2 rounded-md bg-[#176B3A] px-3 py-2.5 text-center text-base font-semibold text-white shadow-sm hover:bg-[#145a32]",
								children: "Sign in"
							})
						]
					})]
				})]
			})
		]
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "mt-16 border-t bg-gradient-fresh",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container mx-auto grid gap-8 px-4 py-10 md:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-lg font-bold text-primary",
						children: "Mana Santa"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted-foreground",
					children: "Fresh groceries delivered to your doorstep. Kirana essentials, farm-fresh produce, dairy, and more."
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "mb-3 text-sm font-semibold",
					children: "Shop"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "space-y-2 text-sm text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Fruits & Vegetables" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Dairy & Eggs" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Rice & Atta" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Snacks" })
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "mb-3 text-sm font-semibold",
					children: "Help"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "space-y-2 text-sm text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Track Order" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Returns" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "FAQ" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Contact Us" })
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "mb-3 text-sm font-semibold",
					children: "Company"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "space-y-2 text-sm text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "About Mana Santa" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Careers" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Terms" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Privacy" })
					]
				})] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "border-t py-4 text-center text-xs text-muted-foreground",
			children: [
				"© ",
				(/* @__PURE__ */ new Date()).getFullYear(),
				" Mana Santa. Fresh groceries, delivered daily."
			]
		})]
	});
}
//#endregion
export { useUpdateCartQty as C, validateRiceRule as E, useToggleWishlist as S, validateLargeOilRule as T, useOrders as _, canAddRiceProduct as a, useRemoveCartItem as b, getCartRestrictionForProduct as c, isRiceProductByClassification as d, searchActiveCombos as f, useCategories as g, useCart as h, RICE_LIMIT_MESSAGE as i, getOrderCutoffStatus as l, useAddToCart as m, Header as n, getActiveCombo as o, useAddComboToCart as p, LARGE_OIL_LIMIT_MESSAGE as r, getCartOrderSummary as s, Footer as t, getShopFreshCategories as u, useProduct as v, useWishlist as w, useShopFreshProducts as x, useProducts as y };
