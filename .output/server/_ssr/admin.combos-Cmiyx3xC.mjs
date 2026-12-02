import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-BvGaYObg.mjs";
import { a as supabase } from "./client-CgxpJSBq.mjs";
import { t as Input } from "./input-Ceah8uUG.mjs";
import { t as Label } from "./label-CWAXRbd-.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { o as uploadImageToBucket } from "./product-storage-CXW7wtOG.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.combos-Cmiyx3xC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminCombos() {
	const qc = useQueryClient();
	const { data: combos } = useQuery({
		queryKey: ["admin-combos"],
		queryFn: async () => {
			const { data, error } = await supabase.from("combos").select("*").order("date_valid_from", { ascending: false });
			if (error) throw error;
			return data;
		}
	});
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [productQuery, setProductQuery] = (0, import_react.useState)("");
	const [productSearchResults, setProductSearchResults] = (0, import_react.useState)([]);
	const [productSearchVisible, setProductSearchVisible] = (0, import_react.useState)(false);
	const [showAddVegetableForm, setShowAddVegetableForm] = (0, import_react.useState)(false);
	const [selectedCandidate, setSelectedCandidate] = (0, import_react.useState)(null);
	const [editingItemId, setEditingItemId] = (0, import_react.useState)(null);
	const [editingItemDraft, setEditingItemDraft] = (0, import_react.useState)(null);
	const [previewOpen, setPreviewOpen] = (0, import_react.useState)(false);
	const searchTimerRef = (0, import_react.useRef)(null);
	const fileInputRef = (0, import_react.useRef)(null);
	const getImageUrl = (value) => value || "/assets/images/product-placeholder.png";
	const removeComboItem = (index) => {
		const next = (editing.combo_items || []).slice();
		next.splice(index, 1);
		if (editingItemId && next.length === 0) {
			setEditingItemId(null);
			setEditingItemDraft(null);
		}
		setEditing({
			...editing,
			combo_items: next
		});
	};
	const loadComboDetails = async (comboId) => {
		const { data: full, error } = await supabase.from("combos").select("*, combo_items(*)").eq("id", comboId).maybeSingle();
		if (!full) return null;
		const items = full.combo_items || [];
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
		full.combo_items = items.map((it, idx) => ({
			...it,
			product: products.find((p) => p.id === it.product_id) || null,
			product_name: (products.find((p) => p.id === it.product_id) || {}).name,
			variant: variants.find((v) => v.id === it.variant_id) || null,
			variant_options: [],
			sort_order: it.sort_order ?? idx
		}));
		const uniqueProductIds = Array.from(new Set(productIds));
		if (uniqueProductIds.length > 0) {
			const { data: allVariants } = await supabase.from("product_variants").select("*").in("product_id", uniqueProductIds).order("sort_order");
			const grouped = {};
			(allVariants || []).forEach((v) => {
				grouped[v.product_id] = grouped[v.product_id] || [];
				grouped[v.product_id].push(v);
			});
			full.combo_items = full.combo_items.map((it) => ({
				...it,
				variant_options: grouped[it.product_id] || []
			}));
		}
		return full;
	};
	const save = useMutation({
		mutationFn: async (payload) => {
			return await (await import("./comboAdmin.functions--7zfHH3G.mjs")).upsertCombo({ data: payload });
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["admin-combos"] });
			toast.success("Combo saved");
		},
		onError: (err) => {
			console.error("Save error", err);
			toast.error(err?.message || "Failed to save combo");
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600",
				children: "Catalog"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-1 text-2xl font-bold text-slate-900",
				children: "Daily Vegetable Combos"
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => setEditing({}),
				children: "New Combo"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3",
					children: combos?.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-lg border bg-card p-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-bold",
								children: c.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-sm text-muted-foreground",
								children: [
									"Price: ₹",
									c.price,
									" • Status: ",
									c.status
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									onClick: async () => {
										const full = await loadComboDetails(c.id);
										setEditing(full || c);
									},
									children: "Edit"
								})
							})]
						})
					}, c.id))
				}),
				editing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 rounded-xl border bg-white p-4 shadow-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-4 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-600",
								children: "Combo"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xl font-bold text-slate-900",
								children: editing.id ? "Update existing combo" : "Create new combo"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								onClick: () => setEditing(null),
								children: "Back to list"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 xl:grid-cols-[1.5fr_0.9fr]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "rounded-lg border bg-slate-50 p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mb-3 flex items-center justify-between",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-base font-semibold text-slate-900",
											children: "Combo Information"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-3 md:grid-cols-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "md:col-span-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Combo Name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													value: editing.name || "",
													onChange: (e) => setEditing({
														...editing,
														name: e.target.value
													}),
													className: "mt-1"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Regular Price" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "number",
												value: editing.price || 0,
												onChange: (e) => setEditing({
													...editing,
													price: Number(e.target.value)
												}),
												className: "mt-1"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Offer Price" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "number",
												value: editing.offer_price || "",
												onChange: (e) => setEditing({
													...editing,
													offer_price: e.target.value ? Number(e.target.value) : null
												}),
												className: "mt-1"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Status" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												value: editing.status || "inactive",
												onChange: (e) => setEditing({
													...editing,
													status: e.target.value
												}),
												className: "mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "inactive",
													children: "inactive"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "active",
													children: "active"
												})]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Valid From" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "date",
												value: editing.date_valid_from || "",
												onChange: (e) => setEditing({
													...editing,
													date_valid_from: e.target.value || null
												}),
												className: "mt-1"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Valid To" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "date",
												value: editing.date_valid_to || "",
												onChange: (e) => setEditing({
													...editing,
													date_valid_to: e.target.value || null
												}),
												className: "mt-1"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "md:col-span-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Combo Image" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mt-2 rounded-lg border border-dashed bg-white p-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-col items-center justify-center gap-3 sm:flex-row sm:justify-start",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "flex h-20 w-20 items-center justify-center overflow-hidden rounded-lg border bg-slate-100",
															children: editing.image_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																src: editing.image_url,
																alt: editing.name || "Combo image",
																className: "h-full w-full object-cover"
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-xs text-slate-500",
																children: "No image"
															})
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex flex-wrap items-center gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																type: "button",
																variant: "outline",
																onClick: () => fileInputRef.current?.click(),
																children: editing.image_url ? "Upload Image" : "Upload Image"
															}), editing.image_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																type: "button",
																variant: "ghost",
																onClick: () => setEditing({
																	...editing,
																	image_url: ""
																}),
																className: "text-red-600 hover:text-red-700",
																children: "Remove Image"
															})]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														ref: fileInputRef,
														type: "file",
														accept: "image/*",
														className: "hidden",
														onChange: async (e) => {
															const f = e.target.files?.[0];
															if (!f) return;
															try {
																const compressed = await uploadImageToBucket(f, "combos", editing.name || "combo", "poster");
																setEditing({
																	...editing,
																	image_url: compressed
																});
																toast?.success?.("Image uploaded");
															} catch (err) {
																console.error("Upload failed", err);
																toast?.error?.("Image upload failed");
															} finally {
																e.target.value = "";
															}
														}
													})]
												})]
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "rounded-lg border bg-slate-50 p-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mb-3 flex items-center justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-base font-semibold text-slate-900",
												children: "Vegetables in this Combo"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-800",
												children: [(editing.combo_items || []).length, " vegetables"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "space-y-2",
											children: (editing.combo_items || []).map((it, idx) => {
												const isEditing = editingItemId === (it.id || `${it.product_id}-${idx}`);
												const current = isEditing ? editingItemDraft : it;
												const productName = current?.product_name || current?.product?.name || current?.product_id || "Vegetable";
												const unitLabel = current?.unit_label || current?.variant?.unit || current?.product?.unit || "1 kg";
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "rounded-lg border bg-white p-3",
													children: !isEditing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between gap-3",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex min-w-0 items-center gap-3",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																src: getImageUrl(current?.product?.image_url || current?.image_url),
																alt: productName,
																className: "h-12 w-12 rounded-md object-cover"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "min-w-0",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "truncate font-medium text-slate-900",
																	children: productName
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "text-sm text-slate-600",
																	children: [
																		unitLabel,
																		" × ",
																		current?.quantity ?? 1
																	]
																})]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex shrink-0 gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																variant: "outline",
																size: "sm",
																onClick: () => {
																	setEditingItemId(it.id || `${it.product_id}-${idx}`);
																	setEditingItemDraft({
																		...it,
																		quantity: it.quantity ?? 1
																	});
																},
																children: "Edit"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																variant: "destructive",
																size: "sm",
																onClick: () => removeComboItem(idx),
																children: "Remove"
															})]
														})]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-3",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center gap-3",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																	src: getImageUrl(current?.product?.image_url || current?.image_url),
																	alt: productName,
																	className: "h-12 w-12 rounded-md object-cover"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "font-medium text-slate-900",
																	children: productName
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "grid gap-3 md:grid-cols-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Variant / Unit" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
																	value: current?.variant_id || "manual",
																	onChange: (e) => {
																		const variantId = e.target.value;
																		const selectedVariant = (current?.variant_options || []).find((v) => v.id === variantId);
																		const next = {
																			...current,
																			variant_id: variantId === "manual" ? null : variantId,
																			unit_label: selectedVariant?.unit || selectedVariant?.name || current?.unit_label || "1 kg"
																		};
																		setEditingItemDraft(next);
																	},
																	className: "mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																		value: "manual",
																		children: "Manual unit"
																	}), (current?.variant_options || []).map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																		value: v.id,
																		children: v.name || v.unit || "Variant"
																	}, v.id))]
																})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Quantity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																	type: "number",
																	min: 1,
																	value: current?.quantity ?? 1,
																	onChange: (e) => setEditingItemDraft({
																		...current,
																		quantity: Number(e.target.value) || 1
																	}),
																	className: "mt-1"
																})] })]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "flex flex-wrap gap-2",
																children: [
																	"250 g",
																	"500 g",
																	"1 kg",
																	"1 bunch",
																	"piece"
																].map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																	type: "button",
																	variant: current?.unit_label === preset ? "default" : "outline",
																	size: "sm",
																	onClick: () => setEditingItemDraft({
																		...current,
																		unit_label: preset
																	}),
																	children: preset
																}, preset))
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex justify-end gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																	variant: "outline",
																	size: "sm",
																	onClick: () => {
																		setEditingItemId(null);
																		setEditingItemDraft(null);
																	},
																	children: "Cancel"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																	size: "sm",
																	onClick: () => {
																		const next = (editing.combo_items || []).slice();
																		next[idx] = {
																			...next[idx],
																			...editingItemDraft,
																			quantity: editingItemDraft.quantity || 1,
																			unit_label: editingItemDraft.unit_label || "1 kg"
																		};
																		setEditing({
																			...editing,
																			combo_items: next
																		});
																		setEditingItemId(null);
																		setEditingItemDraft(null);
																	},
																	children: "Save"
																})]
															})
														]
													})
												}, it.id || `${it.product_id}-${idx}`);
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-4",
											children: !showAddVegetableForm ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "outline",
												onClick: () => setShowAddVegetableForm(true),
												className: "w-full justify-center border-dashed",
												children: "+ Add Vegetable"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-lg border border-dashed bg-white p-3",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "mb-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Search vegetable" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
															placeholder: "Search vegetable",
															value: productQuery,
															onFocus: () => setProductSearchVisible(true),
															onChange: (e) => {
																const q = e.target.value;
																setProductQuery(q);
																if (searchTimerRef.current) window.clearTimeout(searchTimerRef.current);
																if (q.length < 2) {
																	setProductSearchResults([]);
																	return;
																}
																searchTimerRef.current = window.setTimeout(async () => {
																	const { data } = await supabase.from("products").select("id,name,image_url,unit").ilike("name", `%${q}%`).limit(12).order("name");
																	setProductSearchResults(data || []);
																}, 250);
															},
															className: "mt-1"
														})]
													}),
													productSearchVisible && productSearchResults.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "mb-3 max-h-52 overflow-auto rounded border bg-slate-50 p-2",
														children: productSearchResults.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															className: "flex w-full items-center justify-between gap-2 rounded p-2 text-left hover:bg-white",
															onClick: async () => {
																const { data: variants } = await supabase.from("product_variants").select("*").eq("product_id", p.id).order("sort_order");
																const candidate = {
																	product_id: p.id,
																	product: p,
																	product_name: p.name,
																	variant_id: variants && variants.length > 0 ? variants[0].id : null,
																	unit_label: variants && variants.length > 0 ? variants[0].unit || variants[0].name : p.unit,
																	quantity: 1,
																	variant_options: variants || []
																};
																setSelectedCandidate(candidate);
																setProductSearchVisible(false);
																setProductQuery(p.name);
															},
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center gap-3",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																	src: p.image_url || "/assets/images/product-placeholder.png",
																	alt: p.name,
																	className: "h-9 w-9 rounded object-cover"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "font-medium text-slate-900",
																	children: p.name
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "text-xs text-slate-500",
																	children: p.unit
																})] })]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-xs text-emerald-700",
																children: "Select"
															})]
														}, p.id))
													}),
													selectedCandidate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "rounded border bg-slate-50 p-3",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "mb-3 flex items-center gap-3",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																	src: getImageUrl(selectedCandidate.product?.image_url),
																	alt: selectedCandidate.product_name,
																	className: "h-12 w-12 rounded object-cover"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "font-medium text-slate-900",
																	children: selectedCandidate.product_name
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "text-sm text-slate-500",
																	children: selectedCandidate.product?.unit || "Vegetable"
																})] })]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "grid gap-3 md:grid-cols-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Variant / Unit" }), selectedCandidate.variant_options && selectedCandidate.variant_options.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
																	value: selectedCandidate.variant_id || "manual",
																	onChange: (e) => setSelectedCandidate({
																		...selectedCandidate,
																		variant_id: e.target.value === "manual" ? null : e.target.value
																	}),
																	className: "mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																		value: "manual",
																		children: "Manual unit"
																	}), selectedCandidate.variant_options.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																		value: v.id,
																		children: v.name || v.unit || "Variant"
																	}, v.id))]
																}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "mt-1 text-sm text-slate-500",
																	children: "No variant options"
																})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Quantity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																	type: "number",
																	min: 1,
																	value: selectedCandidate.quantity || 1,
																	onChange: (e) => setSelectedCandidate({
																		...selectedCandidate,
																		quantity: Number(e.target.value) || 1
																	}),
																	className: "mt-1"
																})] })]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "mt-3",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Preset" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "mt-2 flex flex-wrap gap-2",
																	children: [
																		"250 g",
																		"500 g",
																		"1 kg",
																		"1 bunch",
																		"piece"
																	].map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																		type: "button",
																		variant: selectedCandidate.unit_label === preset ? "default" : "outline",
																		size: "sm",
																		onClick: () => setSelectedCandidate({
																			...selectedCandidate,
																			unit_label: preset
																		}),
																		children: preset
																	}, preset))
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "mt-4 flex justify-end gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																	type: "button",
																	variant: "outline",
																	size: "sm",
																	onClick: () => {
																		setSelectedCandidate(null);
																		setProductQuery("");
																	},
																	children: "Cancel"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																	type: "button",
																	size: "sm",
																	onClick: () => {
																		const next = editing.combo_items ? editing.combo_items.slice() : [];
																		if (next.find((x) => x.product_id === selectedCandidate.product_id && (x.variant_id || null) === (selectedCandidate.variant_id || null))) {
																			toast.error("This product/variant is already added");
																			return;
																		}
																		next.push({
																			product_id: selectedCandidate.product_id,
																			product: selectedCandidate.product,
																			product_name: selectedCandidate.product_name,
																			variant_id: selectedCandidate.variant_id || null,
																			unit_label: selectedCandidate.unit_label || selectedCandidate.product?.unit || "1 kg",
																			quantity: selectedCandidate.quantity || 1,
																			sort_order: next.length,
																			variant_options: selectedCandidate.variant_options || []
																		});
																		setEditing({
																			...editing,
																			combo_items: next
																		});
																		setSelectedCandidate(null);
																		setProductQuery("");
																		setShowAddVegetableForm(false);
																	},
																	children: "Add Vegetable"
																})]
															})
														]
													})
												]
											})
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
								className: "space-y-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "rounded-lg border bg-slate-50 p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base font-semibold text-slate-900",
										children: "Combo Summary"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 space-y-2 text-sm text-slate-700",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex items-center justify-between",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [(editing.combo_items || []).length, " vegetables"] })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Regular Price" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-medium",
													children: ["₹", Number(editing.price || 0)]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Offer Price" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-medium",
													children: ["₹", Number(editing.offer_price || 0)]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Status" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-medium capitalize",
													children: editing.status || "inactive"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Valid" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-medium",
													children: [
														editing.date_valid_from || "—",
														" to ",
														editing.date_valid_to || "—"
													]
												})]
											})
										]
									})]
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex flex-wrap justify-end gap-2 border-t pt-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									onClick: () => setEditing(null),
									children: "Cancel"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									onClick: () => setPreviewOpen(true),
									children: "Preview"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: async () => {
										await save.mutateAsync(editing);
										setEditing(null);
									},
									children: editing.id ? "Update Combo" : "Update Combo"
								})
							]
						})
					]
				}),
				previewOpen && editing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-h-[90vh] w-full max-w-2xl overflow-auto rounded-2xl bg-white p-6 shadow-xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-4 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600",
								children: "Today's Combo"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-2xl font-bold text-slate-900",
								children: editing.name || "Combo"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "sm",
								onClick: () => setPreviewOpen(false),
								children: "Close"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-4",
							children: [
								editing.image_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: editing.image_url,
									alt: editing.name || "Combo preview",
									className: "h-48 w-full rounded-lg object-cover"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-sm text-slate-600",
									children: [(editing.combo_items || []).length, " vegetables included"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2",
									children: (editing.combo_items || []).map((it, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-3 rounded border p-2 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: it.product_name || it.product?.name || "Vegetable" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: it.unit_label || it.product?.unit || "1 kg" })]
									}, it.id || `${it.product_id}-${idx}`))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 rounded-md bg-slate-50 p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-sm text-slate-600",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Regular Price" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["₹", Number(editing.price || 0)] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-2 flex items-center justify-between text-base font-semibold text-slate-900",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Combo Price" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["₹", Number(editing.offer_price || editing.price || 0)] })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									className: "w-full bg-emerald-600 text-white hover:bg-emerald-700",
									children: "కాంబోలో చేర్చండి"
								})
							]
						})]
					})
				})
			]
		})]
	});
}
//#endregion
export { AdminCombos as component };
