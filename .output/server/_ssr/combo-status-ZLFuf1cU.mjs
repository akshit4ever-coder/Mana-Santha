//#region node_modules/.nitro/vite/services/ssr/assets/combo-status-ZLFuf1cU.js
function normalizeComboStatus(value) {
	return String(value ?? "").trim().toLowerCase();
}
function isComboStatusActive(value) {
	return normalizeComboStatus(value) === "active";
}
function dateKey(value) {
	if (value === null || value === void 0 || value === "") return null;
	const raw = String(value).trim();
	const match = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
	if (match) return `${match[1]}-${match[2]}-${match[3]}`;
	const parsed = new Date(raw);
	if (Number.isNaN(parsed.getTime())) return null;
	return parsed.toISOString().slice(0, 10);
}
function isComboVisibleOnDate(combo, referenceDate = /* @__PURE__ */ new Date()) {
	const today = dateKey(referenceDate.toISOString().slice(0, 10)) ?? referenceDate.toISOString().slice(0, 10);
	const from = dateKey(combo?.date_valid_from);
	const to = dateKey(combo?.date_valid_to);
	if (from && from > today) return false;
	if (to && to < today) return false;
	return true;
}
function isComboCurrentlyValid(combo, referenceDate = /* @__PURE__ */ new Date()) {
	if (!combo) return false;
	if (!isComboStatusActive(combo.status)) return false;
	return isComboVisibleOnDate(combo, referenceDate);
}
//#endregion
export { normalizeComboStatus as i, isComboStatusActive as n, isComboVisibleOnDate as r, isComboCurrentlyValid as t };
