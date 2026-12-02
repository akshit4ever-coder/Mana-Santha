import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-BvGaYObg.mjs";
import { a as supabase } from "./client-CgxpJSBq.mjs";
import { n as useAuth } from "./auth-xpKw26Cp.mjs";
import { t as Input } from "./input-Ceah8uUG.mjs";
import { t as Label } from "./label-CWAXRbd-.mjs";
import { _ as Link, v as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { A as LoaderCircle, E as MapPin, n as Wallet } from "../_libs/lucide-react.mjs";
import { n as formatINR } from "./format-S14ZKO36.mjs";
import { n as isComboStatusActive, t as isComboCurrentlyValid } from "./combo-status-ZLFuf1cU.mjs";
import { E as validateRiceRule, T as validateLargeOilRule, h as useCart, i as RICE_LIMIT_MESSAGE, l as getOrderCutoffStatus, n as Header, r as LARGE_OIL_LIMIT_MESSAGE, s as getCartOrderSummary, t as Footer } from "./Footer-O0HZQW-f.mjs";
import { a as validateVariantAvailability, n as getCartItemValidationDetail, r as isProductAvailable } from "./product-availability-DDKmn3HG.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/checkout-xwZmdgWh.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STORE_LOCATION = processModule.env.STORE_LOCATION || "Tadikalapudi, Eluru, Andhra Pradesh, India";
var STORE_LAT = processModule.env.STORE_LAT ? Number(processModule.env.STORE_LAT) : 17.0108658;
var STORE_LNG = processModule.env.STORE_LNG ? Number(processModule.env.STORE_LNG) : 81.205843;
var DELIVERY_RADIUS_KM = Number(processModule.env.DELIVERY_RADIUS_KM) || 6;
var VILLAGES = [
	{
		name: "Gollagudem",
		lat: 17.0215,
		lng: 81.215
	},
	{
		name: "Narayanapuram",
		lat: 17.023,
		lng: 81.2165
	},
	{
		name: "Uppalapadu",
		lat: 17.025685,
		lng: 81.218346
	},
	{
		name: "sayampalem",
		lat: 17.025685,
		lng: 81.218346
	},
	{
		name: "Adamilli",
		lat: 17.035,
		lng: 81.24
	}
];
var toRad = (v) => v * Math.PI / 180;
var distanceKm = (lat1, lon1, lat2, lon2) => {
	const R = 6371;
	const dLat = toRad(lat2 - lat1);
	const dLon = toRad(lon2 - lon1);
	const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
	return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
};
var lookupLocalVillage = (query) => {
	if (!query) return null;
	const q = String(query).trim().toLowerCase();
	if (!q) return null;
	for (const v of VILLAGES) if (v.name.toLowerCase() === q) return v;
	for (const v of VILLAGES) if (v.name.toLowerCase().includes(q) || q.includes(v.name.toLowerCase())) return v;
	return null;
};
var findNearestVillage = (lat, lng, maxDistanceKm = 3) => {
	let nearest = null;
	let bestDist = Infinity;
	for (const v of VILLAGES) {
		const d = distanceKm(lat, lng, v.lat, v.lng);
		if (d < bestDist) {
			bestDist = d;
			nearest = v;
		}
	}
	return bestDist <= maxDistanceKm ? nearest : null;
};
function Checkout() {
	const { user } = useAuth();
	const { data: cart } = useCart(user?.id);
	const navigate = useNavigate();
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [addr, setAddr] = (0, import_react.useState)({
		full_name: "",
		phone: "",
		line1: "",
		line2: "",
		city: "",
		state: "",
		pincode: ""
	});
	const [savedAddresses, setSavedAddresses] = (0, import_react.useState)([]);
	const [selectedAddressId, setSelectedAddressId] = (0, import_react.useState)(null);
	const [deliveryAvailable, setDeliveryAvailable] = (0, import_react.useState)(null);
	const [deliveryError, setDeliveryError] = (0, import_react.useState)(null);
	const [deliveryDistance, setDeliveryDistance] = (0, import_react.useState)(null);
	const [addressNotFound, setAddressNotFound] = (0, import_react.useState)(false);
	const [checkingDelivery, setCheckingDelivery] = (0, import_react.useState)(false);
	const checkAbortRef = (0, import_react.useRef)(null);
	const checkRequestIdRef = (0, import_react.useRef)(0);
	const storeCoordsRef = (0, import_react.useRef)(null);
	const currentLocationCoordsRef = (0, import_react.useRef)(null);
	const [currentLocationCoords, setCurrentLocationCoords] = (0, import_react.useState)(null);
	const sanitizeLine1 = (value) => {
		const parts = String(value).split(",").map((s) => s.trim()).filter(Boolean);
		if (parts.length <= 2) return {
			line1: parts.join(", "),
			line2: ""
		};
		return {
			line1: parts.slice(0, 2).join(", "),
			line2: parts.slice(2).join(", ")
		};
	};
	const clearCurrentLocation = () => {
		currentLocationCoordsRef.current = null;
		setCurrentLocationCoords(null);
		setDeliveryAvailable(null);
		setDeliveryDistance(null);
		setDeliveryError(null);
	};
	const stripAdminSuffix = (value) => String(value).replace(/\s*\b(village|hamlet|mandal|panchayat|ward|colony)\b\s*/gi, " ").replace(/\s+/g, " ").trim();
	const restoreSavedAddressLocation = (savedAddress) => {
		if (!(savedAddress && savedAddress.latitude != null && savedAddress.longitude != null && String(savedAddress.latitude).trim() !== "" && String(savedAddress.longitude).trim() !== "")) return false;
		const latitude = Number(savedAddress.latitude);
		const longitude = Number(savedAddress.longitude);
		const nextCoords = {
			lat: latitude,
			lng: longitude,
			accuracy: savedAddress.location_accuracy == null ? null : Number(savedAddress.location_accuracy)
		};
		currentLocationCoordsRef.current = nextCoords;
		setCurrentLocationCoords(nextCoords);
		const distance = distanceKm(STORE_LAT, STORE_LNG, latitude, longitude);
		const available = distance <= DELIVERY_RADIUS_KM;
		setDeliveryDistance(distance);
		setDeliveryAvailable(available);
		setDeliveryError(null);
		return true;
	};
	const parseReverseGeocodedAddress = (body) => {
		const geocoding = (body?.features?.[0])?.properties?.geocoding ?? null;
		const legacyAddress = body?.address ?? {};
		const source = geocoding || legacyAddress;
		if (!source || Object.keys(source).length === 0) return null;
		const houseNumber = source.house_number ?? source.housenumber ?? "";
		const street = source.street ?? source.road ?? source.name ?? "";
		const locality = source.locality ?? "";
		const district = source.district ?? source.city_district ?? source.state_district ?? "";
		const city = source.city ?? "";
		const town = source.town ?? "";
		const village = source.village ?? "";
		const county = source.county ?? "";
		const municipality = source.municipality ?? "";
		const suburb = source.suburb ?? "";
		const neighbourhood = source.neighbourhood ?? "";
		const state = source.state ?? "";
		const postcode = source.postcode ?? source.postalcode ?? "";
		const line1Base = [houseNumber, street].filter(Boolean).join(", ").trim();
		const line2Value = [
			neighbourhood,
			suburb,
			locality
		].filter(Boolean).find((value) => value && value !== city && value !== town && value !== village && value !== municipality) || "";
		const cityCandidates = [
			town,
			municipality,
			city,
			locality,
			suburb,
			neighbourhood,
			village,
			district,
			county
		].filter(Boolean);
		const normalizeCityCandidate = (value) => stripAdminSuffix(String(value).trim().replace(/\s+/g, " "));
		const cityPriority = cityCandidates.map((value) => normalizeCityCandidate(value)).filter(Boolean).filter((value) => {
			const normalized = value.toLowerCase();
			return !normalized.includes("village") && !normalized.includes("hamlet") && !normalized.includes("mandal") && !normalized.includes("panchayat") && !normalized.includes("ward") && !normalized.includes("colony");
		});
		const line2CityHint = normalizeCityCandidate(line2Value);
		const selectedCity = stripAdminSuffix(cityPriority[0] || line2CityHint || cityCandidates[0] || "");
		let line1 = sanitizeLine1(line1Base).line1 || line1Base;
		const line2 = stripAdminSuffix((line2Value && line2Value !== selectedCity ? line2Value : "").trim());
		if (!line1 && body?.display_name) {
			const segs = String(body.display_name).replace(/\s*,\s*India\s*$/i, "").split(",").map((s) => s.trim()).filter(Boolean);
			line1 = segs.slice(0, 2).join(", ");
			if (!line1) line1 = segs[0] || "";
		}
		return {
			line1: stripAdminSuffix(sanitizeLine1(line1).line1 || line1),
			line2: stripAdminSuffix(line2),
			city: stripAdminSuffix(selectedCity || city || town || village || municipality || district || county || ""),
			state: stripAdminSuffix(state),
			pincode: postcode
		};
	};
	const distanceKm = (lat1, lon1, lat2, lon2) => {
		const toRad = (v) => v * Math.PI / 180;
		const R = 6371;
		const dLat = toRad(lat2 - lat1);
		const dLon = toRad(lon2 - lon1);
		const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
		return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
	};
	const checkDeliveryAvailability = async (addressQuery) => {
		if (!addressQuery || addressQuery.trim().length === 0) {
			setDeliveryAvailable(null);
			setAddressNotFound(false);
			setDeliveryDistance(null);
			setDeliveryError(null);
			return null;
		}
		const requestId = ++checkRequestIdRef.current;
		if (checkAbortRef.current) checkAbortRef.current.abort();
		const ac = new AbortController();
		checkAbortRef.current = ac;
		setCheckingDelivery(true);
		try {
			if (!storeCoordsRef.current) if (typeof STORE_LAT === "number" && typeof STORE_LNG === "number") storeCoordsRef.current = {
				lat: STORE_LAT,
				lng: STORE_LNG
			};
			else {
				const sres = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(STORE_LOCATION)}&format=json&limit=1`, { signal: ac.signal });
				if (!sres.ok) throw new Error("Failed to geocode store location");
				const sbody = await sres.json();
				if (!sbody || sbody.length === 0) throw new Error("Unable to resolve store location");
				storeCoordsRef.current = {
					lat: Number(sbody[0].lat),
					lng: Number(sbody[0].lon)
				};
			}
			const geocodeOnce = async (qstr) => {
				const q = encodeURIComponent(qstr);
				console.debug("Geocoding query:", qstr);
				const r = await fetch(`https://nominatim.openstreetmap.org/search?q=${q}&format=json&limit=1&addressdetails=1`, { signal: ac.signal });
				if (!r.ok) throw new Error(`Geocode failed: ${r.status}`);
				const b = await r.json();
				console.debug("Nominatim response for query:", qstr, b);
				return b && b.length > 0 ? b[0] : null;
			};
			const storeLat = storeCoordsRef.current?.lat ?? STORE_LAT;
			const storeLng = storeCoordsRef.current?.lng ?? STORE_LNG;
			const gpsCustomerCoords = currentLocationCoordsRef.current;
			if (gpsCustomerCoords) {
				const customerLat = gpsCustomerCoords.lat;
				const customerLng = gpsCustomerCoords.lng;
				const d = distanceKm(storeLat, storeLng, customerLat, customerLng);
				const toleranceKm = gpsCustomerCoords.accuracy != null ? Math.max(.25, Math.min(.5, gpsCustomerCoords.accuracy / 1e3 / 2)) : .25;
				const effectiveRadiusKm = DELIVERY_RADIUS_KM + toleranceKm;
				const ok = d <= effectiveRadiusKm;
				console.info("[DELIVERY DEBUG] GPS CHECK", {
					store: {
						latitude: storeLat,
						longitude: storeLng
					},
					customer: {
						latitude: customerLat,
						longitude: customerLng,
						accuracy: gpsCustomerCoords.accuracy
					},
					deliveryRadiusKm: DELIVERY_RADIUS_KM,
					toleranceKm,
					effectiveRadiusKm,
					distanceKm: d,
					available: ok
				});
				setDeliveryDistance(d);
				setAddressNotFound(false);
				setDeliveryError(null);
				setDeliveryAvailable(ok);
				return ok;
			}
			const normalized = String(addressQuery).replace(/\s*,?\s*India\s*$/i, "").trim();
			const pinMatch = normalized.match(/(\d{5,6})/);
			const pin = pinMatch ? pinMatch[0] : addr.pincode || "";
			const cityPart = addr.city || "";
			const statePart = addr.state || "";
			const localMatch = lookupLocalVillage(addr.city) || lookupLocalVillage(addr.line1) || lookupLocalVillage(addr.line2);
			if (localMatch) {
				const d = distanceKm(storeLat, storeLng, localMatch.lat, localMatch.lng);
				const ok = d <= DELIVERY_RADIUS_KM;
				setDeliveryDistance(d);
				setAddressNotFound(false);
				setDeliveryError(null);
				setDeliveryAvailable(ok);
				return ok;
			}
			const attempts = Array.from(new Set([
				normalized,
				`${cityPart || normalized}, ${pin || ""}`.replace(/,\s*$/g, "").trim(),
				`${cityPart || normalized}, ${statePart || ""}, ${pin || ""}`.replace(/,\s*$/g, "").trim(),
				`${cityPart || normalized}, ${statePart || ""}`.replace(/,\s*$/g, "").trim(),
				pin ? `${pin}, India` : ""
			].filter(Boolean)));
			let geo = null;
			for (const candidate of attempts) try {
				geo = await geocodeOnce(candidate);
				if (geo) {
					console.debug("Geocode success for attempt:", candidate);
					break;
				}
			} catch (e) {
				if (e?.name === "AbortError") throw e;
				console.warn("Geocode attempt failed for", candidate, e);
			}
			if (requestId !== checkRequestIdRef.current) return null;
			if (!geo) {
				console.warn("Unable to geocode customer address for query:", addressQuery);
				setAddressNotFound(true);
				setDeliveryAvailable(null);
				setDeliveryDistance(null);
				setDeliveryError(null);
				return null;
			}
			const lat = Number(geo.lat);
			const lon = Number(geo.lon);
			const d = distanceKm(storeLat, storeLng, lat, lon);
			const toleranceKm = .5;
			const effectiveRadiusKm = DELIVERY_RADIUS_KM + toleranceKm;
			const ok = d <= effectiveRadiusKm;
			setDeliveryDistance(d);
			setAddressNotFound(false);
			setDeliveryError(null);
			console.info("[DELIVERY DEBUG] GEOCODED ADDRESS CHECK", {
				store: {
					latitude: storeLat,
					longitude: storeLng
				},
				customer: {
					latitude: lat,
					longitude: lon
				},
				deliveryRadiusKm: DELIVERY_RADIUS_KM,
				toleranceKm,
				effectiveRadiusKm,
				distanceKm: d,
				available: ok,
				geocodeQuery: normalized
			});
			console.info("Delivery check — store:", {
				lat: storeLat,
				lng: storeLng
			}, "customer:", {
				lat,
				lon
			}, "distance_km:", d, "radius_km:", effectiveRadiusKm, "ok:", ok);
			setDeliveryAvailable(ok);
			return ok;
		} catch (err) {
			if (err?.name === "AbortError") return null;
			console.warn("Delivery check failed", err);
			setDeliveryAvailable(null);
			setAddressNotFound(false);
			setDeliveryDistance(null);
			setDeliveryError("Delivery check failed — please retry");
			return null;
		} finally {
			if (checkRequestIdRef.current === 0 || requestId === checkRequestIdRef.current) setCheckingDelivery(false);
		}
	};
	const getCurrentPositionWithRetry = async () => {
		const options = {
			enableHighAccuracy: true,
			timeout: 1e4,
			maximumAge: 0
		};
		const maxAttempts = 5;
		const backoffMs = [
			0,
			1e3,
			2e3,
			4e3,
			4e3
		];
		const tryGetPosition = async (attempt) => {
			return new Promise((resolve, reject) => {
				navigator.geolocation.getCurrentPosition((position) => {
					resolve(position);
				}, (error) => {
					if (error.code === 1) {
						reject(error);
						return;
					}
					if (!((error.code === 2 || error.code === 3) && attempt < maxAttempts)) {
						reject(error);
						return;
					}
					const delay = backoffMs[Math.min(attempt - 1, backoffMs.length - 1)] ?? 0;
					window.setTimeout(() => {
						tryGetPosition(attempt + 1).then(resolve).catch(reject);
					}, delay);
				}, options);
			});
		};
		return tryGetPosition(1);
	};
	const useCurrentLocation = async () => {
		if (typeof navigator === "undefined" || !navigator.geolocation) {
			toast.error("Geolocation not supported in this browser");
			return;
		}
		setCheckingDelivery(true);
		currentLocationCoordsRef.current = null;
		setCurrentLocationCoords(null);
		try {
			const pos = await getCurrentPositionWithRetry();
			const latitude = pos.coords.latitude;
			const longitude = pos.coords.longitude;
			const accuracy = pos.coords.accuracy ?? null;
			if (accuracy !== null && accuracy > 1e3) {
				console.warn("[LOCATION DEBUG] GPS accuracy is poor:", {
					accuracy,
					latitude,
					longitude
				});
				toast.warning("Current location accuracy is low; the detected address may be approximate.");
			}
			const nextCoords = {
				lat: latitude,
				lng: longitude,
				accuracy
			};
			currentLocationCoordsRef.current = nextCoords;
			setCurrentLocationCoords(nextCoords);
			const nearestVillage = findNearestVillage(latitude, longitude);
			const distance = distanceKm(STORE_LAT, STORE_LNG, latitude, longitude);
			const available = distance <= DELIVERY_RADIUS_KM;
			setDeliveryDistance(distance);
			setDeliveryAvailable(available);
			setDeliveryError(null);
			let body = null;
			try {
				const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=geocodejson&addressdetails=1&zoom=18&accept-language=en`);
				if (!res.ok) throw new Error("Failed to reverse geocode");
				body = await res.json();
			} catch (reverseError) {
				toast.warning("Location detected, but we couldn't resolve your address automatically. Please enter your address manually.");
				return;
			}
			(Array.isArray(body?.features) ? body.features[0] : null)?.properties?.geocoding ?? body?.features?.[0]?.properties?.geocoding;
			body?.address;
			const parsedAddress = parseReverseGeocodedAddress(body);
			if (parsedAddress) {
				if (nearestVillage) parsedAddress.city = nearestVillage.name;
				setAddr((a) => ({
					...a,
					...parsedAddress
				}));
			}
			toast.success("Location detected — please verify address details before saving or placing order");
		} catch (e) {
			const code = e?.code;
			let message = "Unable to detect your location right now. Please make sure Location Services are enabled and try again.";
			if (code === 1) message = "Location access was denied. Please allow location access for this site in your browser settings and try again.";
			else if (code === 2) message = "Your location could not be detected right now. Please make sure Location Services are enabled and try again.";
			else if (code === 3) message = "Location detection timed out. Please try again.";
			console.warn("Geolocation failed", e);
			setDeliveryAvailable(null);
			setDeliveryDistance(null);
			setDeliveryError(message);
			toast.error(message);
		} finally {
			setCheckingDelivery(false);
		}
	};
	const saveAddressNow = async () => {
		if (!user) {
			toast.error("Please sign in to save addresses");
			return;
		}
		if (!addr.full_name || !addr.phone || !addr.line1 || !addr.city || !addr.state || !addr.pincode) {
			toast.error("Please fill all address fields before saving");
			return;
		}
		const currentGps = currentLocationCoordsRef.current;
		const latitude = currentGps?.lat ?? null;
		const longitude = currentGps?.lng ?? null;
		const locationAccuracy = currentGps?.accuracy ?? null;
		try {
			const { data: newAddr, error: addrErr } = await supabase.from("addresses").insert({
				user_id: user.id,
				full_name: addr.full_name,
				phone: addr.phone,
				line1: addr.line1,
				line2: addr.line2 ?? null,
				city: addr.city,
				state: addr.state,
				pincode: addr.pincode,
				latitude,
				longitude,
				location_accuracy: locationAccuracy,
				is_default: false
			}).select().single();
			if (addrErr) throw addrErr;
			setSavedAddresses((s) => [newAddr, ...s ?? []]);
			setSelectedAddressId(newAddr.id);
			toast.success("Address saved");
		} catch (e) {
			console.warn("Failed to save address", e);
			toast.error(e?.message || "Failed to save address");
		}
	};
	(0, import_react.useEffect)(() => {
		const hasCurrentLocation = !!currentLocationCoordsRef.current;
		if (![
			addr.line1,
			addr.line2,
			addr.city,
			addr.state,
			addr.pincode
		].some((value) => String(value ?? "").trim().length > 0)) {
			setDeliveryAvailable(null);
			return;
		}
		if (hasCurrentLocation) {
			const current = currentLocationCoordsRef.current;
			if (current) {
				const distance = distanceKm(STORE_LAT, STORE_LNG, current.lat, current.lng);
				const available = distance <= DELIVERY_RADIUS_KM;
				setDeliveryDistance(distance);
				setDeliveryAvailable(available);
				setDeliveryError(null);
				return;
			}
		}
		let qParts = [];
		if (addr.line1 && addr.line1.trim().length > 0) qParts = [
			addr.line1,
			addr.line2,
			addr.city,
			addr.state,
			addr.pincode
		].filter(Boolean);
		else if (addr.city && addr.pincode) qParts = [addr.city, addr.pincode].filter(Boolean);
		if (qParts.length === 0) {
			setDeliveryAvailable(null);
			return;
		}
		const qStr = `${qParts.join(" ")}, India`;
		const id = setTimeout(() => {
			checkDeliveryAvailability(qStr);
		}, 700);
		return () => clearTimeout(id);
	}, [
		addr.line1,
		addr.line2,
		addr.city,
		addr.state,
		addr.pincode,
		currentLocationCoords
	]);
	(0, import_react.useEffect)(() => {
		if (!user) return;
		let mounted = true;
		(async () => {
			try {
				const { data } = await supabase.from("addresses").select("*").eq("user_id", user.id).order("created_at", { ascending: false });
				if (!mounted) return;
				setSavedAddresses(data ?? []);
			} catch (e) {
				console.warn("Failed to load saved addresses", e);
			}
		})();
		return () => {
			mounted = false;
		};
	}, [user]);
	(0, import_react.useEffect)(() => {
		if (!user) {
			toast.info("Please sign in or log in to place your order.");
			navigate({
				to: "/auth",
				search: { redirect: "/checkout" }
			});
		}
	}, [user, navigate]);
	const items = cart ?? [];
	const orderSummary = getCartOrderSummary(items);
	const subtotal = orderSummary.subtotal;
	const deliveryFee = orderSummary.deliveryFee;
	const total = orderSummary.total;
	const riceRule = validateRiceRule(items);
	const oilRule = validateLargeOilRule(items);
	const unavailableItems = items.map((item) => ({
		...item,
		validation: getCartItemValidationDetail(item)
	})).filter((item) => !item.validation.isAvailable);
	const isValidUuid = (value) => typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value.trim());
	const isComboCartItem = (item) => Boolean(item?.combo_id || item?.combo_snapshot);
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "py-20 text-center",
			children: "Please sign in or log in to place your order."
		})]
	});
	if (items.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "py-20 text-center",
			children: [
				"Your cart is empty. ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "text-primary underline",
					children: "Shop now"
				}),
				"."
			]
		})]
	});
	if (unavailableItems.length > 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "container mx-auto px-4 py-20 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl font-bold",
						children: "Some items in your cart are no longer available."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-muted-foreground",
						children: "Please review your cart before placing your order."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						className: "mt-6 rounded-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/cart",
							children: "Review Cart"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
	const placeOrder = async (e) => {
		e.preventDefault();
		if (!addr.full_name || !addr.phone || !addr.line1 || !addr.city || !addr.pincode) {
			toast.error("Please fill all address fields");
			return;
		}
		const qStr = `${[
			addr.line1,
			addr.line2,
			addr.city,
			addr.state,
			addr.pincode
		].filter(Boolean).join(" ")}, India`;
		setCheckingDelivery(true);
		const avail = await checkDeliveryAvailability(qStr);
		if (avail === false) {
			toast.error(`❌ Delivery is unavailable because this address is outside our ${DELIVERY_RADIUS_KM} km delivery area.`);
			setCheckingDelivery(false);
			return;
		}
		if (avail === null) {
			toast.error("⚠️ We couldn't verify this address. Please check the address, enter a nearby landmark, or use Current Location.");
			setCheckingDelivery(false);
			return;
		}
		setSubmitting(true);
		try {
			if (!riceRule.allowed) throw new Error(RICE_LIMIT_MESSAGE);
			if (!oilRule.allowed) throw new Error(LARGE_OIL_LIMIT_MESSAGE);
			const comboItems = items.filter((item) => Boolean(item.combo_id || item.combo_snapshot));
			const productItems = items.filter((item) => !item.combo_id && !item.combo_snapshot);
			const productIds = [...new Set(productItems.map((i) => i.product_id).filter((id) => isValidUuid(id)))];
			const { data: currentProducts } = productIds.length > 0 ? await supabase.from("products").select("id, stock, status, is_active, product_variants(*)").in("id", productIds) : { data: [] };
			const comboIds = [...new Set(comboItems.map((item) => item.combo_id ?? item.combo_snapshot?.id).filter((id) => isValidUuid(id)))];
			const { data: currentCombos } = comboIds.length > 0 ? await supabase.from("combos").select("id, status, date_valid_from, date_valid_to, stock, available_quantity, max_quantity, name").in("id", comboIds) : { data: [] };
			const variantIds = [...new Set(productItems.map((i) => i.variant_id).filter((id) => isValidUuid(id)))];
			let currentVariants = [];
			let variantFetchError = null;
			if (variantIds.length > 0) {
				const { data, error } = await supabase.from("product_variants").select("id, product_id, stock, is_active, max_qty, name, unit, quantity_value").in("id", variantIds);
				if (error) {
					variantFetchError = error;
					console.error("PRODUCT VARIANT FETCH ERROR", {
						code: error?.code,
						message: error?.message,
						details: error?.details,
						hint: error?.hint,
						data,
						variantIds
					});
				} else currentVariants = data ?? [];
			}
			if (variantFetchError) {
				toast.error("We couldn't verify product availability right now. Please try again.");
				setSubmitting(false);
				return;
			}
			const insufficientStock = items.find((item) => {
				if (item.combo_id || item.combo_snapshot) {
					const combo = currentCombos?.find((c) => c.id === (item.combo_id ?? item.combo_snapshot?.id));
					const comboSnapshot = item.combo_snapshot ?? {};
					const sourceCombo = {
						id: item.combo_id ?? comboSnapshot.id ?? null,
						status: combo?.status ?? comboSnapshot.status ?? "active",
						date_valid_from: combo?.date_valid_from ?? comboSnapshot.date_valid_from ?? null,
						date_valid_to: combo?.date_valid_to ?? comboSnapshot.date_valid_to ?? null,
						stock: combo?.stock ?? comboSnapshot.stock ?? null,
						available_quantity: combo?.available_quantity ?? comboSnapshot.available_quantity ?? combo?.stock ?? comboSnapshot.stock ?? null,
						name: combo?.name ?? comboSnapshot.name ?? "Combo"
					};
					const requestedQty = Number(item.quantity ?? 0);
					const comboActive = isComboStatusActive(sourceCombo.status);
					const comboValidDate = isComboCurrentlyValid(sourceCombo);
					const availableQty = Number(sourceCombo.available_quantity ?? sourceCombo.stock ?? Number.POSITIVE_INFINITY);
					if (!sourceCombo.id) {
						console.error("Checkout rejected combo item due to missing combo id:", {
							cartItemId: item.id,
							item,
							sourceCombo
						});
						return true;
					}
					if (!comboActive) {
						console.error("Checkout rejected combo item because combo is inactive:", {
							cartItemId: item.id,
							comboId: sourceCombo.id,
							comboName: sourceCombo.name,
							status: sourceCombo.status,
							available: false,
							reason: "combo_inactive"
						});
						return true;
					}
					if (!comboValidDate) {
						console.error("Checkout rejected combo item because combo date is invalid:", {
							cartItemId: item.id,
							comboId: sourceCombo.id,
							comboName: sourceCombo.name,
							start: sourceCombo.date_valid_from,
							end: sourceCombo.date_valid_to,
							available: false,
							reason: "combo_date_invalid"
						});
						return true;
					}
					if (Number.isFinite(availableQty) && requestedQty > availableQty) {
						console.error("Checkout rejected combo item because requested quantity exceeds combo quantity:", {
							cartItemId: item.id,
							comboId: sourceCombo.id,
							comboName: sourceCombo.name,
							requestedQty,
							availableQty,
							available: false,
							reason: "combo_quantity_exceeded"
						});
						return true;
					}
					return false;
				}
				const product = currentProducts?.find((p) => p.id === item.product_id);
				if (item.variant_id) {
					const variant = currentVariants?.find((v) => v.id === item.variant_id);
					const detail = getCartItemValidationDetail(item);
					if (!product) {
						console.error("Checkout rejected item because product is missing:", {
							cartItemId: item.id,
							productId: item.product_id,
							variantId: item.variant_id
						});
						return true;
					}
					if (!variant) {
						console.error("Checkout rejected item because the variant no longer exists:", {
							cartItemId: item.id,
							productId: item.product_id,
							variantId: item.variant_id,
							productName: item.products?.name ?? product?.name ?? detail.productName,
							quantity: Number(item.quantity ?? 0),
							available: false,
							reason: "variant_missing"
						});
						return true;
					}
					if (variant.product_id && String(variant.product_id) !== String(item.product_id)) {
						console.error("Checkout rejected item because the variant belongs to a different product:", {
							cartItemId: item.id,
							productId: item.product_id,
							variantId: item.variant_id,
							variantProductId: variant.product_id,
							available: false,
							reason: "variant_product_mismatch"
						});
						return true;
					}
					const variantValidation = validateVariantAvailability(product, variant, Number(item.quantity ?? 0));
					if (variantValidation.status !== "available") {
						console.error("Checkout rejected item due to variant validation:", {
							cartItemId: item.id,
							productId: item.product_id,
							variantId: item.variant_id,
							productName: item.products?.name ?? product?.name ?? detail.productName,
							variantName: item.variant_name ?? variant?.name ?? detail.variantName,
							quantity: Number(item.quantity ?? 0),
							productStock: Number(product?.stock ?? 0),
							productStatus: product?.status ?? detail.productStatus,
							variantStock: Number(variant?.stock ?? 0),
							variantIsActive: variant?.is_active ?? detail.variantIsActive,
							available: false,
							reason: variantValidation.status === "missing" ? "variant_missing" : variantValidation.reason,
							rawProduct: product,
							rawVariant: variant
						});
						return true;
					}
					return false;
				}
				const detail = getCartItemValidationDetail(item);
				const isInvalid = !product || !isProductAvailable(product) || Number(product.stock ?? 0) < Number(item.quantity ?? 0);
				if (isInvalid) console.error("Checkout rejected item due to stock validation:", {
					cartItemId: item.id,
					productId: item.product_id,
					variantId: item.variant_id ?? null,
					productName: item.products?.name ?? product?.name ?? detail.productName,
					variantName: item.variant_name ?? detail.variantName ?? null,
					quantity: Number(item.quantity ?? 0),
					productStock: Number(product?.stock ?? 0),
					productStatus: product?.status ?? detail.productStatus,
					variantStock: Number(item.variant_stock ?? 0),
					variantIsActive: item.variant?.is_active ?? detail.variantIsActive,
					available: false,
					reason: !product ? "product_missing" : Number(product.stock ?? 0) < Number(item.quantity ?? 0) ? "insufficient_quantity" : "product_inactive_or_unavailable",
					rawProduct: product
				});
				return isInvalid;
			});
			if (insufficientStock) {
				const isCombo = Boolean(insufficientStock.combo_id || insufficientStock.combo_snapshot);
				const productName = insufficientStock.products?.name || insufficientStock.name || (isCombo ? insufficientStock.combo_snapshot?.name || "Combo" : "One or more products");
				const detail = getCartItemValidationDetail(insufficientStock);
				const displayName = `${productName}${detail.variantName ? ` / ${detail.variantName}` : ""}`;
				console.error("Checkout item validation result:", {
					...detail,
					displayName,
					reason: detail.availabilityReason,
					isCombo
				});
				toast.error(`${displayName} is currently unavailable or the requested quantity exceeds available stock.`);
				setSubmitting(false);
				return;
			}
			const authUser = user;
			if (!authUser) throw new Error("Unable to fetch authenticated user.");
			const { data: authData, error: authError } = await supabase.auth.getUser();
			if (authError) throw authError;
			const supabaseUser = authData.user;
			if (!supabaseUser?.id) throw new Error("Unable to place order: no authenticated session found.");
			if (supabaseUser.id !== authUser.id) console.warn("Supabase auth user ID mismatch:", {
				supabaseUserId: supabaseUser.id,
				hookUserId: authUser.id
			});
			let addressId = selectedAddressId;
			if (!addressId) {
				const found = savedAddresses.find((s) => s.full_name === addr.full_name && s.phone === addr.phone && s.line1 === addr.line1 && (s.line2 ?? "") === (addr.line2 ?? "") && s.city === addr.city && s.state === addr.state && s.pincode === addr.pincode);
				if (found) {
					addressId = found.id;
					setSelectedAddressId(addressId);
				} else {
					const currentGps = currentLocationCoordsRef.current;
					const latitude = currentGps?.lat ?? null;
					const longitude = currentGps?.lng ?? null;
					const locationAccuracy = currentGps?.accuracy ?? null;
					const { data: newAddr, error: addrErr } = await supabase.from("addresses").insert({
						user_id: supabaseUser.id,
						full_name: addr.full_name,
						phone: addr.phone,
						line1: addr.line1,
						line2: addr.line2 ?? null,
						city: addr.city,
						state: addr.state,
						pincode: addr.pincode,
						latitude,
						longitude,
						location_accuracy: locationAccuracy,
						is_default: false
					}).select().single();
					if (addrErr) throw addrErr;
					addressId = newAddr.id;
					setSavedAddresses((s) => [newAddr, ...s]);
					setSelectedAddressId(addressId);
				}
			}
			const finalSummary = getCartOrderSummary(items);
			const deliveryStatus = getOrderCutoffStatus();
			const deliveryDate = deliveryStatus.deliveryDate.toISOString();
			const orderPayload = {
				user_id: supabaseUser.id,
				subtotal: finalSummary.subtotal,
				delivery_fee: finalSummary.deliveryFee,
				total: finalSummary.total,
				payment_method: "cod",
				payment_status: "pending",
				status: "pending",
				address_snapshot: addr,
				address_id: addressId ?? null,
				delivery_slot: deliveryStatus.isAfterCutoff ? "next_day" : "same_day",
				delivery_date: deliveryDate
			};
			console.log("Authenticated user:", supabaseUser);
			console.log("Order payload:", JSON.stringify(orderPayload, null, 2));
			const { data: order, error: oe } = await supabase.from("orders").insert(orderPayload).select().single();
			console.log("Order insert error:", JSON.stringify(oe, null, 2));
			if (oe) throw oe;
			const orderItems = [];
			const comboSnapshotsToInsert = [];
			for (const i of items) if (isComboCartItem(i)) {
				const comboId = i.combo_id ?? i.combo_snapshot?.id ?? null;
				if (!comboId) throw new Error("Combo item is missing its combo reference");
				const { data: combo } = await supabase.from("combos").select("*").eq("id", comboId).maybeSingle();
				if (!combo) throw new Error("Combo is no longer available");
				if (combo.status !== "active") throw new Error("Combo is no longer available");
				if (combo.stock != null && Number(combo.stock) < Number(i.quantity)) throw new Error("Combo is sold out or insufficient stock");
				const price = Number(i.combo_snapshot?.offer_price ?? i.combo_snapshot?.price ?? combo.offer_price ?? combo.price ?? 0);
				orderItems.push({
					order_id: order.id,
					product_id: null,
					variant_id: null,
					name: i.combo_snapshot?.name ?? combo.name ?? "Combo",
					variant_name: null,
					image_url: i.combo_snapshot?.image_url ?? combo.image_url,
					unit: "combo",
					price,
					quantity: i.quantity,
					subtotal: Number(price) * Number(i.quantity)
				});
				comboSnapshotsToInsert.push({
					order_id: order.id,
					combo_id: comboId,
					snapshot: i.combo_snapshot ?? combo
				});
			} else {
				const normalizedProductId = isValidUuid(i.product_id) ? i.product_id : null;
				const normalizedVariantId = isValidUuid(i.variant_id) ? i.variant_id : null;
				const linePrice = Number(i.variant_price ?? i.products?.price ?? 0);
				orderItems.push({
					order_id: order.id,
					product_id: normalizedProductId,
					variant_id: normalizedVariantId,
					name: i.products?.name ?? "",
					variant_name: i.variant_name ?? null,
					image_url: i.variant_image_url ?? i.products?.image_url,
					unit: i.variant_unit ?? i.products?.unit,
					price: linePrice,
					quantity: i.quantity,
					subtotal: linePrice * i.quantity
				});
			}
			const insertOp = supabase.from("order_items").insert(orderItems);
			let ie = null;
			try {
				const res = await insertOp.select("order_id,product_id,variant_id,name,variant_name,image_url,unit,price,quantity,subtotal");
				res.data;
				ie = res.error;
			} catch (err) {
				ie = err;
			}
			if (ie) {
				console.error("ORDER_ITEMS INSERT ERROR", {
					code: ie?.code,
					message: ie?.message,
					details: ie?.details,
					hint: ie?.hint
				});
				throw ie;
			}
			if (comboSnapshotsToInsert.length > 0) {
				const { error: csErr } = await supabase.from("combo_order_snapshots").insert(comboSnapshotsToInsert);
				if (csErr) console.warn("Failed to insert combo snapshots:", csErr);
			}
			await supabase.from("cart_items").delete().eq("user_id", user.id);
			try {
				const orderNotificationPayload = {
					orderId: String(order.id),
					customerName: addr.full_name,
					customerPhone: addr.phone,
					customerEmail: user.email || "",
					deliveryAddress: [
						addr.line1,
						addr.line2,
						addr.city,
						addr.state,
						addr.pincode
					].filter(Boolean).join(", "),
					deliveryDate,
					orderItems: items.map((item) => {
						const isComboItem = isComboCartItem(item);
						const unitPrice = Number(item.variant_price ?? item.products?.price ?? item.combo_snapshot?.offer_price ?? item.combo_snapshot?.price ?? 0);
						const sizeLabel = isComboItem ? [item.combo_snapshot?.name ?? "Combo"].filter(Boolean).join(" ").trim() : [item.variant_name, item.variant_unit ?? item.products?.unit ?? item.products?.weight].filter(Boolean).join(" ").trim();
						return {
							name: isComboItem ? item.combo_snapshot?.name ?? "Combo" : item.products?.name || "Product",
							size: sizeLabel || void 0,
							quantity: item.quantity,
							price: unitPrice,
							subtotal: Number(unitPrice * item.quantity)
						};
					}),
					quantity: items.reduce((sum, item) => sum + Number(item.quantity || 0), 0),
					totalAmount: total,
					paymentMethod: "Cash on Delivery",
					orderTime: (/* @__PURE__ */ new Date()).toISOString()
				};
				try {
					const { notifyOrder } = await import("./notifyOrder.functions-DVO9_LIi.mjs");
					const res = await notifyOrder({ data: orderNotificationPayload });
					if (!res || res.success === false) console.error("Order notification failed after order creation:", res);
					else console.log("Order notification sent successfully:", res);
				} catch (notificationError) {
					console.error("Order notification call failed after order creation:", notificationError);
				}
			} catch (notificationError) {
				console.error("Order notification call failed after order creation:", notificationError);
			}
			toast.success("Order placed successfully!");
			navigate({ to: "/orders" });
		} catch (err) {
			toast.error(err.message ?? "Failed to place order");
		} finally {
			setSubmitting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "container mx-auto px-4 py-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mb-6 text-2xl font-bold md:text-3xl",
					children: "Checkout"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: placeOrder,
					className: "grid gap-6 lg:grid-cols-[1fr_360px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [
							savedAddresses.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "rounded-xl border bg-card p-4 shadow-card",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mb-3 font-bold",
									children: "Saved addresses"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid gap-3",
									children: savedAddresses.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `flex items-start justify-between gap-3 rounded-lg border p-3 ${selectedAddressId === a.id ? "border-primary bg-primary/5" : "hover:bg-secondary"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "font-medium",
											children: [
												a.full_name,
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-muted-foreground",
													children: ["• ", a.phone]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-sm text-muted-foreground",
											children: [
												stripAdminSuffix(a.line1),
												a.line2 ? ", " + stripAdminSuffix(a.line2) : "",
												", ",
												stripAdminSuffix(a.city),
												a.state ? `, ${stripAdminSuffix(a.state)}` : "",
												" — ",
												a.pincode
											]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col items-end gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "text-sm text-primary underline",
												onClick: () => {
													if (a.latitude != null && a.longitude != null && String(a.latitude).trim() !== "" && String(a.longitude).trim() !== "") {
														if (restoreSavedAddressLocation(a)) {
															setAddr({
																full_name: a.full_name,
																phone: a.phone,
																line1: a.line1,
																line2: stripAdminSuffix(a.line2 ?? ""),
																city: stripAdminSuffix(a.city),
																state: stripAdminSuffix(a.state ?? ""),
																pincode: a.pincode
															});
															setSelectedAddressId(a.id);
															return;
														}
													}
													clearCurrentLocation();
													setAddr({
														full_name: a.full_name,
														phone: a.phone,
														line1: a.line1,
														line2: stripAdminSuffix(a.line2 ?? ""),
														city: stripAdminSuffix(a.city),
														state: stripAdminSuffix(a.state ?? ""),
														pincode: a.pincode
													});
													setSelectedAddressId(a.id);
													const q = [
														a.line1,
														a.line2,
														a.city,
														a.state,
														a.pincode
													].filter(Boolean).join(" ");
													checkDeliveryAvailability(q + ", India");
												},
												children: "Use"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "text-sm text-destructive",
												onClick: async () => {
													try {
														const { error } = await supabase.from("addresses").delete().eq("id", a.id).eq("user_id", user.id);
														if (error) throw error;
														setSavedAddresses((s) => s.filter((x) => x.id !== a.id));
														if (selectedAddressId === a.id) {
															setSelectedAddressId(null);
															setAddr({
																full_name: "",
																phone: "",
																line1: "",
																line2: "",
																city: "",
																state: "",
																pincode: ""
															});
														}
														toast.success("Address removed");
													} catch (e) {
														toast.error(e.message || "Failed to remove address");
													}
												},
												children: "Remove"
											})]
										})]
									}, a.id))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "rounded-xl border bg-card p-5 shadow-card",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-4 flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "flex items-center gap-2 font-bold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 text-primary" }), " Delivery Address"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: useCurrentLocation,
											className: "text-sm text-primary underline",
											disabled: checkingDelivery,
											children: checkingDelivery ? "Detecting…" : "Use my current location"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: saveAddressNow,
											className: "ml-2 rounded-full border px-3 py-1 text-sm",
											disabled: checkingDelivery,
											children: "Save address"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-3 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Full Name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											required: true,
											value: addr.full_name,
											onChange: (e) => setAddr({
												...addr,
												full_name: e.target.value
											})
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Phone" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											required: true,
											type: "tel",
											value: addr.phone,
											onChange: (e) => setAddr({
												...addr,
												phone: e.target.value
											})
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "sm:col-span-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Address Line 1" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												placeholder: "House No., Street, Landmark",
												required: true,
												value: addr.line1,
												onChange: (e) => {
													const v = e.target.value;
													const { line1, line2 } = sanitizeLine1(v);
													clearCurrentLocation();
													setAddr((a) => ({
														...a,
														line1,
														line2: line2 || a.line2
													}));
												}
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "sm:col-span-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Address Line 2 (optional)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												value: addr.line2,
												onChange: (e) => {
													clearCurrentLocation();
													setAddr({
														...addr,
														line2: e.target.value
													});
												}
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "City" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											required: true,
											value: addr.city,
											onChange: (e) => {
												clearCurrentLocation();
												setAddr({
													...addr,
													city: e.target.value
												});
											}
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "State" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											required: true,
											value: addr.state,
											onChange: (e) => {
												clearCurrentLocation();
												setAddr({
													...addr,
													state: e.target.value
												});
											}
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Pincode" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											required: true,
											value: addr.pincode,
											onChange: (e) => {
												clearCurrentLocation();
												setAddr({
													...addr,
													pincode: e.target.value
												});
											}
										})] }),
										addressNotFound && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "sm:col-span-2 text-sm text-warning",
											children: "⚠️ We couldn't verify this address. Please check the address, enter a nearby landmark, or use Current Location."
										}),
										!addressNotFound && deliveryAvailable === false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "sm:col-span-2 text-sm text-destructive",
											children: [
												"❌ Delivery is unavailable because this address is outside our ",
												DELIVERY_RADIUS_KM,
												" km delivery area."
											]
										}),
										!addressNotFound && deliveryAvailable === true && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "sm:col-span-2 text-sm text-success",
											children: ["✅ Delivery available", deliveryDistance ? ` (${deliveryDistance.toFixed(2)} km from store)` : ""]
										}),
										!addressNotFound && deliveryAvailable === null && checkingDelivery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "sm:col-span-2 text-sm text-muted-foreground",
											children: "Checking delivery availability…"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "rounded-xl border bg-card p-5 shadow-card",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mb-2 font-bold",
									children: "Delivery"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-primary/20 bg-primary/5 p-3 text-sm text-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-medium",
										children: "Same-day delivery"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1 text-muted-foreground",
										children: "We will deliver your order within the same day."
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "rounded-xl border bg-card p-5 shadow-card",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "mb-4 flex items-center gap-2 font-bold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "h-4 w-4 text-primary" }), " Payment Method"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 rounded-lg border border-primary bg-primary/5 p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "h-5 w-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-semibold",
										children: "Cash on Delivery"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-muted-foreground",
										children: "Pay in cash when your order arrives."
									})] })]
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
						className: "lg:sticky lg:top-24 lg:self-start",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border bg-card p-5 shadow-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mb-4 text-lg font-bold",
									children: "Order Summary"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-3 max-h-56 space-y-2 overflow-auto text-sm",
									children: items.map((i) => {
										const displayName = Boolean(i.combo_id || i.combo_snapshot) ? i.combo_snapshot?.name ?? "Combo" : i.products?.name ?? "Product";
										const linePrice = Number(i.variant_price ?? i.products?.price ?? i.combo_snapshot?.offer_price ?? i.combo_snapshot?.price ?? 0);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "line-clamp-1",
												children: [
													displayName,
													" ",
													i.variant_name ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-muted-foreground",
														children: ["— ", i.variant_name]
													}) : null,
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-muted-foreground",
														children: ["× ", i.quantity]
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: formatINR(linePrice * i.quantity)
											})]
										}, i.id);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2 border-t pt-3 text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: "Subtotal"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatINR(subtotal) })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: "Delivery"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: deliveryFee === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-success",
												children: "FREE"
											}) : formatINR(deliveryFee) })]
										}),
										orderSummary.hasCombo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "rounded-md bg-emerald-50 px-2 py-2 text-xs font-medium text-emerald-800",
											children: "నేటి కాంబోతో ఉచిత డెలివరీ"
										}),
										!orderSummary.hasCombo && subtotal > 0 && subtotal < 499 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-md bg-accent/10 px-2 py-2 text-xs text-accent-foreground/80",
											children: [
												"Add ",
												formatINR(499 - subtotal),
												" more for free delivery"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2 flex justify-between border-t pt-2 text-lg font-bold",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatINR(total) })]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "submit",
									size: "lg",
									disabled: submitting || deliveryAvailable === false || checkingDelivery,
									className: "mt-4 w-full rounded-full",
									children: [submitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : null, " Place Order (COD)"]
								})
							]
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { Checkout as component };
