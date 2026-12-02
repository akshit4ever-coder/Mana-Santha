//#region \0%23tanstack-start-server-fn-resolver
var manifest = {
	"2731c11d9c6df7e7eab0eb9a818441f94f968a8215a1d3a86b805bb8f832290f": {
		functionName: "resetPasswordByPhone_createServerFn_handler",
		importer: () => import("./resetPasswordByPhone.functions-B1b3DJyW.js")
	},
	"3b98f8498b0ac39ab4daa2c6b1e4c95a9cb87aaef4e41bcacb23360176fc0bb2": {
		functionName: "notifyOrder_createServerFn_handler",
		importer: () => import("./notifyOrder.functions-Cno4c_UT.js")
	},
	"5821cb9ead3adbb08a59b5a6c100adde61ae055838c284660a050118a75bddc0": {
		functionName: "updateOrderStatus_createServerFn_handler",
		importer: () => import("./updateOrderStatus.functions-DhXVZnSM.js")
	},
	"769c8903ea50c4e54f5b43b79d6f1ce4d36b2f42b08d7114f81c40ee9f7bb1c0": {
		functionName: "notifyOrderCancellation_createServerFn_handler",
		importer: () => import("./notifyOrder.functions-Cno4c_UT.js")
	},
	"ea8eee8973196a122fe9742df00cc64964ce94fbc467eedcd71249ec6a7f1750": {
		functionName: "upsertCombo_createServerFn_handler",
		importer: () => import("./comboAdmin.functions-Czh81ISf.js")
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
