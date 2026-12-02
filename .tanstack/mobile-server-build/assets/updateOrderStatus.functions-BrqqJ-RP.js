import { t as createServerFn } from "./createServerFn-CIHAFgYl.js";
import { t as createSsrRpc } from "./createSsrRpc-D9AWHGXC.js";
import { z } from "zod";
var updateOrderStatus = createServerFn({ method: "POST" }).validator(z.object({
	id: z.string().uuid(),
	status: z.enum([
		"pending",
		"confirmed",
		"packed",
		"out_for_delivery",
		"delivered",
		"cancelled",
		"refunded"
	])
})).handler(createSsrRpc("5821cb9ead3adbb08a59b5a6c100adde61ae055838c284660a050118a75bddc0"));
//#endregion
export { updateOrderStatus };
