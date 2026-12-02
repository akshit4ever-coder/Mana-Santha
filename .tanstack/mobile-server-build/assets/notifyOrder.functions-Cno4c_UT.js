import { t as createServerFn } from "./createServerFn-CIHAFgYl.js";
import { t as createServerRpc } from "./createServerRpc-DYxxyguE.js";
//#region src/serverFns/notifyOrder.functions.ts?tss-serverfn-split
var notifyOrder_createServerFn_handler = createServerRpc({
	id: "3b98f8498b0ac39ab4daa2c6b1e4c95a9cb87aaef4e41bcacb23360176fc0bb2",
	name: "notifyOrder",
	filename: "../src/serverFns/notifyOrder.functions.ts"
}, (opts) => notifyOrder.__executeServer(opts));
var notifyOrder = createServerFn({ method: "POST" }).validator((data) => data).handler(notifyOrder_createServerFn_handler, async ({ data }) => {
	console.log("🔔 serverFn notifyOrder called");
	try {
		console.log("📧 importing sendOrderEmail");
		const { sendOrderNotificationEmail } = await import("./sendOrderEmail-BgZd2IAK.js");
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
	id: "769c8903ea50c4e54f5b43b79d6f1ce4d36b2f42b08d7114f81c40ee9f7bb1c0",
	name: "notifyOrderCancellation",
	filename: "../src/serverFns/notifyOrder.functions.ts"
}, (opts) => notifyOrderCancellation.__executeServer(opts));
var notifyOrderCancellation = createServerFn({ method: "POST" }).validator((data) => data).handler(notifyOrderCancellation_createServerFn_handler, async ({ data }) => {
	console.log("🔔 serverFn notifyOrderCancellation called");
	try {
		const { sendOrderCancellationEmail } = await import("./sendOrderEmail-BgZd2IAK.js");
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
