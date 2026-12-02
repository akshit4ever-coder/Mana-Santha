import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
//#region src/routes/category.$slug.tsx
var $$splitComponentImporter = () => import("./category._slug-DpWS0gph.js");
var Route = createFileRoute("/category/$slug")({
	head: ({ params }) => ({ meta: [{ title: `Shop ${params.slug.replace(/-/g, " ")} — Mana Santa` }, {
		name: "description",
		content: `Browse and buy ${params.slug.replace(/-/g, " ")} online. Fresh produce, pantry essentials and best prices.`
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
