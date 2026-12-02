import { t as createServerFn } from "./createServerFn-CIHAFgYl.js";
import { t as createSsrRpc } from "./createSsrRpc-D9AWHGXC.js";
//#region src/serverFns/notifyOrder.functions.ts
var notifyOrder = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("3b98f8498b0ac39ab4daa2c6b1e4c95a9cb87aaef4e41bcacb23360176fc0bb2"));
var notifyOrderCancellation = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("769c8903ea50c4e54f5b43b79d6f1ce4d36b2f42b08d7114f81c40ee9f7bb1c0"));
//#endregion
export { notifyOrder, notifyOrderCancellation };
