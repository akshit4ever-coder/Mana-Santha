import { c as createServerFn } from "./createServerFn-CIHAFgYl.mjs";
import { t as createServerRpc } from "./createServerRpc-DYxxyguE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/notifyOrder.functions-BrCMm15L.js
var notifyOrder_createServerFn_handler = createServerRpc({
	id: "eb13faa37431209b1eff913458093db5164eccfbabc251d3b28af01fded04681",
	name: "notifyOrder",
	filename: "src/serverFns/notifyOrder.functions.ts"
}, (opts) => notifyOrder.__executeServer(opts));
var notifyOrder = createServerFn({ method: "POST" }).validator((data) => data).handler(notifyOrder_createServerFn_handler, async ({ data }) => {
	console.log("🔔 serverFn notifyOrder called");
	try {
		console.log("📧 importing sendOrderEmail");
		const { sendOrderNotificationEmail } = await import("./sendOrderEmail-BgZd2IAK.mjs");
		await sendOrderNotificationEmail(data);
		console.log("✅ email sent");
		return { success: true };
	} catch (error) {
		console.error(error);
		return {
			success: false,
			error: error instanceof Error ? error.message : String(error)
		};
	}
});
var notifyOrderCancellation_createServerFn_handler = createServerRpc({
	id: "f295ff655ac2fff557efc7f4aea42e28df22f3ce9331914a3ea697d14b72d2b3",
	name: "notifyOrderCancellation",
	filename: "src/serverFns/notifyOrder.functions.ts"
}, (opts) => notifyOrderCancellation.__executeServer(opts));
var notifyOrderCancellation = createServerFn({ method: "POST" }).validator((data) => data).handler(notifyOrderCancellation_createServerFn_handler, async ({ data }) => {
	console.log("🔔 serverFn notifyOrderCancellation called");
	try {
		const { sendOrderCancellationEmail } = await import("./sendOrderEmail-BgZd2IAK.mjs");
		await sendOrderCancellationEmail(data);
		return { success: true };
	} catch (error) {
		console.error(error);
		return {
			success: false,
			error: error instanceof Error ? error.message : String(error)
		};
	}
});
//#endregion
export { notifyOrderCancellation_createServerFn_handler, notifyOrder_createServerFn_handler };
