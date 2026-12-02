import { t as Route } from "./search-DUD_2oph.js";
import { n as Header, o as searchActiveCombos, p as useProducts, t as Footer } from "./Footer-DtqeTU_L.js";
import { t as ProductCard } from "./ProductCard-Dh0kV4bp.js";
import { jsx, jsxs } from "react/jsx-runtime";
import { useQuery } from "@tanstack/react-query";
//#region src/routes/search.tsx?tsr-split=component
function SearchPage() {
	const { q } = Route.useSearch();
	const { data } = useProducts({ search: q });
	const { data: combos } = useQuery({
		queryKey: ["search-combos", q],
		queryFn: async () => await searchActiveCombos(q),
		enabled: !!q
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ jsx(Header, {}),
			/* @__PURE__ */ jsxs("main", {
				className: "container mx-auto px-4 py-6",
				children: [
					/* @__PURE__ */ jsxs("h1", {
						className: "mb-4 text-2xl font-bold",
						children: ["Search results", q ? ` for "${q}"` : ""]
					}),
					/* @__PURE__ */ jsxs("p", {
						className: "mb-6 text-sm text-muted-foreground",
						children: [data?.length ?? 0, " products found"]
					}),
					combos && combos.length > 0 && /* @__PURE__ */ jsxs("div", {
						className: "mb-4",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "text-lg font-bold",
							children: "Combo matches"
						}), /* @__PURE__ */ jsx("div", {
							className: "mt-2 grid gap-3 sm:grid-cols-2 md:grid-cols-3",
							children: combos.map((c) => /* @__PURE__ */ jsx("div", {
								className: "rounded-lg border bg-white p-3",
								children: /* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ jsx("img", {
										src: c.image_url || "/src/assets/combos/daily_combo_poster.png",
										alt: c.name,
										className: "h-20 w-20 rounded-md object-cover"
									}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
										className: "font-bold",
										children: c.name
									}), /* @__PURE__ */ jsx("div", {
										className: "text-sm text-muted-foreground",
										children: c.offer_price ? `₹${c.offer_price}` : `₹${c.price}`
									})] })]
								})
							}, c.id))
						})]
					}),
					data && data.length > 0 ? /* @__PURE__ */ jsx("div", {
						className: "grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5",
						children: data.map((p) => /* @__PURE__ */ jsx(ProductCard, { product: p }, p.id))
					}) : /* @__PURE__ */ jsx("div", {
						className: "rounded-xl border bg-card p-16 text-center text-muted-foreground shadow-card",
						children: "No products match your search."
					})
				]
			}),
			/* @__PURE__ */ jsx(Footer, {})
		]
	});
}
//#endregion
export { SearchPage as component };
