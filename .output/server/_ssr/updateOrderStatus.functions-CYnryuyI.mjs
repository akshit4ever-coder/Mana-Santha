import { n as objectType, r as stringType, t as enumType } from "../_libs/zod.mjs";
import { c as createServerFn } from "./createServerFn-CIHAFgYl.mjs";
import { t as createSsrRpc } from "./createSsrRpc-BIlmkoF1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/updateOrderStatus.functions-CYnryuyI.js
var updateOrderStatus = createServerFn({ method: "POST" }).validator(objectType({
	id: stringType().uuid(),
	status: enumType([
		"pending",
		"confirmed",
		"packed",
		"out_for_delivery",
		"delivered",
		"cancelled",
		"refunded"
	])
})).handler(createSsrRpc("d2586569b1be1c24d01d432446efe8f6a95d9456f6719cc69cc55fd9583f826a"));
//#endregion
export { updateOrderStatus };
