import { t as createServerFn } from "./createServerFn-CIHAFgYl.js";
import { t as createSsrRpc } from "./createSsrRpc-D9AWHGXC.js";
//#region src/serverFns/comboAdmin.functions.ts
var upsertCombo = createServerFn({ method: "POST" }).validator((d) => d).handler(createSsrRpc("ea8eee8973196a122fe9742df00cc64964ce94fbc467eedcd71249ec6a7f1750"));
//#endregion
export { upsertCombo };
