//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-B39DLDIa.js
var manifest = {
	"a169b7eef8fa33d86a378da24fae2e11e1e384979a1579b5f9262a790b318192": {
		functionName: "resetPasswordByPhone_createServerFn_handler",
		importer: () => import("./_ssr/resetPasswordByPhone.functions-D-_XxaD0.mjs")
	},
	"d2586569b1be1c24d01d432446efe8f6a95d9456f6719cc69cc55fd9583f826a": {
		functionName: "updateOrderStatus_createServerFn_handler",
		importer: () => import("./_ssr/updateOrderStatus.functions-Boa9IWhy.mjs")
	},
	"e2c566482813cc81abfffe42d3af39e7732d931338fb35a20481401f4c43c57a": {
		functionName: "upsertCombo_createServerFn_handler",
		importer: () => import("./_ssr/comboAdmin.functions-D7NGCoaP.mjs")
	},
	"eb13faa37431209b1eff913458093db5164eccfbabc251d3b28af01fded04681": {
		functionName: "notifyOrder_createServerFn_handler",
		importer: () => import("./_ssr/notifyOrder.functions-BrCMm15L.mjs")
	},
	"f295ff655ac2fff557efc7f4aea42e28df22f3ce9331914a3ea697d14b72d2b3": {
		functionName: "notifyOrderCancellation_createServerFn_handler",
		importer: () => import("./_ssr/notifyOrder.functions-BrCMm15L.mjs")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ?? await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
