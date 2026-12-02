import { n as isComboStatusActive, t as isComboCurrentlyValid } from "./combo-status-ZLFuf1cU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product-availability-DDKmn3HG.js
function normalizeProductStatus(status) {
	return String(status ?? "").trim().toLowerCase();
}
function isParentProductAvailable(product) {
	if (!product) return false;
	const normalizedStatus = normalizeProductStatus(product.status);
	const parentStatusIsActive = normalizedStatus === "" || normalizedStatus === "active";
	const parentIsActiveFlag = product.is_active ?? true;
	if (!parentStatusIsActive || parentIsActiveFlag === false) return false;
	if (Array.isArray(product.product_variants) && product.product_variants.length > 0) return true;
	return Number(product.stock ?? 0) > 0;
}
function validateVariantAvailability(product, variant, requestedQuantity = 1) {
	const requestedQty = Number(requestedQuantity ?? 1);
	if (!product) return {
		status: "missing",
		reason: "variant_not_found"
	};
	if (!variant) return {
		status: "missing",
		reason: "variant_not_found"
	};
	const parentStatus = normalizeProductStatus(product.status);
	if (!(parentStatus === "" || parentStatus === "active") || product.is_active === false) return {
		status: "unavailable",
		reason: "inactive",
		variant
	};
	if ((variant.is_active ?? true) === false) return {
		status: "unavailable",
		reason: "inactive",
		variant
	};
	const stock = Number(variant.stock ?? 0);
	if (stock <= 0) return {
		status: "unavailable",
		reason: "out_of_stock",
		variant
	};
	if (requestedQty > stock) return {
		status: "unavailable",
		reason: "quantity_exceeded",
		variant
	};
	return {
		status: "available",
		variant
	};
}
function isVariantAvailable(product, variant) {
	if (!product) return false;
	if (!variant) return isParentProductAvailable(product);
	const parentStatus = normalizeProductStatus(product.status);
	if (!(parentStatus === "" || parentStatus === "active") || product.is_active === false) return false;
	if ((variant.is_active ?? true) === false) return false;
	if (Number(variant.stock ?? 0) <= 0) return false;
	const normalizedStatus = normalizeProductStatus(variant.status);
	if (normalizedStatus === "" || normalizedStatus === "active") return true;
	return false;
}
function isProductAvailable(product) {
	if (!product) return false;
	if (Array.isArray(product.product_variants) && product.product_variants.length > 0) return product.product_variants.some((variant) => isVariantAvailable(product, variant));
	return isParentProductAvailable(product);
}
function getCartItemAvailabilityState(item) {
	if (!item) return {
		isAvailable: false,
		hasVariantFetchError: false,
		isMissingVariant: false
	};
	const comboSnapshot = item.combo_snapshot ?? null;
	if (Boolean(item.combo_id || comboSnapshot)) {
		const comboStatus = normalizeProductStatus(comboSnapshot?.status ?? "active");
		const comboIsActive = comboStatus === "" || comboStatus === "active";
		const comboStock = Number(comboSnapshot?.stock ?? item.stock ?? 0);
		const quantity = Number(item.quantity ?? 0);
		return {
			isAvailable: comboIsActive && (!(comboStock > 0) || quantity <= comboStock),
			hasVariantFetchError: false,
			isMissingVariant: false
		};
	}
	const product = item.products ?? null;
	const variant = item.variant ?? null;
	if (item.variant_id) {
		if (item.variant_fetch_error === true) return {
			isAvailable: false,
			hasVariantFetchError: true,
			isMissingVariant: false
		};
		if (!product) return {
			isAvailable: false,
			hasVariantFetchError: false,
			isMissingVariant: false
		};
		if (!variant || item.variant_missing === true) return {
			isAvailable: false,
			hasVariantFetchError: false,
			isMissingVariant: true
		};
		const variantStock = Number(variant.stock ?? item.variant_stock ?? 0);
		return {
			isAvailable: isVariantAvailable(product, variant) && Number(item.quantity ?? 0) <= variantStock,
			hasVariantFetchError: false,
			isMissingVariant: false
		};
	}
	if (!product) return {
		isAvailable: false,
		hasVariantFetchError: false,
		isMissingVariant: false
	};
	const stockLimit = Number(product.stock ?? 0);
	return {
		isAvailable: isProductAvailable(product) && Number(item.quantity ?? 0) <= stockLimit,
		hasVariantFetchError: false,
		isMissingVariant: false
	};
}
function getCartItemValidationDetail(item) {
	const base = {
		cartItemId: item?.id ?? null,
		productId: item?.product_id ?? item?.products?.id ?? null,
		variantId: item?.variant_id ?? null,
		productName: item?.products?.name ?? item?.name ?? item?.combo_snapshot?.name ?? null,
		variantName: item?.variant_name ?? item?.variant?.name ?? null,
		size: item?.variant_name ?? item?.variant?.name ?? item?.variant_unit ?? item?.products?.unit ?? (item?.combo_id ? "combo" : null),
		quantity: Number(item?.quantity ?? 0),
		productStock: Number(item?.products?.stock ?? item?.stock ?? item?.combo_snapshot?.stock ?? 0),
		productStatus: item?.products?.status ?? item?.status ?? item?.combo_snapshot?.status ?? null,
		variantStock: Number(item?.variant?.stock ?? item?.variant_stock ?? 0),
		variantIsActive: item?.variant?.is_active ?? item?.is_active ?? true,
		isAvailable: false,
		availabilityReason: "unknown"
	};
	if (!item) return {
		...base,
		availabilityReason: "missing_item",
		isAvailable: false
	};
	if (item.combo_id || item.combo_snapshot) {
		const comboSnapshot = item.combo_snapshot ?? {};
		const comboRecord = {
			id: item.combo_id ?? comboSnapshot.id ?? null,
			status: comboSnapshot.status ?? "active",
			date_valid_from: comboSnapshot.date_valid_from ?? null,
			date_valid_to: comboSnapshot.date_valid_to ?? null,
			stock: comboSnapshot.stock ?? null,
			available_quantity: comboSnapshot.available_quantity ?? comboSnapshot.stock ?? null
		};
		if (!comboRecord.id) return {
			...base,
			isAvailable: false,
			availabilityReason: "combo_missing"
		};
		if (!isComboStatusActive(comboRecord.status)) return {
			...base,
			isAvailable: false,
			availabilityReason: "combo_inactive"
		};
		if (!isComboCurrentlyValid(comboRecord)) {
			const start = comboRecord.date_valid_from;
			const end = comboRecord.date_valid_to;
			const today = /* @__PURE__ */ new Date();
			const fromDate = start ? new Date(start) : null;
			const toDate = end ? new Date(end) : null;
			if (fromDate && fromDate > today) return {
				...base,
				isAvailable: false,
				availabilityReason: "combo_not_started"
			};
			if (toDate && toDate < today) return {
				...base,
				isAvailable: false,
				availabilityReason: "combo_expired"
			};
			return {
				...base,
				isAvailable: false,
				availabilityReason: "combo_date_invalid"
			};
		}
		const quantity = Number(item.quantity ?? 0);
		const availableQuantity = Number(comboRecord.available_quantity ?? Number.POSITIVE_INFINITY);
		if (Number.isFinite(availableQuantity) && quantity > availableQuantity) return {
			...base,
			isAvailable: false,
			availabilityReason: "combo_quantity_exceeded"
		};
		return {
			...base,
			isAvailable: true,
			availabilityReason: "ok"
		};
	}
	const product = item.products ?? null;
	const variant = item.variant ?? null;
	if (item.variant_id) {
		if (item.variant_fetch_error === true) return {
			...base,
			isAvailable: false,
			availabilityReason: "variant_fetch_error"
		};
		if (!product) return {
			...base,
			isAvailable: false,
			availabilityReason: "product_missing"
		};
		if (!variant || item.variant_missing === true) return {
			...base,
			isAvailable: false,
			availabilityReason: "variant_missing"
		};
		if (normalizeProductStatus(product.status) !== "active" || product.is_active === false) return {
			...base,
			isAvailable: false,
			availabilityReason: "product_inactive"
		};
		if ((variant.is_active ?? true) === false) return {
			...base,
			isAvailable: false,
			availabilityReason: "variant_inactive"
		};
		if (Number(variant.stock ?? 0) <= 0) return {
			...base,
			isAvailable: false,
			availabilityReason: "variant_out_of_stock"
		};
		if (Number(item.quantity ?? 0) > Number(variant.stock ?? 0)) return {
			...base,
			isAvailable: false,
			availabilityReason: "quantity_exceeds_stock"
		};
		return {
			...base,
			isAvailable: true,
			availabilityReason: "ok"
		};
	}
	if (!product) return {
		...base,
		isAvailable: false,
		availabilityReason: "product_missing"
	};
	if (normalizeProductStatus(product.status) !== "active" || product.is_active === false) return {
		...base,
		isAvailable: false,
		availabilityReason: "product_inactive"
	};
	if (Number(product.stock ?? 0) <= 0) return {
		...base,
		isAvailable: false,
		availabilityReason: "product_out_of_stock"
	};
	if (Number(item.quantity ?? 0) > Number(product.stock ?? 0)) return {
		...base,
		isAvailable: false,
		availabilityReason: "quantity_exceeds_stock"
	};
	return {
		...base,
		isAvailable: true,
		availabilityReason: "ok"
	};
}
//#endregion
export { validateVariantAvailability as a, isVariantAvailable as i, getCartItemValidationDetail as n, isProductAvailable as r, getCartItemAvailabilityState as t };
