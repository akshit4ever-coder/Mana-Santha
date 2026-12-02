import { h as createFileRoute, m as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/category._slug-B5ec0tV9.js
var $$splitComponentImporter = () => import("./category._slug-Bqv_O5la.mjs");
var Route = createFileRoute("/category/$slug")({
	head: ({ params }) => ({ meta: [{ title: `Shop ${params.slug.replace(/-/g, " ")} — Mana Santa` }, {
		name: "description",
		content: `Browse and buy ${params.slug.replace(/-/g, " ")} online. Fresh produce, pantry essentials and best prices.`
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
