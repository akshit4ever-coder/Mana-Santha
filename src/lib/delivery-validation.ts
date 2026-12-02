import { DELIVERY_RADIUS_KM, STORE_LAT, STORE_LNG } from "./config";
import {
  isValidPinFormat,
  normalizePin,
  pinMatchesVillage,
  verifyIndianPin,
} from "./pin-validation";

export type DeliveryValidationReason =
  "OK" | "OUTSIDE_RADIUS" | "PIN_VILLAGE_MISMATCH" | "NO_COORDINATES";

export type DeliveryValidationResult = {
  deliverable: boolean;
  reason: DeliveryValidationReason;
  distanceKm: number | null;
  message: string;
};

const cache = new Map<string, DeliveryValidationResult>();

export function invalidateAddressDeliveryCache(addressId: string) {
  cache.delete(addressId);
}

const haversineKm = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
) => {
  const rad = (value: number) => (value * Math.PI) / 180;
  const dLat = rad(lat2 - lat1);
  const dLon = rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(rad(lat1)) *
      Math.cos(rad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

export async function validateDeliveryAddress(address: {
  id?: string | null;
  line1?: string | null;
  line2?: string | null;
  city?: string | null;
  state?: string | null;
  pincode?: unknown;
  latitude?: unknown;
  longitude?: unknown;
}): Promise<DeliveryValidationResult> {
  const cacheKey = address.id ? String(address.id) : null;
  if (cacheKey) {
    const cached = cache.get(cacheKey);
    if (cached) return cached;
  }

  const pin = normalizePin(address.pincode);
  if (!isValidPinFormat(pin)) {
    return {
      deliverable: false,
      reason: "PIN_VILLAGE_MISMATCH",
      distanceKm: null,
      message: "Please enter a valid 6-digit PIN code.",
    };
  }

  const postal = await verifyIndianPin(pin, address.city, address.state);
  if (postal.status === "not-found") {
    return {
      deliverable: false,
      reason: "PIN_VILLAGE_MISMATCH",
      distanceKm: null,
      message:
        "This PIN code could not be verified. Please check the PIN code.",
    };
  }
  if (postal.status === "mismatch") {
    return {
      deliverable: false,
      reason: "PIN_VILLAGE_MISMATCH",
      distanceKm: null,
      message: "The PIN code does not match the selected village.",
    };
  }

  const latitude = Number(address.latitude);
  const longitude = Number(address.longitude);
  const hasCoordinates =
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude !== 0 &&
    longitude !== 0;
  if (!hasCoordinates) {
    const result: DeliveryValidationResult = {
      deliverable: false,
      reason: "NO_COORDINATES",
      distanceKm: null,
      message: "Please select or save an exact map pin for this address.",
    };
    if (cacheKey) cache.set(cacheKey, result);
    return result;
  }

  if (!pinMatchesVillage(pin, address.city)) {
    const result: DeliveryValidationResult = {
      deliverable: false,
      reason: "PIN_VILLAGE_MISMATCH",
      distanceKm: null,
      message: "The PIN code does not match the selected village.",
    };
    if (cacheKey) cache.set(cacheKey, result);
    return result;
  }

  const distanceKm = haversineKm(STORE_LAT, STORE_LNG, latitude, longitude);
  const deliverable = distanceKm <= DELIVERY_RADIUS_KM;
  const result: DeliveryValidationResult = {
    deliverable,
    reason: deliverable ? "OK" : "OUTSIDE_RADIUS",
    distanceKm,
    message: deliverable
      ? `Delivery available (${distanceKm.toFixed(2)} km from store)`
      : `Sorry, this address is outside our ${DELIVERY_RADIUS_KM} km delivery area.`,
  };
  if (cacheKey) cache.set(cacheKey, result);
  return result;
}
