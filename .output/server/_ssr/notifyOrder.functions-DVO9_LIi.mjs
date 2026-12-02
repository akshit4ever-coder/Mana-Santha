import { c as createServerFn } from "./createServerFn-CIHAFgYl.mjs";
import { t as createSsrRpc } from "./createSsrRpc-BIlmkoF1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/notifyOrder.functions-DVO9_LIi.js
var notifyOrder = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("eb13faa37431209b1eff913458093db5164eccfbabc251d3b28af01fded04681"));
var notifyOrderCancellation = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("f295ff655ac2fff557efc7f4aea42e28df22f3ce9331914a3ea697d14b72d2b3"));
//#endregion
export { notifyOrder, notifyOrderCancellation };
