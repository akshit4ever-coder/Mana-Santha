import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-BvGaYObg.mjs";
import { n as useAuth } from "./auth-xpKw26Cp.mjs";
import { h as ShoppingCart } from "../_libs/lucide-react.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as Header, o as getActiveCombo, p as useAddComboToCart, t as Footer } from "./Footer-O0HZQW-f.mjs";
import { t as getComboItemDisplayMeta } from "./combo-item-display-rnerdD7R.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/daily-combo-GQxZ5cgB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function DailyComboPage() {
	const { user } = useAuth();
	const { data: combo, isLoading } = useQuery({
		queryKey: ["active-combo-page"],
		queryFn: async () => await getActiveCombo()
	});
	const addCombo = useAddComboToCart(user?.id);
	const [addedToCart, setAddedToCart] = (0, import_react.useState)(false);
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-[#faf9f5] text-[#17251b]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "container mx-auto px-4 py-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-2xl border border-[#dfead8] bg-white p-8 text-center text-[#173522]",
					children: "నేటి కాంబో లోడ్ అవుతోంది…"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
	if (!combo) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-[#faf9f5] text-[#17251b]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "container mx-auto px-4 py-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-dashed border-[#dfead8] bg-[#f5faf5] p-8 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl font-black text-[#173522]",
						children: "నేటి కాంబో"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-[#5c695f]",
						children: "ప్రస్తుతం ఏ కాంబో అందుబాటులో లేదు."
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
	const price = combo.offer_price ? `₹${combo.offer_price}` : `₹${combo.price}`;
	const mrp = combo.offer_price ? `₹${combo.price}` : null;
	const savings = combo.offer_price ? Math.max(0, Number(combo.price ?? 0) - Number(combo.offer_price ?? 0)) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-[#faf9f5] text-[#17251b]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "container mx-auto px-4 py-6 md:py-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-[30px] border border-[#dfead8] bg-[#f5faf4] p-4 shadow-[0_20px_40px_rgba(16,185,129,0.08)] md:p-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-4 flex items-center justify-between gap-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 rounded-full bg-[#176B3A] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block h-2 w-2 rounded-full bg-white/90" }), "నేటి కాంబో"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-6 lg:grid-cols-[1.1fr_1.4fr] lg:items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-hidden rounded-[26px] border border-[#dfead8] bg-white p-2 shadow-sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: combo.image_url || "/src/assets/combos/daily_combo_poster.png",
								alt: combo.name,
								className: "aspect-[4/3] w-full rounded-[18px] object-cover"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-2 inline-flex items-center rounded-full bg-[#ecfdf5] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#176B3A]",
									children: "పరిమిత ఆఫర్"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-3xl font-black text-[#114e2a] md:text-5xl",
									children: combo.name
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-end gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-4xl font-black text-[#176B3A] md:text-5xl",
											children: price
										}),
										mrp && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xl font-medium text-[#697669] line-through",
											children: mrp
										}),
										savings > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "rounded-full bg-[#fff3cd] px-2.5 py-1 text-xs font-bold text-[#b45309]",
											children: [savings, " తగ్గింపు"]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-2xl border border-[#dfead8] bg-white px-4 py-3 text-base font-medium text-[#24452f]",
									children: combo.description || "ఈరోజు ప్రత్యేక ఆఫర్"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-col gap-3 sm:flex-row",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										onClick: () => {
											addCombo.mutate({
												comboId: combo.id,
												quantity: 1
											}, { onSuccess: () => setAddedToCart(true) });
										},
										className: "flex-1 rounded-full bg-[#176B3A] px-6 py-3 text-base font-bold text-white shadow-sm hover:bg-[#145a32]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "h-4 w-4" }), addedToCart ? "కార్ట్‌లో జోడించబడింది" : "కార్ట్‌కు జోడించండి"]
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border border-[#dfead8] bg-white p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mb-3 text-lg font-bold text-[#173522]",
										children: "కలిపిన వస్తువులు"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-2",
										children: combo.combo_items?.map((item, index) => {
											const meta = getComboItemDisplayMeta(item);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-4 rounded-xl border border-[#edf3ea] bg-[#f8fbf7] px-3 py-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-medium text-[#173522]",
													children: meta.productName
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-sm font-medium text-[#56665d]",
													children: meta.quantityLabel
												})]
											}, item.id || `${combo.id}-${index}`);
										})
									})]
								})
							]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	}) });
}
//#endregion
export { DailyComboPage as component };
