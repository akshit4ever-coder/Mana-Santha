import { o as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-BvGaYObg.mjs";
import { a as supabase } from "./client-CgxpJSBq.mjs";
import { n as useAuth } from "./auth-xpKw26Cp.mjs";
import { _ as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { A as LoaderCircle, w as Package } from "../_libs/lucide-react.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-n44z35uC.mjs";
import { t as Badge } from "./badge-Dw1JS-RI.mjs";
import { i as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { n as PLACEHOLDER_IMAGE } from "./product-storage-CXW7wtOG.mjs";
import { n as formatINR } from "./format-S14ZKO36.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-CcPthqrS.mjs";
import { _ as useOrders, n as Header, t as Footer } from "./Footer-O0HZQW-f.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/orders-D5v5JYOZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
var statusColor = {
	pending: "bg-yellow-500/15 text-yellow-700",
	confirmed: "bg-blue-500/15 text-blue-700",
	packed: "bg-purple-500/15 text-purple-700",
	out_for_delivery: "bg-orange-500/15 text-orange-700",
	delivered: "bg-green-500/15 text-green-700",
	cancelled: "bg-red-500/15 text-red-700",
	refunded: "bg-gray-500/15 text-gray-700"
};
function formatDisplayDate(value) {
	if (!value) return "—";
	return new Date(value).toLocaleString("en-IN", {
		dateStyle: "medium",
		timeStyle: "short"
	});
}
function getOrderTotalQuantity(items = []) {
	return (items || []).reduce((sum, item) => sum + Number(item?.quantity || 0), 0);
}
function getOrderItemSizeLabel(item) {
	const sizePieces = [
		item?.variant_name,
		item?.unit,
		item?.variant_unit,
		item?.weight,
		item?.size
	].filter(Boolean);
	if (sizePieces.length === 0) return "";
	return sizePieces[0];
}
function OrdersPage() {
	const { user } = useAuth();
	const qc = useQueryClient();
	const { data: orders } = useOrders(user?.id);
	const [cancelTarget, setCancelTarget] = (0, import_react.useState)(null);
	const [selectedBill, setSelectedBill] = (0, import_react.useState)(null);
	const [cancelReason, setCancelReason] = (0, import_react.useState)("");
	const [cancelNote, setCancelNote] = (0, import_react.useState)("");
	const [isCancelling, setIsCancelling] = (0, import_react.useState)(false);
	const billOrder = (0, import_react.useMemo)(() => {
		if (!selectedBill) return null;
		const lineItems = Array.isArray(selectedBill.order_items) ? selectedBill.order_items : [];
		const subtotal = lineItems.reduce((sum, item) => sum + Number(item.subtotal || item.price * item.quantity || 0), 0);
		const deliveryFee = Number(selectedBill.delivery_fee || 0);
		const discount = Number(selectedBill.discount || 0);
		const grandTotal = Number(selectedBill.total || subtotal + deliveryFee - discount);
		return {
			...selectedBill,
			lineItems,
			subtotal,
			deliveryFee,
			discount,
			grandTotal
		};
	}, [selectedBill]);
	const handlePrintBill = () => {
		const invoiceNode = document.querySelector(".bill-print");
		if (!invoiceNode) {
			window.print();
			return;
		}
		const printRoot = document.createElement("div");
		printRoot.id = "mana-santha-bill-print-root";
		printRoot.innerHTML = invoiceNode.outerHTML;
		const existingRoot = document.getElementById("mana-santha-bill-print-root");
		if (existingRoot) existingRoot.remove();
		document.body.appendChild(printRoot);
		const removePrintRoot = () => {
			const root = document.getElementById("mana-santha-bill-print-root");
			if (root) root.remove();
			document.body.style.padding = "";
		};
		document.body.style.padding = "0";
		const style = document.createElement("style");
		style.textContent = `
      @media print {
        @page { size: A4 portrait; margin: 10mm 8mm; }
        html, body {
          margin: 0 !important;
          padding: 0 !important;
          background: #fff !important;
          height: auto !important;
          overflow: visible !important;
        }
        body > *:not(#mana-santha-bill-print-root) {
          display: none !important;
        }
        #mana-santha-bill-print-root {
          display: block !important;
          width: 100% !important;
          max-width: 100% !important;
          margin: 0 !important;
          padding: 0 !important;
          background: #fff !important;
          box-shadow: none !important;
          overflow: visible !important;
          page-break-inside: avoid;
          break-inside: avoid;
        }
        #mana-santha-bill-print-root .bill-print {
          width: 100% !important;
          max-width: 100% !important;
          margin: 0 !important;
          border: 1px solid #e5e7eb !important;
          box-shadow: none !important;
          overflow: visible !important;
          page-break-inside: avoid;
          break-inside: avoid;
        }
        .no-print { display: none !important; }
      }
    `;
		document.head.appendChild(style);
		window.addEventListener("afterprint", removePrintRoot, { once: true });
		window.setTimeout(() => window.print(), 50);
	};
	const handleCancelOrder = async () => {
		if (!user || !cancelTarget) return;
		const reason = cancelReason || "Changed my mind";
		const detailedReason = cancelNote.trim() ? `${reason} — ${cancelNote.trim()}` : reason;
		setIsCancelling(true);
		try {
			let updatePayload = {
				status: "cancelled",
				updated_at: (/* @__PURE__ */ new Date()).toISOString()
			};
			try {
				const { error: updateError } = await supabase.from("orders").update({
					...updatePayload,
					cancellation_reason: detailedReason
				}).eq("id", cancelTarget.id);
				if (updateError) throw updateError;
			} catch (error) {
				const message = error?.message || "";
				if (!message.toLowerCase().includes("column") || !message.toLowerCase().includes("does not exist")) throw error;
				const { error: fallbackError } = await supabase.from("orders").update(updatePayload).eq("id", cancelTarget.id);
				if (fallbackError) throw fallbackError;
			}
			const payload = {
				orderNumber: cancelTarget.order_number || cancelTarget.id,
				customerName: cancelTarget.address_snapshot?.full_name || user?.user_metadata?.full_name || user.email || "Customer",
				customerPhone: cancelTarget.address_snapshot?.phone || user?.phone || "Not available",
				customerEmail: user.email || "",
				totalAmount: cancelTarget.total,
				cancellationReason: detailedReason,
				cancellationTime: (/* @__PURE__ */ new Date()).toISOString()
			};
			try {
				const { notifyOrderCancellation } = await import("./notifyOrder.functions-DVO9_LIi.mjs");
				await notifyOrderCancellation({ data: payload });
			} catch (emailError) {
				console.error("Cancellation email failed:", emailError);
			}
			qc.invalidateQueries({ queryKey: ["orders", user.id] });
			qc.invalidateQueries({ queryKey: ["admin-orders"] });
			toast.success("Order cancelled successfully.");
			setCancelTarget(null);
			setCancelReason("");
			setCancelNote("");
		} catch (error) {
			console.error("Cancel order failed:", error);
			toast.error(error.message || "Unable to cancel this order.");
		} finally {
			setIsCancelling(false);
		}
	};
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "py-20 text-center",
			children: [
				"Please ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/auth",
					className: "text-primary underline",
					children: "sign in"
				}),
				"."
			]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "container mx-auto px-4 py-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mb-6 text-2xl font-bold md:text-3xl",
					children: "My Orders"
				}), !orders || orders.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border bg-card p-16 text-center shadow-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "mx-auto mb-4 h-12 w-12 text-muted-foreground" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-lg font-semibold",
							children: "No orders yet"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "mt-4 inline-block text-primary underline",
							children: "Start shopping"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-4",
					children: orders.map((o) => {
						const isCancellable = ["pending", "processing"].includes(String(o.status || "").toLowerCase());
						const isCancelled = String(o.status || "").toLowerCase() === "cancelled";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border bg-card p-5 shadow-card",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-sm text-muted-foreground",
										children: ["Order #", o.order_number]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-muted-foreground",
										children: new Date(o.created_at).toLocaleString("en-IN")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-1 text-xs text-primary",
										children: ["Delivery by: ", o.delivery_date ? new Date(o.delivery_date).toLocaleDateString("en-IN", {
											day: "numeric",
											month: "short",
											year: "numeric"
										}) : "Today (same day)"]
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										className: statusColor[o.status] ?? "",
										children: (o.status || "pending").replace(/_/g, " ")
									}), isCancelled && o.cancellation_reason ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "outline",
										className: "border-red-200 bg-red-50 text-red-700",
										children: "Cancelled by Customer"
									}) : null]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 grid gap-3 sm:grid-cols-[1fr_auto]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-lg border bg-secondary/20 p-3 text-sm",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] uppercase tracking-wide text-muted-foreground",
													children: "Delivery to"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mt-1 font-medium",
													children: o.address_snapshot?.full_name || user.full_name || "Customer"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-muted-foreground",
													children: o.address_snapshot?.phone || user.phone || "Phone not available"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-muted-foreground",
													children: [
														o.address_snapshot?.line1,
														o.address_snapshot?.line2,
														o.address_snapshot?.city,
														o.address_snapshot?.state,
														o.address_snapshot?.pincode
													].filter(Boolean).join(", ") || "Address not available"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mt-2 text-xs font-medium text-primary",
													children: ["Delivery date: ", o.delivery_date ? new Date(o.delivery_date).toLocaleDateString("en-IN", {
														day: "numeric",
														month: "short",
														year: "numeric"
													}) : "Today (same day)"]
												})
											]
										}),
										isCancelled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-medium",
													children: "Cancellation reason"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: o.cancellation_reason || "Not provided" }),
												o.updated_at && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mt-1 text-xs",
													children: ["Cancelled on: ", new Date(o.updated_at).toLocaleString("en-IN")]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap gap-2",
											children: [
												o.order_items?.slice(0, 4).map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 rounded-lg border bg-secondary/40 px-2 py-1 text-xs",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: it.image_url || "/assets/images/product-placeholder.png",
														alt: it.name || "",
														className: "h-8 w-8 rounded object-cover",
														onError: (e) => {
															try {
																const img = e.currentTarget;
																if (img && img.src && !img.src.includes("/assets/images/product-placeholder.png")) {
																	img.onerror = null;
																	img.src = PLACEHOLDER_IMAGE;
																}
															} catch (_) {}
														}
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "line-clamp-1 max-w-40 font-medium",
															children: it.name
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-muted-foreground",
															children: getOrderItemSizeLabel(it) ? `${getOrderItemSizeLabel(it)} × ${it.quantity}` : `Qty ${it.quantity}`
														})]
													})]
												}, it.id)),
												o.order_items?.length > 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-lg bg-secondary px-2 py-1 text-xs",
													children: [
														"+",
														o.order_items.length - 4,
														" more"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "w-full text-[11px] text-muted-foreground",
													children: ["Total quantity: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-medium text-foreground",
														children: getOrderTotalQuantity(o.order_items)
													})]
												})
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-right",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-muted-foreground",
											children: "Total"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xl font-bold",
											children: formatINR(o.total)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-muted-foreground",
											children: [getOrderTotalQuantity(o.order_items), " qty"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-muted-foreground",
											children: o.payment_method === "cod" ? "Cash on Delivery" : "Paid online"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-3 flex flex-col gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "outline",
												size: "sm",
												onClick: () => setSelectedBill(o),
												children: "View Bill"
											}), isCancellable && !isCancelled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												variant: "destructive",
												size: "sm",
												onClick: () => setCancelTarget(o),
												disabled: isCancelling,
												children: [isCancelling && cancelTarget?.id === o.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : null, "Cancel Order"]
											})]
										})
									]
								})]
							})]
						}, o.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: !!selectedBill,
				onOpenChange: (open) => !open && setSelectedBill(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "max-h-[90vh] overflow-y-auto sm:max-w-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Order Bill" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: ["Proof of purchase for order #", billOrder?.order_number || selectedBill?.order_number || "—"] })] }), billOrder && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
                @media print {
                  @page {
                    size: A4 portrait;
                    margin: 10mm 8mm;
                  }

                  html, body {
                    height: auto !important;
                    overflow: visible !important;
                    background: #fff !important;
                  }

                  body * {
                    visibility: hidden;
                  }

                  .bill-print,
                  .bill-print * {
                    visibility: visible;
                  }

                  .bill-print {
                    position: static !important;
                    display: block !important;
                    width: 100% !important;
                    max-width: 100% !important;
                    min-height: auto !important;
                    height: auto !important;
                    margin: 0 !important;
                    padding: 0 !important;
                    border: 1px solid #e5e7eb !important;
                    box-shadow: none !important;
                    overflow: visible !important;
                    break-inside: avoid;
                    page-break-inside: avoid;
                    -webkit-print-color-adjust: exact;
                    print-color-adjust: exact;
                  }

                  .no-print,
                  [data-radix-portal],
                  .dialog-overlay,
                  [role="dialog"] > *:not(.bill-print) {
                    display: none !important;
                    visibility: hidden !important;
                  }
                }
              ` }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bill-print rounded-xl border bg-white p-4 shadow-sm sm:p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-3 border-b pb-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xl font-bold text-emerald-700 sm:text-2xl",
											children: "Mana Santa"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-muted-foreground sm:text-xs",
											children: "Fresh groceries & essentials"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-right text-[11px] sm:text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "font-semibold",
												children: ["Bill No: ", billOrder.order_number]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-muted-foreground",
												children: formatDisplayDate(billOrder.created_at)
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 grid gap-3 sm:grid-cols-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] uppercase tracking-wide text-muted-foreground sm:text-xs",
											children: "Customer"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-1 text-sm font-medium",
											children: billOrder.address_snapshot?.full_name || user?.user_metadata?.full_name || user?.email || "Customer"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] uppercase tracking-wide text-muted-foreground sm:text-xs",
											children: "Delivery address"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-1 text-xs text-muted-foreground sm:text-sm",
											children: [
												billOrder.address_snapshot?.line1,
												billOrder.address_snapshot?.line2,
												billOrder.address_snapshot?.city,
												billOrder.address_snapshot?.state,
												billOrder.address_snapshot?.pincode
											].filter(Boolean).join(", ") || "Address not available"
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 rounded-lg border bg-slate-50 p-2 text-[11px] sm:p-3 sm:text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: "Status"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium capitalize",
												children: String(billOrder.status || "pending").replace(/_/g, " ")
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2 flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: "Payment"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: billOrder.payment_method === "cod" ? "Cash on Delivery" : "Paid online"
											})]
										})]
									}),
									billOrder.status === "cancelled" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-[11px] text-red-700 sm:text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-semibold",
												children: "Cancellation"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-1",
												children: billOrder.cancellation_reason || "Order cancelled by customer."
											}),
											billOrder.updated_at && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-1 text-[10px]",
												children: ["Cancelled on: ", formatDisplayDate(billOrder.updated_at)]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-4 overflow-hidden rounded-lg border",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
											className: "w-full text-left text-[11px] sm:text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
												className: "bg-slate-100",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "px-2 py-2 font-medium sm:px-3",
														children: "Item"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "px-2 py-2 text-center font-medium sm:px-3",
														children: "Qty"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "px-2 py-2 text-right font-medium sm:px-3",
														children: "Price"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "px-2 py-2 text-right font-medium sm:px-3",
														children: "Total"
													})
												] })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: billOrder.lineItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "border-t",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "px-2 py-2 sm:px-3",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "font-medium",
															children: item.name
														}), getOrderItemSizeLabel(item) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-[10px] text-muted-foreground",
															children: getOrderItemSizeLabel(item)
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-2 py-2 text-center sm:px-3",
														children: item.quantity
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-2 py-2 text-right sm:px-3",
														children: formatINR(item.price)
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-2 py-2 text-right sm:px-3",
														children: formatINR(item.subtotal || Number(item.price || 0) * Number(item.quantity || 0))
													})
												]
											}, item.id || item.name)) })]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 ml-auto max-w-[220px] space-y-2 text-[11px] sm:max-w-xs sm:text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground",
													children: "Subtotal"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatINR(billOrder.subtotal) })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground",
													children: "Delivery"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatINR(billOrder.deliveryFee) })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground",
													children: "Discount"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["-", formatINR(billOrder.discount)] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-3 border-t pt-2 text-sm font-bold sm:text-base",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatINR(billOrder.grandTotal) })]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-4 border-t pt-3 text-[10px] text-muted-foreground sm:text-xs",
										children: "Thank you for shopping with Mana Santa. This bill is your proof of purchase."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "no-print flex justify-end gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									onClick: handlePrintBill,
									children: "Print Bill"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: () => setSelectedBill(null),
									children: "Close"
								})]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: !!cancelTarget,
				onOpenChange: (open) => !open && setCancelTarget(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "sm:max-w-md",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Cancel order" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Please choose a reason for cancelling this order. This will restore the stock and notify the admin." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-sm font-medium",
									children: "Reason"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: cancelReason,
									onValueChange: setCancelReason,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select a cancellation reason" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "Changed my mind",
											children: "Changed my mind"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "Ordered by mistake",
											children: "Ordered by mistake"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "Found better price elsewhere",
											children: "Found better price elsewhere"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "Need to postpone purchase",
											children: "Need to postpone purchase"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "Other",
											children: "Other"
										})
									] })]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-sm font-medium",
									children: "Additional details (optional)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									value: cancelNote,
									onChange: (e) => setCancelNote(e.target.value),
									placeholder: "Add any extra detail for the cancellation"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: () => setCancelTarget(null),
							disabled: isCancelling,
							children: "Close"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "destructive",
							onClick: handleCancelOrder,
							disabled: isCancelling || !cancelReason,
							children: [isCancelling ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : null, "Confirm Cancellation"]
						})] })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { OrdersPage as component };
