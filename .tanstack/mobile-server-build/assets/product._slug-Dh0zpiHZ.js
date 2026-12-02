import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
//#region src/routes/product.$slug.tsx
var $$splitComponentImporter = () => import("./product._slug-CptOO3Qn.js");
var Route = createFileRoute("/product/$slug")({
	head: ({ params }) => ({ meta: [{ title: `${params.slug.replace(/-/g, " ")} — Mana Santa` }, {
		name: "description",
		content: `Buy ${params.slug.replace(/-/g, " ")} online at best prices.`
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
