import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { f as searchActiveCombos, n as Header, t as Footer, y as useProducts } from "./Footer-O0HZQW-f.mjs";
import { t as ProductCard } from "./ProductCard-DV_FA7dE.mjs";
import { t as Route } from "./search-cTzjSYJS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/search-O-r7zcK_.js
var import_jsx_runtime = require_jsx_runtime();
function SearchPage() {
	const { q } = Route.useSearch();
	const { data } = useProducts({ search: q });
	const { data: combos } = useQuery({
		queryKey: ["search-combos", q],
		queryFn: async () => await searchActiveCombos(q),
		enabled: !!q
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "container mx-auto px-4 py-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "mb-4 text-2xl font-bold",
						children: ["Search results", q ? ` for "${q}"` : ""]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mb-6 text-sm text-muted-foreground",
						children: [data?.length ?? 0, " products found"]
					}),
					combos && combos.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-bold",
							children: "Combo matches"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 grid gap-3 sm:grid-cols-2 md:grid-cols-3",
							children: combos.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-lg border bg-white p-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: c.image_url || "/src/assets/combos/daily_combo_poster.png",
										alt: c.name,
										className: "h-20 w-20 rounded-md object-cover"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-bold",
										children: c.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm text-muted-foreground",
										children: c.offer_price ? `₹${c.offer_price}` : `₹${c.price}`
									})] })]
								})
							}, c.id))
						})]
					}),
					data && data.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5",
						children: data.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: p }, p.id))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-xl border bg-card p-16 text-center text-muted-foreground shadow-card",
						children: "No products match your search."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { SearchPage as component };
