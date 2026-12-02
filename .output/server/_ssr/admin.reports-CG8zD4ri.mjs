import { h as createFileRoute, m as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as objectType, t as enumType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.reports-CG8zD4ri.js
var $$splitComponentImporter = () => import("./admin.reports-CWzm6OvR.mjs");
var adminReportsSearchSchema = objectType({ filter: enumType(["all", "today"]).optional().default("all") });
var Route = createFileRoute("/admin/reports")({
	validateSearch: adminReportsSearchSchema,
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
