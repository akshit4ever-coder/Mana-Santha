import { h as createFileRoute, m as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product._slug-u-Bh4WyV.js
var $$splitComponentImporter = () => import("./product._slug-DzqkPC78.mjs");
var Route = createFileRoute("/product/$slug")({
	head: ({ params }) => ({ meta: [{ title: `${params.slug.replace(/-/g, " ")} — Mana Santa` }, {
		name: "description",
		content: `Buy ${params.slug.replace(/-/g, " ")} online at best prices.`
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
