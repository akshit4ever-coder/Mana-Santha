import { n as objectType, r as stringType, t as enumType } from "../_libs/zod.mjs";
import { c as createServerFn } from "./createServerFn-CIHAFgYl.mjs";
import { t as createServerRpc } from "./createServerRpc-DYxxyguE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/updateOrderStatus.functions-Boa9IWhy.js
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
	id: "d2586569b1be1c24d01d432446efe8f6a95d9456f6719cc69cc55fd9583f826a",
	name: "updateOrderStatus",
	filename: "src/serverFns/updateOrderStatus.functions.ts"
}, (opts) => updateOrderStatus.__executeServer(opts));
var updateOrderStatus = createServerFn({ method: "POST" }).validator(objectType({
	id: stringType().uuid(),
	status: enumType(ORDER_STATUSES)
})).handler(updateOrderStatus_createServerFn_handler, async ({ data }) => {
	try {
		const { supabaseAdmin } = await import("./client.server-Bw6iWMJ-.mjs");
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
