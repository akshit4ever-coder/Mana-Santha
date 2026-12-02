//#region node_modules/.nitro/vite/services/ssr/assets/combo-item-display-rnerdD7R.js
function normalizeComboItemUnitForDisplay(unit) {
	const normalized = String(unit ?? "").trim().replace(/\s+/g, " ");
	if (!normalized) return "";
	return normalized.replace(/^(\d+)\s*(kg|g|l|ml|lb|oz|cm|mm|m)$/i, "$1$2").trim();
}
function formatComboItemQuantity(quantity, unit) {
	const normalizedUnit = normalizeComboItemUnitForDisplay(unit);
	if (!normalizedUnit) return "";
	if (quantity <= 1) return normalizedUnit;
	return `${quantity} × ${normalizedUnit}`;
}
function getComboItemDisplayMeta(item) {
	const productName = item?.product?.name || item?.variant?.name || item?.name || item?.product_name || "వస్తువు";
	const quantity = Number(item?.quantity ?? 1);
	const unit = item?.unit_label || item?.variant?.unit || item?.product?.unit || item?.variant?.name || "";
	return {
		productName,
		quantity,
		unit,
		quantityLabel: formatComboItemQuantity(quantity, unit)
	};
}
//#endregion
export { getComboItemDisplayMeta as t };
