import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { z } from "zod";
//#region src/routes/admin.reports.tsx
var $$splitComponentImporter = () => import("./admin.reports-CWzm6OvR.js");
var adminReportsSearchSchema = z.object({ filter: z.enum(["all", "today"]).optional().default("all") });
var Route = createFileRoute("/admin/reports")({
	validateSearch: adminReportsSearchSchema,
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
