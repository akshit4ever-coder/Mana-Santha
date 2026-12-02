import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-BvGaYObg.mjs";
import { n as useAuth } from "./auth-xpKw26Cp.mjs";
import { _ as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { I as HeartHandshake, K as ChevronRight, V as CreditCard, a as Truck, et as ArrowRight, f as Tag, q as ChevronLeft, t as X, v as ShieldCheck } from "../_libs/lucide-react.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-n44z35uC.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { g as useCategories, n as Header, o as getActiveCombo, p as useAddComboToCart, t as Footer, x as useShopFreshProducts, y as useProducts } from "./Footer-O0HZQW-f.mjs";
import { t as ProductCard } from "./ProductCard-DV_FA7dE.mjs";
import { t as getComboItemDisplayMeta } from "./combo-item-display-rnerdD7R.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DzWrz5VM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function FestivalHero({ title, subtitle, bannerImage, mobileBannerImage, badge, ctaLabel, ctaRoute }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "\n        relative mt-3\n        w-full max-w-none\n        mx-0\n        overflow-hidden\n        shadow-sm\n        sm:mx-auto sm:max-w-[1400px] sm:rounded-[20px]\n        md:rounded-[24px]\n      ",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full overflow-hidden bg-[#f5ead3]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("picture", {
				className: "block w-full",
				children: [mobileBannerImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("source", {
					media: "(max-width: 767px)",
					srcSet: mobileBannerImage
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: bannerImage,
					alt: badge ?? title ?? "Mana Santa",
					className: "\n              block\n              w-full\n              max-w-full\n              h-auto\n              object-contain\n              rounded-[7px]\n\n              sm:aspect-[16/6]\n              sm:h-auto\n              sm:object-cover\n              sm:rounded-[20px]\n\n              md:rounded-[24px]\n            "
				})]
			}), ctaRoute && ctaLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "\n              absolute\n              bottom-3 left-3\n\n              sm:bottom-5 sm:left-6\n              md:bottom-[8%] md:left-[5%]\n            ",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: ctaRoute,
					"aria-label": ctaLabel,
					className: "\n                inline-flex\n                items-center\n                gap-1\n                whitespace-nowrap\n                rounded-full\n                bg-[#F97316]\n\n                px-2.5\n                py-1.5\n                text-[10px]\n                leading-none\n                font-semibold\n                text-white\n\n                shadow-[0_4px_12px_rgba(249,115,22,0.15)]\n\n                transition\n                hover:bg-[#df5c17]\n\n                sm:gap-1.5\n                sm:px-3\n                sm:py-2\n                sm:text-xs\n              ",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sm:hidden",
							children: ctaLabel
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden sm:inline",
							children: ctaLabel
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3 sm:h-3.5 sm:w-3.5" })
					]
				})
			})]
		})
	});
}
var hero_banner_default = "./assets/hero_banner-DiGOEkg3.png";
var mobile_hero_image_default = "./assets/mobile_hero_image-CjM9wgD4.png";
function ComboOffer() {
	const { data: combo, isLoading } = useQuery({
		queryKey: ["active-combo"],
		queryFn: async () => await getActiveCombo()
	});
	const { user } = useAuth();
	const addCombo = useAddComboToCart(user?.id);
	const [isDetailsOpen, setIsDetailsOpen] = (0, import_react.useState)(false);
	const [addedToCart, setAddedToCart] = (0, import_react.useState)(false);
	const itemCount = (0, import_react.useMemo)(() => Number(combo?.combo_items?.length ?? 0), [combo]);
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-5 rounded-[24px] border border-[#dfead8] bg-[#f5fbf3] p-4 shadow-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-center text-sm font-semibold text-[#1a5b36]",
			children: "నేటి కాంబో"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-2 text-center text-sm text-[#5f6e62]",
			children: "క్రియాశీల కాంబో లోడ్ అవుతోంది…"
		})]
	});
	if (!combo) return null;
	const priceText = combo.offer_price ? `₹${combo.offer_price}` : `₹${combo.price}`;
	const mrpText = combo.offer_price ? `₹${combo.price}` : null;
	const savings = combo.offer_price ? Math.max(0, Number(combo.price ?? 0) - Number(combo.offer_price ?? 0)) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-5 relative rounded-[24px] border border-[#dfead8] bg-[#f4faf3] p-3 shadow-[0_12px_28px_rgba(16,185,129,0.10)] md:p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-3 flex items-center justify-between gap-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "inline-flex items-center gap-2 rounded-full bg-[#176B3A] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block h-2 w-2 rounded-full bg-white/90" }), "నేటి కాంబో"]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-4 md:flex-row md:items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative w-full shrink-0 overflow-hidden rounded-2xl border border-[#dfead8] bg-[#f8f9f3] md:w-52",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: combo.image_url || "/src/assets/combos/daily_combo_poster.png",
					alt: combo.name,
					className: "aspect-[4/3] w-full object-cover"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-1 flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-[18px] font-black text-[#114e2a] md:text-[26px]",
						children: combo.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-[#56665d]",
						children: [itemCount, " వస్తువులు కలిపి"]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-end gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[28px] font-black text-[#176B3A] md:text-[34px]",
								children: priceText
							}),
							mrpText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-base font-medium text-[#697669] line-through",
								children: mrpText
							}),
							savings > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "rounded-full bg-[#fff3cd] px-2 py-1 text-[11px] font-bold text-[#b45309]",
								children: [savings, " తగ్గింపు"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl border border-[#dfead8] bg-white/80 px-3 py-2 text-sm font-medium text-[#1d3a2d]",
						children: combo.description || "ఈరోజు ప్రత్యేక ఆఫర్"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-2 sm:flex-row sm:items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							onClick: () => {
								addCombo.mutate({
									comboId: combo.id,
									quantity: 1
								}, { onSuccess: () => setAddedToCart(true) });
							},
							disabled: combo.status !== "active" || addCombo.isLoading,
							className: "flex-1 rounded-full bg-[#176B3A] px-4 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#145a32] sm:flex-none",
							children: addedToCart ? "కార్ట్‌లో జోడించబడింది" : "కార్ట్‌కు జోడించండి"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							onClick: () => setIsDetailsOpen(true),
							className: "rounded-full border-[#cfe1d2] bg-white px-4 py-3 text-sm font-bold text-[#176B3A] hover:bg-[#f3faf5]",
							children: "వివరాలు చూడండి"
						})]
					})
				]
			})]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: isDetailsOpen,
		onOpenChange: setIsDetailsOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "sm:max-w-lg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
							className: "text-left text-2xl font-black text-[#114e2a]",
							children: combo.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Close",
							onClick: () => setIsDetailsOpen(false),
							className: "flex h-8 w-8 items-center justify-center rounded-full border border-[#dfead8] bg-white text-[#173522]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "text-left text-sm text-[#56665d]",
						children: "ఇందులో ఇవి ఉన్నాయి"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 space-y-2",
					children: combo.combo_items?.map((item, index) => {
						const meta = getComboItemDisplayMeta(item);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3 rounded-xl border border-[#edf3ea] bg-[#f8fbf7] px-3 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "min-w-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "truncate text-sm font-semibold text-[#173522]",
									children: meta.productName
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "shrink-0 text-right text-sm font-medium text-[#4d6155]",
								children: meta.quantityLabel
							})]
						}, item.id || `${combo.id}-${index}`);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
					className: "mt-4 sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-sm font-semibold text-[#176B3A]",
						children: [itemCount, " వస్తువులు కలిపి"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						onClick: () => {
							addCombo.mutate({
								comboId: combo.id,
								quantity: 1
							}, { onSuccess: () => {
								setAddedToCart(true);
								setIsDetailsOpen(false);
							} });
						},
						disabled: combo.status !== "active" || addCombo.isLoading,
						className: "rounded-full bg-[#176B3A] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#145a32]",
						children: addedToCart ? "కార్ట్‌లో జోడించబడింది" : "కార్ట్‌కు జోడించండి"
					})]
				})
			]
		})
	})] });
}
function TrustFeatures() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mt-3 px-1 md:px-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container mx-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-2 px-0 md:grid-cols-4 md:gap-3",
				children: [
					{
						icon: "🚚",
						title: "Same Day Delivery",
						subtitle: "Fresh groceries at your doorstep"
					},
					{
						icon: "🌿",
						title: "100% Fresh Quality",
						subtitle: "Farm to your family"
					},
					{
						icon: "🏷",
						title: "Best Prices",
						subtitle: "Everyday savings"
					},
					{
						icon: "♡",
						title: "Trusted by Families",
						subtitle: "Your neighborhood store"
					}
				].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-2 sm:gap-3 rounded-lg bg-[#FFF9EC] px-2.5 py-2 sm:py-3 shadow-sm md:px-3",
					style: { width: "100%" },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-[#F8F3E8] text-lg sm:text-xl font-medium text-[#176B3A]",
						children: item.icon
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-sm font-semibold text-[#173522]",
						children: item.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-1 text-xs sm:text-sm text-[#556955]",
						children: item.subtitle
					})] })]
				}, item.title))
			})
		})
	});
}
function FestivalCategorySlider({ categories }) {
	const trackRef = (0, import_react.useRef)(null);
	const scroll = (direction) => {
		trackRef.current?.scrollBy({
			left: direction * 260,
			behavior: "smooth"
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => scroll(-1),
				"aria-label": "Previous categories",
				className: "absolute left-2 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-black/5 md:flex",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-5 w-5 text-[#145c32]" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => scroll(1),
				"aria-label": "Next categories",
				className: "absolute right-2 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-black/5 md:flex",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-5 w-5 text-[#145c32]" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: trackRef,
				className: "scrollbar-none flex snap-x items-stretch gap-3 overflow-x-auto pb-2 sm:gap-4",
				children: categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/category/$slug",
					params: { slug: category.categorySlug },
					className: "group flex h-full w-[150px] shrink-0 snap-start flex-col overflow-hidden rounded-[18px] bg-white shadow-[0_5px_18px_rgba(34,73,44,0.08)] ring-1 ring-black/[0.04] transition hover:-translate-y-1 hover:shadow-[0_12px_25px_rgba(34,73,44,0.14)] sm:w-[175px] lg:w-[190px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "aspect-[1/0.88] overflow-hidden bg-[#f3f4ef]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: category.image,
							alt: category.name,
							loading: "lazy",
							className: "h-full w-full object-cover transition duration-500 group-hover:scale-105",
							onError: (event) => {
								event.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='350'%3E%3Crect width='400' height='350' fill='%23f2f4eb'/%3E%3Ccircle cx='200' cy='170' r='90' fill='%23d9ead3'/%3E%3C/svg%3E";
							}
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-1 flex-col justify-center px-3 py-3 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "line-clamp-2 min-h-[40px] text-sm font-bold leading-tight text-[#1c2c21]",
							children: category.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 line-clamp-1 text-[11px] text-[#7a847d]",
							children: category.description
						})]
					})]
				}, category.id ?? category.categorySlug))
			})
		]
	});
}
function FestivalOfferBanner({ targetRoute = "/" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative mt-5 overflow-hidden rounded-[24px] bg-gradient-to-r from-[#087d3c] via-[#15964a] to-[#f2b536] px-6 py-6 shadow-[0_12px_28px_rgba(20,95,44,0.12)] sm:px-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/10" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-20 right-40 h-40 w-40 rounded-full bg-white/10" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative flex flex-col items-start justify-between gap-5 md:flex-row md:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-white",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] font-black uppercase tracking-[0.25em] text-emerald-100",
							children: "Special Offers"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-1 text-2xl font-black sm:text-3xl",
							children: "Limited Time Deals"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 max-w-2xl text-sm text-white/90 sm:text-base",
							children: "Great prices on everyday grocery essentials — save on fresh produce and pantry staples."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: targetRoute,
					className: "inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#08733a] shadow-md transition hover:-translate-y-0.5",
					children: ["Shop Now", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
				})]
			})
		]
	});
}
function FestivalProducts({ products }) {
	const trackRef = (0, import_react.useRef)(null);
	const visibleProducts = (products ?? []).slice(0, 12);
	const scroll = (direction) => {
		trackRef.current?.scrollBy({
			left: direction * 500,
			behavior: "smooth"
		});
	};
	if (visibleProducts.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-[220px] items-center justify-center rounded-2xl border border-dashed border-[#dfe7d5] bg-white text-sm font-medium text-[#5d6d5f]",
		children: "Festival products will be available soon."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => scroll(-1),
				"aria-label": "Previous products",
				className: "absolute left-[-10px] top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-black/5 lg:flex",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-5 w-5 text-[#176b38]" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => scroll(1),
				"aria-label": "Next products",
				className: "absolute right-[-10px] top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-black/5 lg:flex",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-5 w-5 text-[#176b38]" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: trackRef,
				className: "scrollbar-none flex h-full gap-3 overflow-x-auto pb-3 sm:gap-4",
				children: visibleProducts.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full w-[185px] shrink-0 sm:w-[205px] lg:w-[220px]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product })
				}, product.id))
			})
		]
	});
}
var currentFestival = {
	name: "Mana Santa",
	title: "Mana Santa",
	bannerImage: hero_banner_default,
	categoryFallbackImage: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQyMCIgdmlld0JveD0iMCAwIDYwMCA0MjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPGRlZnM+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImZlc3RpdmFsR3JhZCIgeDE9IjQ4IiB5MT0iNDAiIHgyPSI0NjIiIHkyPSIzOTYiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI0ZGRjdFNiIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNGN0QyOEMiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSI2MDAiIGhlaWdodD0iNDIwIiByeD0iMjYiIGZpbGw9InVybCgjZmVzdGl2YWxHcmFkKSIvPgogIDxjaXJjbGUgY3g9IjEyMiIgY3k9IjExOCIgcj0iODAiIGZpbGw9IiNGNEJBNEEiIGZpbGwtb3BhY2l0eT0iMC42Ii8+CiAgPGNpcmNsZSBjeD0iNDcwIiBjeT0iMTAwIiByPSI1NCIgZmlsbD0iI0Y1RDE4QyIgZmlsbC1vcGFjaXR5PSIwLjkiLz4KICA8cGF0aCBkPSJNMTY4IDI5MEMxNjggMjE4LjcxIDIyNS43MSAxNjEgMjk3IDE2MUgzMDNDMzc0LjI5IDE2MSA0MzIgMjE4LjcxIDQzMiAyOTBWMzE1SDE2OFYyOTBaIiBmaWxsPSIjRTU5QTM1IiBmaWxsLW9wYWNpdHk9IjAuODIiLz4KICA8cGF0aCBkPSJNMjEwIDE3OEMyMTAgMTM4LjIzNSAyNDIuMjM1IDEwNiAyODIgMTA2SDMxNEMzNTMuNzY1IDEwNiAzODYgMTM4LjIzNSAzODYgMTc4VjIxOEgyMTBWMTc4WiIgZmlsbD0iI0QxN0QyQSIgZmlsbC1vcGFjaXR5PSIwLjc2Ii8+CiAgPHBhdGggZD0iTTIzMiAxMjBMMzAwIDYwTDM2OCAxMjAiIHN0cm9rZT0iI0EzNUQxQSIgc3Ryb2tlLXdpZHRoPSIxOCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+CiAgPHBhdGggZD0iTTMwMCAyMTRWMzM0IiBzdHJva2U9IiNBMzVEMUEiIHN0cm9rZS13aWR0aD0iMTYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgogIDxwYXRoIGQ9Ik0yNTcgMjYwTDMwMCAyMTdMMzQzIDI2MCIgc3Ryb2tlPSIjQTM1RDFBIiBzdHJva2Utd2lkdGg9IjE2IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KICA8cGF0aCBkPSJNMjI2IDMyNEwzMDAgMjgyTDM3NCAzMjQiIHN0cm9rZT0iI0EzNUQxQSIgc3Ryb2tlLXdpZHRoPSIxNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+CiAgPHRleHQgeD0iMTAyIiB5PSIzNzIiIGZpbGw9IiM3QTQzMTIiIGZvbnQtc2l6ZT0iMzQiIGZvbnQtd2VpZ2h0PSI3MDAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiI+RmVzdGl2ZSBFc3NlbnRpYWxzPC90ZXh0Pgo8L3N2Zz4K"
};
function Home() {
	const { data: categories = [] } = useCategories();
	/**
	* Normalize category name for matching.
	*/
	const normalize = (value) => String(value ?? "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, " ").trim();
	const { data: allProducts = [], isLoading: productsLoading } = useProducts({ limit: 60 });
	const { data: shopFreshProducts = [], isLoading: shopFreshLoading } = useShopFreshProducts();
	/**
	* Find an existing category from Supabase.
	*
	* We NEVER create fake categories.
	*/
	const findCategory = (...keywords) => {
		const normalizedKeywords = keywords.map(normalize);
		return categories.find((category) => {
			const name = normalize(category.name);
			const slug = normalize(category.slug);
			return normalizedKeywords.some((keyword) => name.includes(keyword) || slug.includes(keyword));
		});
	};
	const findSubcategory = (category, ...keywords) => {
		if (!category?.subcategories?.length) return null;
		const normalizedKeywords = keywords.map(normalize);
		return category.subcategories.find((subcategory) => {
			const name = normalize(subcategory.name);
			const slug = normalize(subcategory.slug);
			return normalizedKeywords.some((keyword) => name.includes(keyword) || slug.includes(keyword));
		}) ?? null;
	};
	const findProductImage = (categoryName, subcategoryName) => {
		const targetCategory = normalize(categoryName);
		const targetSubcategory = normalize(subcategoryName ?? "");
		const product = allProducts.find((product) => {
			const productCategory = normalize(product.categories?.name ?? "");
			const productSubcategory = normalize(product.subcategories?.name ?? "");
			const productName = normalize(product.name ?? "");
			if (!targetCategory) return false;
			return productCategory.includes(targetCategory) || productSubcategory.includes(targetCategory) || productName.includes(targetCategory) || targetSubcategory && (productCategory.includes(targetSubcategory) || productSubcategory.includes(targetSubcategory) || productName.includes(targetSubcategory));
		});
		return product?.image_url || product?.product_variants?.find((variant) => variant.image_url)?.image_url || product?.product_variants?.[0]?.image_url || null;
	};
	/**
	* Festival category order.
	*
	* These are only displayed when the category actually exists
	* in your Supabase database.
	*/
	const categoryDefinitions = [
		{
			keywords: ["pooja", "puja"],
			fallbackName: "Pooja Essentials",
			description: "Everything for your pooja"
		},
		{
			keywords: ["sweet", "sweets"],
			fallbackName: "Sweets",
			description: "Traditional festive treats"
		},
		{
			keywords: [
				"dry fruit",
				"dry fruits",
				"nuts"
			],
			fallbackName: "Dry Fruits",
			description: "Healthy festive gifting"
		},
		{
			keywords: ["flower", "flowers"],
			fallbackName: "Flowers",
			description: "Fresh flowers for pooja"
		},
		{
			keywords: ["fruit", "fruits"],
			fallbackName: "Fruits",
			description: "Fresh festive fruits"
		},
		{
			keywords: ["coconut"],
			fallbackName: "Coconut",
			description: "Fresh coconut"
		},
		{
			keywords: [
				"incense",
				"camphor",
				"agarbatti"
			],
			fallbackName: "Incense & Camphor",
			description: "For peaceful rituals"
		},
		{
			keywords: ["oil", "edible oil"],
			fallbackName: "Edible Oils",
			description: "Everyday essentials"
		},
		{
			keywords: ["rice"],
			fallbackName: "Rice",
			description: "Quality rice varieties"
		}
	];
	const festivalCategories = categoryDefinitions.map((definition) => {
		const category = findCategory(...definition.keywords);
		if (!category) return null;
		return {
			id: category.id,
			name: definition.fallbackName || category.name,
			description: definition.description,
			categorySlug: category.slug,
			image: category.image_url || category.image || category.banner_url || currentFestival.categoryFallbackImage
		};
	}).filter(Boolean);
	const milkCategory = findCategory("milk & milk products", "milk", "milk products");
	const milkSubcategoryCards = (milkCategory ? [{
		keywords: ["ghee"],
		fallbackName: "Ghee",
		description: "Pure and rich ghee"
	}, {
		keywords: ["curd"],
		fallbackName: "Curd",
		description: "Fresh curd and dahi"
	}] : []).map((definition) => {
		const subcategory = findSubcategory(milkCategory, ...definition.keywords);
		if (!subcategory) return null;
		const productImage = findProductImage(definition.fallbackName, subcategory.name);
		return {
			id: subcategory.id,
			name: definition.fallbackName || subcategory.name,
			description: definition.description,
			categorySlug: milkCategory.slug,
			image: productImage || subcategory.image_url || milkCategory.image_url || milkCategory.image || milkCategory.banner_url || currentFestival.categoryFallbackImage
		};
	}).filter((entry) => {
		const normalizedEntryKey = String(entry?.id ?? entry?.categorySlug ?? "");
		return !festivalCategories.some((festivalCategory) => {
			return String(festivalCategory?.id ?? festivalCategory?.categorySlug ?? "") === normalizedEntryKey;
		});
	});
	festivalCategories.push(...milkSubcategoryCards);
	/**
	* Shop Fresh: real products from fresh/daily grocery categories only.
	* Deterministic, category-diverse, and not based on updated_at / latest insertion order.
	*/
	/**
	* Shop Fresh section uses the actual Supabase category data.
	* This keeps it distinct from Handpicked and avoids fallback product noise.
	*/
	const shopFreshIds = new Set(shopFreshProducts.map((product) => product.id));
	/**
	* Handpicked products should be a broader daily-grocery mix, intentionally distinct from Shop Fresh.
	*/
	const handpickedProducts = (() => {
		const allowedCategoryKeywords = [
			"fruit",
			"vegetable",
			"rice",
			"atta",
			"flour",
			"dal",
			"pulse",
			"oil",
			"milk",
			"dairy",
			"egg",
			"spice",
			"masala",
			"snack",
			"biscuit",
			"beverage",
			"breakfast",
			"dry fruit",
			"dry fruits",
			"cereal",
			"grain",
			"tea",
			"coffee",
			"ghee",
			"butter",
			"curd",
			"yogurt",
			"sugar",
			"salt",
			"household",
			"cleaning",
			"soap",
			"detergent",
			"toilet",
			"personal care",
			"shampoo",
			"cream",
			"toothpaste",
			"laundry",
			"coconut"
		];
		const excludedKeywords = [
			"book",
			"books",
			"notebook",
			"school",
			"stationery",
			"pen",
			"pencil",
			"copy",
			"register",
			"graph",
			"paper",
			"diary",
			"marker",
			"sharpener",
			"scale",
			"eraser",
			"exam",
			"textbook"
		];
		const candidates = allProducts.filter((product) => {
			if (product.is_active === false) return false;
			if (product.deleted_at || product.is_deleted) return false;
			if (shopFreshIds.has(product.id)) return false;
			const combined = `${normalize(product.categories?.name)} ${normalize(product.subcategories?.name)} ${normalize(product.name)} ${normalize(product.brand)}`;
			if (!combined) return false;
			if (excludedKeywords.some((keyword) => combined.includes(keyword))) return false;
			return allowedCategoryKeywords.some((keyword) => combined.includes(keyword));
		});
		const grouped = /* @__PURE__ */ new Map();
		candidates.forEach((product) => {
			const categoryKey = normalize(product.categories?.name || product.subcategories?.name || "other");
			if (!grouped.has(categoryKey)) grouped.set(categoryKey, []);
			grouped.get(categoryKey).push(product);
		});
		const selected = [];
		const seen = /* @__PURE__ */ new Set();
		Array.from(grouped.keys()).sort((a, b) => a.localeCompare(b)).forEach((categoryKey) => {
			grouped.get(categoryKey).slice().sort((a, b) => String(a.name ?? "").localeCompare(String(b.name ?? ""))).slice(0, 2).forEach((item) => {
				if (selected.length >= 10) return;
				if (!seen.has(item.id)) {
					seen.add(item.id);
					selected.push(item);
				}
			});
		});
		if (selected.length < 6) candidates.filter((product) => !seen.has(product.id)).sort((a, b) => `${normalize(a.categories?.name || "")} ${normalize(a.name || "")}`.localeCompare(`${normalize(b.categories?.name || "")} ${normalize(b.name || "")}`)).slice(0, 10 - selected.length).forEach((product) => {
			if (selected.length >= 10) return;
			selected.push(product);
		});
		return selected.slice(0, 10);
	})();
	/**
	* Use actual grocery category pages as the primary CTA destinations.
	* We avoid forcing the homepage to only point at a Pooja category.
	*/
	const poojaCategory = findCategory("pooja", "puja");
	const kiranaCategory = findCategory("kirana", "essentials", "household", "grocery");
	const groceryCategory = findCategory("rice", "atta", "dal", "oil", "spice", "dairy");
	const heroRoute = (poojaCategory ? `/category/${poojaCategory.slug}` : "") || (kiranaCategory ? `/category/${kiranaCategory.slug}` : "") || (groceryCategory ? `/category/${groceryCategory.slug}` : "") || "/kirana-essentials";
	const categoryViewAllRoute = poojaCategory ? `/category/${poojaCategory.slug}` : kiranaCategory ? `/category/${kiranaCategory.slug}` : "/kirana-essentials";
	const benefits = [
		{
			icon: Truck,
			title: "Same Day Delivery",
			subtitle: "Across Your Area"
		},
		{
			icon: ShieldCheck,
			title: "Fresh & Quality",
			subtitle: "Products"
		},
		{
			icon: Tag,
			title: "Best Prices",
			subtitle: "Everyday"
		},
		{
			icon: CreditCard,
			title: "Secure Payments",
			subtitle: "COD & UPI"
		},
		{
			icon: HeartHandshake,
			title: "Trusted by",
			subtitle: "Local Families"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-[#faf9f5] text-[#17251b]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto w-full max-w-[1500px] px-3 pb-10 sm:px-5 lg:px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FestivalHero, {
						bannerImage: hero_banner_default,
						mobileBannerImage: mobile_hero_image_default
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComboOffer, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrustFeatures, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex items-center justify-between gap-4 px-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl font-black tracking-tight text-[#155d32] sm:text-[30px]",
								children: "Shop by Festival Needs"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-[#657267]",
								children: "Everything you need for your celebrations"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: categoryViewAllRoute,
								className: "flex items-center gap-1 text-sm font-bold text-[#176b38]",
								children: ["View All", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FestivalCategorySlider, { categories: festivalCategories.length > 0 ? festivalCategories : categoryDefinitions.slice(0, 6).map((d) => ({
							id: d.fallbackName,
							name: d.fallbackName,
							description: d.description,
							categorySlug: void 0,
							image: currentFestival.categoryFallbackImage
						})) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FestivalOfferBanner, { targetRoute: heroRoute }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-6 rounded-[24px] border border-[#e7efd9] bg-[#f4faf2] px-4 py-5 sm:px-6 sm:py-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-4 flex items-end justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-bold uppercase tracking-[0.22em] text-[#e97920]",
									children: "SHOP FRESH"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-1 text-2xl font-black tracking-tight text-[#155d32] sm:text-[30px]",
									children: "Fresh Picks for Every Day"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-[#66736a]",
									children: "Fresh fruits, vegetables and everyday essentials from your local Mana Santa store"
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/shop-fresh",
								className: "flex items-center gap-1 text-sm font-bold text-[#176b38]",
								children: ["View All", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
							})]
						}), shopFreshLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6",
							children: Array.from({ length: 6 }).map((_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-[280px] animate-pulse rounded-2xl bg-white" }, index))
						}) : shopFreshProducts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex min-h-[150px] items-center justify-center rounded-2xl border border-dashed border-[#dfe7d5] bg-white text-sm font-medium text-[#5d6d5f]",
							children: "No fresh products available right now."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FestivalProducts, { products: shopFreshProducts })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "mt-5 hidden rounded-[24px] bg-[#087c3b] p-2 lg:block",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5",
							children: benefits.map(({ icon: Icon, title, subtitle }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 rounded-[18px] border border-white/15 bg-white/10 px-4 py-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5 text-white" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm font-bold text-white",
									children: title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-0.5 text-xs text-white/75",
									children: subtitle
								})] })]
							}, title))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-6 rounded-[24px] border border-[#e2ebd5] bg-[#f7f9f3] px-4 py-5 sm:px-6 sm:py-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-4 flex items-end justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-bold uppercase tracking-[0.22em] text-[#e97920]",
									children: "Handpicked for you"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-1 text-2xl font-black tracking-tight text-[#155d32] sm:text-[30px]",
									children: "Handpicked for You"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-[#66736a]",
									children: "Daily essentials picked from your local Mana Santa store"
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/kirana-essentials",
								className: "flex items-center gap-1 text-sm font-bold text-[#176b38]",
								children: ["View All", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
							})]
						}), productsLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6",
							children: Array.from({ length: 6 }).map((_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-[280px] animate-pulse rounded-2xl bg-white" }, index))
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FestivalProducts, { products: handpickedProducts })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "relative mt-6 overflow-hidden rounded-[24px] border border-[#d5eab7] bg-gradient-to-r from-[#eff9df] via-[#f7f7d9] to-[#e1f3c8] px-5 py-7 sm:px-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10 flex flex-col items-start justify-between gap-5 md:flex-row md:items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-2 inline-flex rounded-full border border-[#a7d493] bg-white/60 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#28723b]",
									children: "Daily Essentials"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-2xl font-black tracking-tight text-[#276638] sm:text-3xl",
									children: "for a Happier Home"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-[#55705a] sm:text-base",
									children: "Fresh Groceries\xA0 | \xA0Premium Brands\xA0 | \xA0Local Favourites"
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/kirana-essentials",
								className: "inline-flex items-center gap-2 rounded-full bg-[#087c3b] px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-[#066d34]",
								children: ["Shop Now", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { Home as component };
