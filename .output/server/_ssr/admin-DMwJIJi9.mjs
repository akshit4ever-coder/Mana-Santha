import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-BvGaYObg.mjs";
import { a as supabase } from "./client-CgxpJSBq.mjs";
import { n as useAuth } from "./auth-xpKw26Cp.mjs";
import { t as Input } from "./input-Ceah8uUG.mjs";
import { t as Label } from "./label-CWAXRbd-.mjs";
import { _ as Link, p as Outlet, u as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { A as LoaderCircle, D as Mail, K as ChevronRight, M as LayoutDashboard, P as Image, Q as Bike, R as Eye, X as ChartNoAxesColumn, Z as Boxes, d as Ticket, f as Tag, g as ShoppingBag, k as Lock, o as TriangleAlert, p as Store, r as Users, v as ShieldCheck, w as Package, y as Settings, z as EyeOff } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-DMwJIJi9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var adminSupabase = supabase;
var NAV_ITEMS = [
	{
		to: "/admin",
		label: "Dashboard",
		icon: LayoutDashboard,
		exact: true
	},
	{
		to: "/admin/products",
		label: "Products",
		icon: Package
	},
	{
		to: "/admin/categories",
		label: "Categories",
		icon: Tag
	},
	{
		to: "/admin/subcategories",
		label: "Subcategories",
		icon: Boxes
	},
	{
		to: "/admin/banners",
		label: "Banners",
		icon: Image
	},
	{
		to: "/admin/coupons",
		label: "Coupons",
		icon: Ticket
	},
	{
		to: "/admin/customers",
		label: "Customers",
		icon: Users
	},
	{
		to: "/admin/orders",
		label: "Orders",
		icon: ShoppingBag
	},
	{
		to: "/admin/inventory",
		label: "Inventory",
		icon: Boxes
	},
	{
		to: "/admin/combos",
		label: "Daily Vegetable Combo",
		icon: Package
	},
	{
		to: "/admin/delivery",
		label: "Delivery",
		icon: Bike
	},
	{
		to: "/admin/reports",
		label: "Reports",
		icon: ChartNoAxesColumn
	},
	{
		to: "/admin/settings",
		label: "Settings",
		icon: Settings
	}
];
function AdminLoginForm() {
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const handleAdminLogin = async (e) => {
		e.preventDefault();
		const trimmedEmail = email.trim().toLowerCase();
		if (!trimmedEmail) {
			toast.error("Please enter your admin email");
			return;
		}
		if (!password) {
			toast.error("Please enter your password");
			return;
		}
		setLoading(true);
		try {
			const { data, error } = await adminSupabase.auth.signInWithPassword({
				email: trimmedEmail,
				password
			});
			if (error) {
				console.error("Admin login error:", error.message);
				throw new Error(error.message);
			}
			if (!data.session) throw new Error("Login failed — no session created.");
			const { data: roleData, error: roleError } = await adminSupabase.from("user_roles").select("role").eq("user_id", data.user.id).eq("role", "admin").maybeSingle();
			if (roleError || !roleData) {
				await supabase.auth.signOut();
				throw new Error("You are not authorized to access the Admin Panel.");
			}
			toast.success("Welcome, Admin! 🛡️");
		} catch (err) {
			toast.error(err.message || "Invalid admin credentials");
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "border-b border-slate-700 bg-slate-900/90 px-4 py-4 shadow-sm backdrop-blur-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-6xl items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold uppercase tracking-[0.2em] text-amber-400",
					children: "Mana Santa"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-lg font-semibold text-white",
					children: "Admin Panel"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "text-sm text-slate-300 transition hover:text-white",
					children: "← Storefront"
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "flex-1 flex items-center justify-center px-4 py-12",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-full max-w-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-slate-700 bg-slate-800/80 backdrop-blur-xl p-8 shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-6 flex flex-col items-center text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-400 shadow-lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-7 w-7" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-2xl font-bold text-white",
									children: "Admin Login"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-slate-400 mt-1",
									children: "Authorized personnel only"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleAdminLogin,
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "admin-email",
									className: "text-xs font-semibold text-slate-400 uppercase tracking-wider",
									children: "Admin Email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative mt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "admin-email",
										type: "email",
										placeholder: "manasanta2026@gmail.com",
										required: true,
										value: email,
										onChange: (e) => setEmail(e.target.value),
										className: "pl-10 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500/30"
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "admin-password",
									className: "text-xs font-semibold text-slate-400 uppercase tracking-wider",
									children: "Password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative mt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "admin-password",
										type: showPassword ? "text" : "password",
										placeholder: "Enter admin password",
										required: true,
										value: password,
										onChange: (e) => setPassword(e.target.value),
										className: "pr-10 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500/30"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white",
										onClick: () => setShowPassword(!showPassword),
										tabIndex: -1,
										children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "submit",
									disabled: loading,
									className: "w-full rounded-full py-5 text-base font-semibold bg-amber-500 hover:bg-amber-600 text-black",
									children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "mr-2 h-4 w-4" }), "Sign in to Admin Panel"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6 pt-4 border-t border-slate-700",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								className: "flex items-center justify-center gap-1 text-xs text-slate-400 hover:text-white transition-colors",
								children: "← Back to Store"
							})
						})
					]
				})
			})
		})]
	});
}
function AdminLayout() {
	const { user, isAdmin, loading, signOut } = useAuth();
	const [adminUser, setAdminUser] = (0, import_react.useState)(null);
	const [adminLoading, setAdminLoading] = (0, import_react.useState)(true);
	const [adminIsAdmin, setAdminIsAdmin] = (0, import_react.useState)(false);
	const path = useRouterState({ select: (s) => s.location.pathname });
	(0, import_react.useEffect)(() => {
		let mounted = true;
		(async () => {
			try {
				const { data } = await adminSupabase.auth.getSession();
				if (!mounted) return;
				setAdminUser(data.session?.user ?? null);
				setAdminLoading(false);
				if (data.session?.user) try {
					const res = await adminSupabase.from("user_roles").select("role").eq("user_id", data.session.user.id).eq("role", "admin").maybeSingle();
					if (!mounted) return;
					setAdminIsAdmin(!!res.data);
				} catch (e) {
					if (!mounted) return;
					setAdminIsAdmin(false);
				}
			} catch (e) {
				if (!mounted) return;
				setAdminLoading(false);
			}
		})();
		const { data: sub } = adminSupabase.auth.onAuthStateChange((_, s) => {
			setAdminUser(s?.user ?? null);
			if (s?.user) (async () => {
				try {
					const res = await adminSupabase.from("user_roles").select("role").eq("user_id", s.user.id).eq("role", "admin").maybeSingle();
					setAdminIsAdmin(!!res.data);
				} catch {
					setAdminIsAdmin(false);
				}
			})();
			else setAdminIsAdmin(false);
		});
		return () => {
			mounted = false;
			try {
				if (sub && sub.subscription && typeof sub.subscription.unsubscribe === "function") sub.subscription.unsubscribe();
			} catch (e) {
				console.warn("Failed to unsubscribe admin auth listener", e);
			}
		};
	}, []);
	const effectiveIsAdmin = isAdmin || adminIsAdmin;
	(0, import_react.useEffect)(() => {
		if (!effectiveIsAdmin) return;
		console.debug("Admin realtime: subscribing to orders channel — effectiveIsAdmin=", effectiveIsAdmin);
		const channel = adminSupabase.channel("public:orders").on("postgres_changes", {
			event: "INSERT",
			schema: "public",
			table: "orders"
		}, (payload) => {
			try {
				console.debug("Admin realtime: received payload for orders INSERT", payload);
				const order = payload.new ?? payload.record ?? payload;
				const short = `Order #${order.id} — ${order.total ? `₹${order.total}` : ""}`;
				toast.success(`New order received: ${short}`);
				if (typeof window !== "undefined" && "Notification" in window) {
					if (Notification.permission === "granted") new Notification("New Order", { body: short });
					else if (Notification.permission !== "denied") Notification.requestPermission().then((perm) => {
						if (perm === "granted") new Notification("New Order", { body: short });
					});
				}
			} catch (e) {
				console.warn("Failed to process order notification", e);
			}
		}).subscribe();
		console.debug("Admin realtime: subscribe() returned", channel);
		return () => {
			try {
				if (channel && typeof channel.unsubscribe === "function") channel.unsubscribe();
			} catch (e) {
				console.warn("Failed to unsubscribe admin realtime channel", e);
			}
		};
	}, [effectiveIsAdmin]);
	if (loading || adminLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" })
	});
	if (!user && !adminUser) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminLoginForm, {});
	if (!effectiveIsAdmin) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-slate-50 flex flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "border-b border-slate-200 bg-white px-4 py-4 shadow-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-6xl items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600",
					children: "Admin"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-lg font-semibold text-slate-900",
					children: "Access Denied"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "text-sm font-medium text-slate-600 hover:text-slate-900",
					children: "Back to storefront"
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "flex-1 flex items-center justify-center p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-md w-full text-center space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-10 w-10 text-destructive" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-3xl font-bold mb-2",
						children: "403 Access Denied"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground",
						children: "You are not authorized to access the Admin Panel. This area is restricted to administrators only."
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row items-center justify-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							className: "w-full sm:w-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								children: "Return to Home"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: async () => {
								await signOut();
							},
							className: "w-full sm:w-auto",
							children: "Sign Out / Switch Account"
						})]
					})
				]
			})
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-slate-50 text-slate-900",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-h-screen flex-col lg:flex-row",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "border-b border-slate-200 bg-white lg:sticky lg:top-0 lg:h-screen lg:w-72 lg:border-b-0 lg:border-r",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-slate-200 px-4 py-4 lg:px-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-600",
							children: "Mana Santa"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-semibold text-slate-900",
							children: "Admin Panel"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "hidden rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-medium text-emerald-700 lg:inline-flex",
							children: "v1"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "flex flex-col gap-1 p-3 lg:p-4",
						children: NAV_ITEMS.map((n) => {
							const active = n.exact ? path === n.to : path.startsWith(n.to) && n.to !== "/admin";
							const exactActive = n.exact && path === "/admin";
							const isActive = n.exact ? exactActive : active;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: n.to,
								className: `flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isActive ? "bg-emerald-600 text-white shadow-sm" : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(n.icon, { className: "h-4 w-4" }), n.label]
								}), isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3.5 w-3.5 opacity-80" })]
							}, n.to);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-t border-slate-200 px-3 py-3 lg:px-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-sm font-medium text-emerald-700 transition-colors hover:border-emerald-300 hover:bg-emerald-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "h-4 w-4" }), "Back to Store"]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-auto border-t border-slate-200 px-4 py-4 lg:px-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "Signed in as"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 truncate text-sm font-medium text-slate-800",
							children: (adminUser && adminUser.email) ?? user?.email
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-1 flex-col",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
					className: "border-b border-slate-200 bg-white/90 px-4 py-4 backdrop-blur-sm lg:px-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold uppercase tracking-[0.2em] text-slate-500",
							children: "Dashboard"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-1 text-2xl font-bold text-slate-900",
							children: path === "/admin" ? "Overview" : NAV_ITEMS.find((item) => item.to !== "/admin" && path.startsWith(item.to))?.label ?? "Admin"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/",
								className: "inline-flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700 transition hover:border-emerald-300 hover:bg-emerald-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "h-4 w-4" }), "View Store"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: async () => {
									await signOut();
								},
								className: "rounded-md border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100",
								children: "Sign out"
							})]
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "flex-1 p-4 lg:p-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto max-w-7xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
					})
				})]
			})]
		})
	});
}
//#endregion
export { AdminLayout as component };
