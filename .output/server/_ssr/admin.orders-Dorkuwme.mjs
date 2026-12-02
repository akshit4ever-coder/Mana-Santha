import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-BvGaYObg.mjs";
import { a as supabase } from "./client-CgxpJSBq.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as DialogHeader, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-n44z35uC.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-ceoVlvxT.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as formatINR } from "./format-S14ZKO36.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-CcPthqrS.mjs";
import { t as Route } from "./admin.orders-BaRHORU6.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.orders-Dorkuwme.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATUSES = [
	"pending",
	"confirmed",
	"packed",
	"out_for_delivery",
	"delivered",
	"cancelled",
	"refunded"
];
var ALLOWED_TRANSITIONS = {
	pending: ["confirmed", "cancelled"],
	confirmed: ["packed", "cancelled"],
	packed: ["out_for_delivery", "cancelled"],
	out_for_delivery: ["delivered"],
	delivered: ["refunded"],
	cancelled: [],
	refunded: []
};
var formatDeliveryAddress = (snapshot) => {
	if (!snapshot) return "Address not available";
	return [
		snapshot.line1,
		snapshot.line2,
		snapshot.city,
		snapshot.state,
		snapshot.pincode
	].filter(Boolean).join(", ");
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
function getAllowedStatuses(currentStatus) {
	const value = String(currentStatus || "").trim().toLowerCase();
	if (!value) return STATUSES;
	if (value === "delivered") return [];
	if (value === "cancelled" || value === "refunded") return [];
	const allowed = ALLOWED_TRANSITIONS[value] || [];
	const currentIndex = STATUSES.indexOf(value);
	if (allowed.length > 0) return [value, ...allowed];
	if (currentIndex >= 0) return [value];
	return STATUSES;
}
function AdminOrders() {
	const qc = useQueryClient();
	const { filter } = Route.useSearch();
	const [selectedBill, setSelectedBill] = (0, import_react.useState)(null);
	const { data: orders } = useQuery({
		queryKey: ["admin-orders", filter],
		queryFn: async () => {
			let query = supabase.from("orders").select("*, order_items(*)");
			if (filter === "today") {
				const startOfToday = /* @__PURE__ */ new Date();
				startOfToday.setHours(0, 0, 0, 0);
				query = query.gte("created_at", startOfToday.toISOString());
			}
			if (filter === "pending") query = query.eq("status", "pending");
			const { data, error } = await query.order("created_at", { ascending: false });
			if (error) {
				console.error("ORDER_ITEMS FETCH ERROR", {
					code: error?.code,
					message: error?.message,
					details: error?.details,
					hint: error?.hint
				});
				throw error;
			}
			return (data ?? []).map((order) => ({
				...order,
				order_items: Array.isArray(order.order_items) ? order.order_items : []
			}));
		}
	});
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
	const upd = useMutation({
		mutationFn: async ({ id, status }) => {
			const { updateOrderStatus } = await import("./updateOrderStatus.functions-CYnryuyI.mjs");
			const result = await updateOrderStatus({ data: {
				id,
				status
			} });
			if (!result?.success) throw new Error(result?.error || "Invalid order status transition.");
			return result;
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["admin-orders"] });
			toast.success("Order updated");
		},
		onError: (e) => toast.error(e.message || "Invalid order status transition.")
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mb-4 text-2xl font-bold md:text-3xl",
			children: filter === "today" ? "Today's Orders" : filter === "pending" ? "Pending Orders" : "Orders"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-xl border bg-card shadow-card",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Order" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Customer" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Delivery" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Items" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Total" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Payment" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" })
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: orders?.map((o) => {
				const customerName = o.address_snapshot?.full_name || "Unknown customer";
				const customerPhone = o.address_snapshot?.phone || "No phone";
				const deliveryAddress = formatDeliveryAddress(o.address_snapshot);
				const currentStatus = String(o.status || "").toLowerCase();
				const isCancelled = currentStatus === "cancelled";
				const isDelivered = currentStatus === "delivered";
				const isRefunded = currentStatus === "refunded";
				const allowedStatuses = getAllowedStatuses(currentStatus);
				const cancelledLabel = o.cancelled_by === "admin" ? "Cancelled by Admin" : "Cancelled by Customer";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-medium",
						children: o.order_number
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-muted-foreground",
						children: new Date(o.created_at).toLocaleString("en-IN")
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
						className: "text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium",
								children: customerName
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: customerPhone
							}),
							isCancelled && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 text-[10px] uppercase tracking-wide text-red-600",
								children: cancelledLabel
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
						className: "text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "max-w-[220px]",
								children: deliveryAddress
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-muted-foreground",
								children: [o.address_snapshot?.city || "City not available", o.address_snapshot?.state ? `, ${o.address_snapshot.state}` : ""]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 text-xs font-medium text-primary",
								children: ["Delivery: ", o.delivery_date ? new Date(o.delivery_date).toLocaleDateString("en-IN", {
									day: "numeric",
									month: "short",
									year: "numeric"
								}) : "Today (same day)"]
							}),
							isCancelled && o.cancellation_reason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 rounded bg-red-50 p-2 text-xs text-red-700",
								children: ["Reason: ", o.cancellation_reason]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
						className: "text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "font-medium",
								children: [(o.order_items ?? []).length, " items"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1 space-y-1 text-xs text-muted-foreground",
								children: [(o.order_items ?? []).slice(0, 3).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									item.name,
									getOrderItemSizeLabel(item) ? ` — ${getOrderItemSizeLabel(item)}` : "",
									" × ",
									item.quantity
								] }, item.id || `${item.name}-${item.quantity}`)), (o.order_items ?? []).length > 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									"+",
									(o.order_items ?? []).length - 3,
									" more"
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1 text-[11px] text-muted-foreground",
								children: [getOrderTotalQuantity(o.order_items), " qty"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "font-semibold",
						children: formatINR(o.total)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-sm uppercase",
						children: o.payment_method
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							isDelivered ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "inline-flex items-center rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700",
								children: "✓ Delivered (Final)"
							}) : isCancelled || isRefunded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600",
								children: isCancelled ? cancelledLabel : "Refunded"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: o.status,
								onValueChange: (v) => upd.mutate({
									id: o.id,
									status: v
								}),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "w-44",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: allowedStatuses.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: s,
									disabled: !ALLOWED_TRANSITIONS[currentStatus]?.includes(s) && s !== currentStatus,
									children: s.replace(/_/g, " ")
								}, s)) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "sm",
								onClick: () => setSelectedBill(o),
								children: "View Bill"
							}),
							isCancelled && o.updated_at && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[10px] text-muted-foreground",
								children: ["Cancelled at: ", new Date(o.updated_at).toLocaleString("en-IN")]
							}),
							isDelivered && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] text-muted-foreground",
								children: "This order has been delivered and can no longer be modified."
							})
						]
					}) })
				] }, o.id);
			}) })] })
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
										children: billOrder.address_snapshot?.full_name || "Unknown customer"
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
									className: "mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700",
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
											className: "mt-1 text-xs",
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
									children: "This bill is the official proof of purchase for this order."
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
		})
	] });
}
//#endregion
export { AdminOrders as component };
