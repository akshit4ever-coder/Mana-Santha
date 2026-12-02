import { h as createFileRoute, m as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as objectType, t as enumType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.orders-BaRHORU6.js
var $$splitComponentImporter = () => import("./admin.orders-Dorkuwme.mjs");
var adminOrdersSearchSchema = objectType({ filter: enumType([
	"all",
	"today",
	"pending"
]).optional().default("all") });
var Route = createFileRoute("/admin/orders")({
	validateSearch: adminOrdersSearchSchema,
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
