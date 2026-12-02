import { t as createServerFn } from "./createServerFn-CIHAFgYl.js";
import { t as createSsrRpc } from "./createSsrRpc-D9AWHGXC.js";
import { z } from "zod";
//#region src/serverFns/resetPasswordByPhone.functions.ts
var resetPasswordByPhone = createServerFn({ method: "POST" }).validator(z.object({
	phone: z.string().min(6),
	fullName: z.string().min(1),
	newPassword: z.string().min(6)
})).handler(createSsrRpc("2731c11d9c6df7e7eab0eb9a818441f94f968a8215a1d3a86b805bb8f832290f"));
//#endregion
export { resetPasswordByPhone };
