import { h as createFileRoute, m as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as objectType, r as stringType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/search-cTzjSYJS.js
var $$splitComponentImporter = () => import("./search-O-r7zcK_.mjs");
var searchSchema = objectType({ q: stringType().optional() });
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
