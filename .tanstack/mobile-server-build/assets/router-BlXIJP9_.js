import { t as Button } from "./button-BvGaYObg.js";
import { t as navigateToAppRoute } from "./app-navigation-BKjgR82T.js";
import { t as AuthProvider } from "./auth-xpKw26Cp.js";
import { t as Route$23 } from "./search-DUD_2oph.js";
import { t as Route$24 } from "./admin.orders-CTVbtp5L.js";
import { t as Route$25 } from "./admin.reports-CG8zD4ri.js";
import { t as Route$26 } from "./category._slug-CGxM8Zh8.js";
import { t as Route$27 } from "./product._slug-Dh0zpiHZ.js";
import React, { useEffect } from "react";
import { HeadContent, Link, Outlet, Scripts, createFileRoute, createRootRouteWithContext, createRouter, lazyRouteComponent, useRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { AlertCircle } from "lucide-react";
//#region src/components/UI/sonner.tsx
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ jsx(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
//#endregion
//#region src/components/Layout/ErrorBoundary.tsx
var ErrorBoundary = class extends React.Component {
	constructor(props) {
		super(props);
		this.state = { hasError: false };
	}
	static getDerivedStateFromError(error) {
		return {
			hasError: true,
			error
		};
	}
	componentDidCatch(error, errorInfo) {
		console.error("ErrorBoundary caught an error:", error, errorInfo);
		if (typeof window !== "undefined" && window.__SENTRY__) window.__SENTRY__.captureException(error, { contexts: { react: errorInfo } });
	}
	render() {
		if (this.state.hasError) return this.props.fallback || /* @__PURE__ */ jsx("div", {
			className: "flex min-h-screen items-center justify-center bg-background px-4",
			children: /* @__PURE__ */ jsxs("div", {
				className: "max-w-md rounded-xl border bg-card p-6 shadow-card",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3 rounded-lg bg-destructive/10 p-3",
						children: [/* @__PURE__ */ jsx(AlertCircle, { className: "h-5 w-5 text-destructive" }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
							className: "font-semibold text-destructive",
							children: "Oops! Something went wrong"
						}), /* @__PURE__ */ jsx("p", {
							className: "text-sm text-destructive/80",
							children: this.state.error?.message
						})] })]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-4 flex gap-2",
						children: [/* @__PURE__ */ jsx(Button, {
							onClick: () => {
								this.setState({ hasError: false });
								navigateToAppRoute(window, "/");
							},
							className: "w-full rounded-full",
							children: "Go Home"
						}), /* @__PURE__ */ jsx(Button, {
							variant: "outline",
							onClick: () => window.location.reload(),
							className: "w-full rounded-full",
							children: "Reload"
						})]
					}),
					false
				]
			})
		});
		return this.props.children;
	}
};
//#endregion
//#region src/styles.css?url
var styles_default = "./assets/styles-CiU9etki.css";
//#endregion
//#region src/lib/lovable-error-reporting.ts
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	window.__lovableReportRuntimeError?.({
		message,
		stack: error instanceof Error ? error.stack : void 0,
		filename: window.location.pathname
	});
}
//#endregion
//#region src/routes/__root.tsx
function NotFoundComponent() {
	return /* @__PURE__ */ jsx("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ jsx("h1", {
					className: "text-7xl font-bold text-primary",
					children: "404"
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "mt-4 text-xl font-semibold",
					children: "Page not found"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist."
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mt-6",
					children: /* @__PURE__ */ jsx(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	const router = useRouter();
	useEffect(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ jsx("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ jsx("h1", {
					className: "text-xl font-semibold",
					children: "Something went wrong"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Try again or head back home."
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-6 flex justify-center gap-2",
					children: [/* @__PURE__ */ jsx("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground",
						children: "Try again"
					}), /* @__PURE__ */ jsx("a", {
						href: "/",
						className: "rounded-md border border-input bg-background px-4 py-2 text-sm font-medium",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$22 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1.0, viewport-fit=cover"
			},
			{ title: "Mana Santa — Fresh Groceries Delivered to Your Doorstep" },
			{
				name: "description",
				content: "Shop fresh fruits, vegetables, dairy, kirana essentials and household needs online. Same-day delivery, best prices — Mana Santa."
			},
			{
				property: "og:title",
				content: "Mana Santa — Fresh Groceries Delivered"
			},
			{
				property: "og:description",
				content: "Fresh groceries delivered to your doorstep. Kirana, produce, dairy, snacks and more."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ jsxs("html", {
		lang: "en",
		children: [/* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }), /* @__PURE__ */ jsxs("body", { children: [children, /* @__PURE__ */ jsx(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$22.useRouteContext();
	return /* @__PURE__ */ jsx(ErrorBoundary, { children: /* @__PURE__ */ jsx(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ jsxs(AuthProvider, { children: [/* @__PURE__ */ jsx(Outlet, {}), /* @__PURE__ */ jsx(Toaster$1, {
			position: "top-right",
			richColors: true
		})] })
	}) });
}
//#endregion
//#region src/routes/index.tsx
var $$splitComponentImporter$21 = () => import("./routes-BOaYDw58.js");
var Route$21 = createFileRoute("/")({
	head: () => ({ meta: [{ title: "Mana Santa — Fresh Groceries Delivered to Your Doorstep" }, {
		name: "description",
		content: "Order fresh fruits, vegetables, dairy, atta, dal, oil, snacks and everyday kirana essentials online with fast home delivery."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$21, "component")
});
//#endregion
//#region src/routes/admin.tsx
var $$splitComponentImporter$20 = () => import("./admin-DMwJIJi9.js");
var Route$20 = createFileRoute("/admin")({
	head: () => ({ meta: [{ title: "Admin — Mana Santa" }, {
		name: "robots",
		content: "noindex"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$20, "component")
});
//#endregion
//#region src/routes/auth.tsx
var $$splitComponentImporter$19 = () => import("./auth-CFosNOXh.js");
var Route$19 = createFileRoute("/auth")({
	head: () => ({ meta: [{ title: "Sign in — Mana Santa" }, {
		name: "description",
		content: "Sign in or create your Mana Santa account."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$19, "component")
});
//#endregion
//#region src/routes/cart.tsx
var $$splitComponentImporter$18 = () => import("./cart-CUycnQjp.js");
var Route$18 = createFileRoute("/cart")({
	head: () => ({ meta: [{ title: "Your Cart — Mana Santa" }, {
		name: "description",
		content: "Review your cart and proceed to checkout."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$18, "component")
});
//#endregion
//#region src/routes/checkout.tsx
var $$splitComponentImporter$17 = () => import("./checkout-rY3SN388.js");
var Route$17 = createFileRoute("/checkout")({
	head: () => ({ meta: [{ title: "Checkout — Mana Santa" }, {
		name: "description",
		content: "Complete your order with cash on delivery."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
//#endregion
//#region src/routes/daily-combo.tsx
var $$splitComponentImporter$16 = () => import("./daily-combo-CaQcohy5.js");
var Route$16 = createFileRoute("/daily-combo")({
	head: () => ({ meta: [{ title: "నేటి కాంబో — Mana Santa" }, {
		name: "description",
		content: "View today’s Mana Santa combo offer and add it to your cart."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
//#endregion
//#region src/routes/forgot-password.tsx
var $$splitComponentImporter$15 = () => import("./forgot-password-Dm05FVE-.js");
var Route$15 = createFileRoute("/forgot-password")({
	head: () => ({ meta: [{ title: "Forgot Password — Mana Santa" }, {
		name: "description",
		content: "Reset your Mana Santa password securely."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
//#endregion
//#region src/routes/kirana-essentials.tsx
var $$splitComponentImporter$14 = () => import("./kirana-essentials-D8SnoJWn.js");
var Route$14 = createFileRoute("/kirana-essentials")({
	head: () => ({ meta: [{ title: "Kirana Essentials — Mana Santa" }, {
		name: "description",
		content: "Kirana essentials and household items."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
//#endregion
//#region src/routes/orders.tsx
var $$splitComponentImporter$13 = () => import("./orders-DnBr4rUN.js");
var Route$13 = createFileRoute("/orders")({
	head: () => ({ meta: [{ title: "My Orders — Mana Santa" }, {
		name: "description",
		content: "Track your Mana Santa orders."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
//#endregion
//#region src/routes/shop-fresh.tsx
var $$splitComponentImporter$12 = () => import("./shop-fresh-Bk5cSMbB.js");
var Route$12 = createFileRoute("/shop-fresh")({
	head: () => ({ meta: [{ title: "Shop Fresh — Mana Santa" }, {
		name: "description",
		content: "Fresh fruits, vegetables, dairy, eggs & meat."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
//#endregion
//#region src/routes/wishlist.tsx
var $$splitComponentImporter$11 = () => import("./wishlist-DqrTN-4L.js");
var Route$11 = createFileRoute("/wishlist")({
	head: () => ({ meta: [{ title: "Wishlist — Mana Santa" }, {
		name: "description",
		content: "Your saved products."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
//#endregion
//#region src/routes/admin.index.tsx
var $$splitComponentImporter$10 = () => import("./admin.index-DBdecnao.js");
var Route$10 = createFileRoute("/admin/")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
//#endregion
//#region src/routes/admin.banners.tsx
var $$splitComponentImporter$9 = () => import("./admin.banners-mQiKkEF3.js");
var Route$9 = createFileRoute("/admin/banners")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
//#endregion
//#region src/routes/admin.categories.tsx
var $$splitComponentImporter$8 = () => import("./admin.categories-Bw6zT6D_.js");
var Route$8 = createFileRoute("/admin/categories")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
//#endregion
//#region src/routes/admin.combos.tsx
var $$splitComponentImporter$7 = () => import("./admin.combos-RGfyXtJ6.js");
var Route$7 = createFileRoute("/admin/combos")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
//#endregion
//#region src/routes/admin.coupons.tsx
var $$splitComponentImporter$6 = () => import("./admin.coupons-DV6cbgV6.js");
var Route$6 = createFileRoute("/admin/coupons")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
//#endregion
//#region src/routes/admin.customers.tsx
var $$splitComponentImporter$5 = () => import("./admin.customers-EPhw8R_L.js");
var Route$5 = createFileRoute("/admin/customers")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
//#endregion
//#region src/routes/admin.delivery.tsx
var $$splitComponentImporter$4 = () => import("./admin.delivery-BmPzCjuS.js");
var Route$4 = createFileRoute("/admin/delivery")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
//#endregion
//#region src/routes/admin.inventory.tsx
var $$splitComponentImporter$3 = () => import("./admin.inventory-DoTe53Is.js");
var Route$3 = createFileRoute("/admin/inventory")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
//#endregion
//#region src/routes/admin.products.tsx
var $$splitComponentImporter$2 = () => import("./admin.products-GbinK7KK.js");
var Route$2 = createFileRoute("/admin/products")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
//#endregion
//#region src/routes/admin.settings.tsx
var $$splitComponentImporter$1 = () => import("./admin.settings-BRxgIurl.js");
var Route$1 = createFileRoute("/admin/settings")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
//#endregion
//#region src/routes/admin.subcategories.tsx
var $$splitComponentImporter = () => import("./admin.subcategories-DFmvx2vp.js");
var Route = createFileRoute("/admin/subcategories")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
//#endregion
//#region src/routeTree.gen.ts
var IndexRoute = Route$21.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$22
});
var AdminRoute = Route$20.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => Route$22
});
var AuthRoute = Route$19.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$22
});
var CartRoute = Route$18.update({
	id: "/cart",
	path: "/cart",
	getParentRoute: () => Route$22
});
var CheckoutRoute = Route$17.update({
	id: "/checkout",
	path: "/checkout",
	getParentRoute: () => Route$22
});
var DailyComboRoute = Route$16.update({
	id: "/daily-combo",
	path: "/daily-combo",
	getParentRoute: () => Route$22
});
var ForgotPasswordRoute = Route$15.update({
	id: "/forgot-password",
	path: "/forgot-password",
	getParentRoute: () => Route$22
});
var KiranaEssentialsRoute = Route$14.update({
	id: "/kirana-essentials",
	path: "/kirana-essentials",
	getParentRoute: () => Route$22
});
var OrdersRoute = Route$13.update({
	id: "/orders",
	path: "/orders",
	getParentRoute: () => Route$22
});
var SearchRoute = Route$23.update({
	id: "/search",
	path: "/search",
	getParentRoute: () => Route$22
});
var ShopFreshRoute = Route$12.update({
	id: "/shop-fresh",
	path: "/shop-fresh",
	getParentRoute: () => Route$22
});
var WishlistRoute = Route$11.update({
	id: "/wishlist",
	path: "/wishlist",
	getParentRoute: () => Route$22
});
var AdminIndexRoute = Route$10.update({
	id: "/",
	path: "/",
	getParentRoute: () => AdminRoute
});
var AdminBannersRoute = Route$9.update({
	id: "/banners",
	path: "/banners",
	getParentRoute: () => AdminRoute
});
var AdminCategoriesRoute = Route$8.update({
	id: "/categories",
	path: "/categories",
	getParentRoute: () => AdminRoute
});
var AdminCombosRoute = Route$7.update({
	id: "/combos",
	path: "/combos",
	getParentRoute: () => AdminRoute
});
var AdminCouponsRoute = Route$6.update({
	id: "/coupons",
	path: "/coupons",
	getParentRoute: () => AdminRoute
});
var AdminCustomersRoute = Route$5.update({
	id: "/customers",
	path: "/customers",
	getParentRoute: () => AdminRoute
});
var AdminDeliveryRoute = Route$4.update({
	id: "/delivery",
	path: "/delivery",
	getParentRoute: () => AdminRoute
});
var AdminInventoryRoute = Route$3.update({
	id: "/inventory",
	path: "/inventory",
	getParentRoute: () => AdminRoute
});
var AdminOrdersRoute = Route$24.update({
	id: "/orders",
	path: "/orders",
	getParentRoute: () => AdminRoute
});
var AdminProductsRoute = Route$2.update({
	id: "/products",
	path: "/products",
	getParentRoute: () => AdminRoute
});
var AdminReportsRoute = Route$25.update({
	id: "/reports",
	path: "/reports",
	getParentRoute: () => AdminRoute
});
var AdminSettingsRoute = Route$1.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => AdminRoute
});
var AdminSubcategoriesRoute = Route.update({
	id: "/subcategories",
	path: "/subcategories",
	getParentRoute: () => AdminRoute
});
var CategorySlugRoute = Route$26.update({
	id: "/category/$slug",
	path: "/category/$slug",
	getParentRoute: () => Route$22
});
var ProductSlugRoute = Route$27.update({
	id: "/product/$slug",
	path: "/product/$slug",
	getParentRoute: () => Route$22
});
var AdminRouteChildren = {
	AdminBannersRoute,
	AdminCategoriesRoute,
	AdminCombosRoute,
	AdminCouponsRoute,
	AdminCustomersRoute,
	AdminDeliveryRoute,
	AdminInventoryRoute,
	AdminOrdersRoute,
	AdminProductsRoute,
	AdminReportsRoute,
	AdminSettingsRoute,
	AdminSubcategoriesRoute,
	AdminIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	AdminRoute: AdminRoute._addFileChildren(AdminRouteChildren),
	AuthRoute,
	CartRoute,
	CheckoutRoute,
	DailyComboRoute,
	ForgotPasswordRoute,
	KiranaEssentialsRoute,
	OrdersRoute,
	SearchRoute,
	ShopFreshRoute,
	WishlistRoute,
	CategorySlugRoute,
	ProductSlugRoute
};
var routeTree = Route$22._addFileChildren(rootRouteChildren)._addFileTypes();
//#endregion
//#region src/router.tsx
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
