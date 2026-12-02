import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { z } from "zod";
//#region src/routes/search.tsx
var $$splitComponentImporter = () => import("./search-DO87cmc8.js");
var searchSchema = z.object({ q: z.string().optional() });
var Route = createFileRoute("/search")({
	validateSearch: searchSchema,
	head: () => ({ meta: [{ title: "Search — Mana Santa" }, {
		name: "description",
		content: "Search Mana Santa for groceries and kirana essentials."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
