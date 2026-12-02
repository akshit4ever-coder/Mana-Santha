import { n as objectType, r as stringType } from "../_libs/zod.mjs";
import { c as createServerFn } from "./createServerFn-CIHAFgYl.mjs";
import { t as createSsrRpc } from "./createSsrRpc-BIlmkoF1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/resetPasswordByPhone.functions-CW7PVf6W.js
var resetPasswordByPhone = createServerFn({ method: "POST" }).validator(objectType({
	phone: stringType().min(6),
	fullName: stringType().min(1),
	newPassword: stringType().min(6)
})).handler(createSsrRpc("a169b7eef8fa33d86a378da24fae2e11e1e384979a1579b5f9262a790b318192"));
//#endregion
export { resetPasswordByPhone };
