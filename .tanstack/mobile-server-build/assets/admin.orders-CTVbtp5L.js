import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { z } from "zod";
//#region src/routes/admin.orders.tsx
var $$splitComponentImporter = () => import("./admin.orders-CXGRrjKN.js");
var adminOrdersSearchSchema = z.object({ filter: z.enum([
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
