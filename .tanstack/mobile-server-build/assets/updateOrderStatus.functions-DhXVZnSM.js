import { t as createServerFn } from "./createServerFn-CIHAFgYl.js";
import { t as createServerRpc } from "./createServerRpc-DYxxyguE.js";
import { z } from "zod";
//#region src/serverFns/updateOrderStatus.functions.ts?tss-serverfn-split
var ORDER_STATUS_TRANSITIONS = {
	pending: ["confirmed", "cancelled"],
	confirmed: ["packed", "cancelled"],
	packed: ["out_for_delivery", "cancelled"],
	out_for_delivery: ["delivered"],
	delivered: ["refunded"],
	cancelled: [],
	refunded: []
};
function isValidOrderStatusTransition(currentStatus, nextStatus) {
	const from = String(currentStatus ?? "").trim().toLowerCase();
	const to = String(nextStatus ?? "").trim().toLowerCase();
	if (!from || !to || from === to) return true;
	return (ORDER_STATUS_TRANSITIONS[from] ?? []).includes(to);
}
var ORDER_STATUSES = [
	"pending",
	"confirmed",
	"packed",
	"out_for_delivery",
	"delivered",
	"cancelled",
	"refunded"
];
var updateOrderStatus_createServerFn_handler = createServerRpc({
	id: "5821cb9ead3adbb08a59b5a6c100adde61ae055838c284660a050118a75bddc0",
	name: "updateOrderStatus",
	filename: "../src/serverFns/updateOrderStatus.functions.ts"
}, (opts) => updateOrderStatus.__executeServer(opts));
var updateOrderStatus = createServerFn({ method: "POST" }).validator(z.object({
	id: z.string().uuid(),
	status: z.enum(ORDER_STATUSES)
})).handler(updateOrderStatus_createServerFn_handler, async ({ data }) => {
	try {
		const { supabaseAdmin } = await import("./client.server-Bw6iWMJ-.js");
		const { data: currentOrder, error: fetchError } = await supabaseAdmin.from("orders").select("status").eq("id", data.id).maybeSingle();
		if (fetchError) throw fetchError;
		if (!currentOrder) return {
			success: false,
			error: "Order not found."
		};
		const currentStatus = String(currentOrder.status ?? "").trim().toLowerCase();
		const nextStatus = String(data.status ?? "").trim().toLowerCase();
		if (!isValidOrderStatusTransition(currentStatus, nextStatus)) return {
			success: false,
			error: "Invalid order status transition."
		};
		const { error: updateError } = await supabaseAdmin.from("orders").update({
			status: nextStatus,
			updated_at: (/* @__PURE__ */ new Date()).toISOString()
		}).eq("id", data.id);
		if (updateError) throw updateError;
		return { success: true };
	} catch (error) {
		const message = error?.message || "Invalid order status transition.";
		if (message.toLowerCase().includes("invalid order status transition")) return {
			success: false,
			error: "Invalid order status transition."
		};
		return {
			success: false,
			error: message
		};
	}
});
//#endregion
export { updateOrderStatus_createServerFn_handler };
