import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-BvGaYObg.mjs";
import { n as useAuth } from "./auth-xpKw26Cp.mjs";
import { _ as Link, v as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { S as Plus, T as Minus, c as Trash2, g as ShoppingBag } from "../_libs/lucide-react.mjs";
import { n as PLACEHOLDER_IMAGE } from "./product-storage-CXW7wtOG.mjs";
import { n as formatINR } from "./format-S14ZKO36.mjs";
import { C as useUpdateCartQty, E as validateRiceRule, T as validateLargeOilRule, b as useRemoveCartItem, c as getCartRestrictionForProduct, d as isRiceProductByClassification, h as useCart, n as Header, s as getCartOrderSummary, t as Footer } from "./Footer-O0HZQW-f.mjs";
import { t as getCartItemAvailabilityState } from "./product-availability-DDKmn3HG.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cart-prtXc5C2.js
var import_jsx_runtime = require_jsx_runtime();
function isCartItemAvailable(item) {
	return getCartItemAvailabilityState(item).isAvailable;
}
function CartPage() {
	const { user } = useAuth();
	const navigate = useNavigate();
	const { data: cart } = useCart(user?.id);
	const upd = useUpdateCartQty(user?.id);
	const del = useRemoveCartItem(user?.id);
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "container mx-auto px-4 py-20 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl font-bold",
						children: "Please sign in to view your cart."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-muted-foreground",
						children: "You need an account to manage your cart."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						className: "mt-6 rounded-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/auth",
							search: { redirect: "/cart" },
							children: "Sign in"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
	const items = cart ?? [];
	const fetchErrors = items.filter((item) => item.variant_fetch_error === true);
	const unavailableItems = items.filter((item) => item.variant_missing === true || item.variant_fetch_error === true || !isCartItemAvailable(item));
	const summary = getCartOrderSummary(items);
	const subtotal = summary.subtotal;
	const deliveryFee = summary.deliveryFee;
	const total = summary.total;
	const riceRule = validateRiceRule(items);
	const oilRule = validateLargeOilRule(items);
	const handleCheckoutClick = () => {
		if (!user) {
			toast.info("Please sign in or log in to place your order.");
			navigate({
				to: "/auth",
				search: { redirect: "/checkout" }
			});
			return;
		}
		navigate({ to: "/checkout" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "container mx-auto px-4 py-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mb-6 text-2xl font-bold md:text-3xl",
						children: "Your Cart"
					}),
					unavailableItems.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-4 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive",
						children: fetchErrors.length > 0 ? "We couldn’t verify some items in your cart right now. Please try again." : "Some items in your cart are no longer available. Please review your cart."
					}),
					items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border bg-card p-16 text-center shadow-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "mx-auto mb-4 h-12 w-12 text-muted-foreground" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg font-semibold",
								children: "Your cart is empty"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: "Add fresh groceries to get started."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								className: "mt-6 rounded-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/",
									children: "Continue shopping"
								})
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-6 lg:grid-cols-[1fr_360px]",
						children: [
							summary.hasCombo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "lg:col-span-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800",
								children: "🎉 నేటి కాంబోతో ఉచిత డెలివరీ"
							}),
							!riceRule.allowed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "lg:col-span-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900 whitespace-pre-line",
								children: "ఒక్క కార్ట్‌కు ఒక రైస్ బ్యాగ్ మాత్రమే అనుమతించబడుతుంది."
							}),
							!oilRule.allowed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "lg:col-span-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900 whitespace-pre-line",
								children: "ఒక్క కార్ట్‌కు ఒక 15L / 15Kg ఆయిల్ మాత్రమే అనుమతించబడుతుంది."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: items.map((i) => {
									const isComboItem = Boolean(i.combo_id);
									isRiceProductByClassification(i.products ?? i);
									const displayName = i.combo_snapshot?.name ?? i.products?.name ?? "Combo";
									const displayBrand = i.combo_snapshot ? "Combo" : i.products?.brand ?? "";
									const displayImage = i.variant_image_url || i.products?.image_url || i.combo_snapshot?.image_url || "/assets/images/product-placeholder.png";
									const displayUnit = i.variant_unit ?? i.products?.weight ?? i.products?.unit ?? (isComboItem ? "combo" : "");
									const displayPrice = Number(i.variant_price ?? i.products?.price ?? i.combo_snapshot?.offer_price ?? i.combo_snapshot?.price ?? 0);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-3 rounded-xl border bg-card p-3 shadow-card",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: displayImage,
												alt: displayName,
												loading: "lazy",
												decoding: "async",
												className: "h-24 w-24 rounded-lg object-cover",
												onError: (e) => {
													e.currentTarget.src = PLACEHOLDER_IMAGE;
												}
											}),
											!isCartItemAvailable(i) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "absolute left-2 top-2 rounded-full bg-destructive px-2 py-1 text-[10px] font-semibold text-white",
												children: "Out of stock"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-1 flex-col",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-xs font-medium uppercase text-muted-foreground",
														children: displayBrand
													}),
													isComboItem ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-semibold leading-tight hover:text-primary",
														children: displayName
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
														to: "/product/$slug",
														params: { slug: i.products?.slug ?? "" },
														className: "font-semibold leading-tight hover:text-primary",
														children: displayName
													}),
													i.variant_name && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-sm text-muted-foreground",
														children: i.variant_name
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-xs text-muted-foreground",
														children: displayUnit
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "mt-auto flex items-end justify-between",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-lg font-bold",
															children: formatINR(displayPrice * i.quantity)
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-1 rounded-full border bg-secondary p-0.5",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																	size: "icon",
																	variant: "ghost",
																	className: "h-8 w-8 rounded-full",
																	disabled: !isCartItemAvailable(i),
																	onClick: () => upd.mutate({
																		id: i.id,
																		quantity: i.quantity - 1
																	}),
																	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "h-3.5 w-3.5" })
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "min-w-6 text-center text-sm font-bold",
																	children: i.quantity
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																	size: "icon",
																	variant: "ghost",
																	className: "h-8 w-8 rounded-full",
																	disabled: !isCartItemAvailable(i) || i.quantity >= (i.variant_max_qty ?? i.products?.max_qty ?? 20),
																	onClick: () => {
																		const nextRestriction = getCartRestrictionForProduct(i.products ?? i, i.variant ?? null, items, Number(i.quantity ?? 0) + 1);
																		if (nextRestriction) {
																			toast.error(nextRestriction);
																			return;
																		}
																		upd.mutate({
																			id: i.id,
																			quantity: i.quantity + 1
																		});
																	},
																	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" })
																})
															]
														})]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "icon",
												variant: "ghost",
												className: "h-8 w-8 text-muted-foreground hover:text-destructive",
												onClick: () => del.mutate(i.id),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
											})
										]
									}, i.id);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
								className: "lg:sticky lg:top-24 lg:self-start",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border bg-card p-5 shadow-card",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mb-4 text-lg font-bold",
											children: "Order Summary"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2 text-sm",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex justify-between",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-muted-foreground",
														children: "Subtotal"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-medium",
														children: formatINR(subtotal)
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex justify-between",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-muted-foreground",
														children: "Delivery fee"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-medium",
														children: deliveryFee === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-success",
															children: "FREE"
														}) : formatINR(deliveryFee)
													})]
												}),
												summary.hasCombo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "rounded-md bg-emerald-50 p-2 text-xs font-medium text-emerald-800",
													children: "నేటి కాంబోతో ఉచిత డెలివరీ"
												}),
												!summary.hasCombo && subtotal > 0 && subtotal < 499 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-md bg-accent/10 p-2 text-xs text-accent-foreground/80",
													children: [
														"Add ",
														formatINR(499 - subtotal),
														" more for free delivery"
													]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-4 border-t" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between text-lg font-bold",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatINR(total) })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "lg",
											className: "mt-4 w-full rounded-full",
											disabled: unavailableItems.length > 0,
											onClick: handleCheckoutClick,
											children: "Proceed to Checkout"
										})
									]
								})
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { CartPage as component };
