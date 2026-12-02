export const PIN_FORMAT_ERROR = "Please enter a valid 6-digit PIN code.";
export const PIN_NOT_FOUND_ERROR =
  "This PIN code could not be verified. Please check the PIN code.";
export const PIN_LOCALITY_MISMATCH_ERROR =
  "The PIN code does not match the selected village.";
export const PIN_API_UNAVAILABLE_ERROR =
  "Unable to verify the PIN code right now. Please try again.";

export function normalizePin(value: unknown): string {
  return String(value ?? "").trim();
}

export function isValidPinFormat(value: unknown): boolean {
  return /^[0-9]{6}$/.test(normalizePin(value));
}

function normalizeText(value: unknown): string {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export const PIN_VILLAGE_MAPPING: Record<string, string[]> = {
  "534449": [
    "uppalapadu",
    "gopalnagar colony",
    "gopalnagar",
    "kamavarapukota",
    "adamilli",
  ],
};

export function normalizeVillageName(value: unknown): string {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .replace(
      /\b(colony|nagar|street|road|main|near|post office|mandal|village|hamlet|ward|panchayat)\b/g,
      " ",
    )
    .replace(/\s+/g, " ")
    .trim();
}

export function pinMatchesVillage(pin: unknown, village: unknown): boolean {
  const normalizedPin = normalizePin(pin);
  const normalizedVillage = normalizeVillageName(village);
  if (!normalizedVillage) return false;
  return (PIN_VILLAGE_MAPPING[normalizedPin] ?? []).some((mappedVillage) => {
    const normalizedMapped = normalizeVillageName(mappedVillage);
    return (
      normalizedVillage === normalizedMapped ||
      normalizedVillage.includes(normalizedMapped) ||
      normalizedMapped.includes(normalizedVillage)
    );
  });
}

export type PostalVerification =
  | { status: "valid" }
  | { status: "not-found" }
  | { status: "unavailable" }
  | { status: "mismatch" };

type PostalOffice = {
  Name?: string;
  Block?: string;
  District?: string;
  Region?: string;
  State?: string;
};

export async function verifyIndianPin(
  pin: unknown,
  city: unknown,
  state: unknown,
): Promise<PostalVerification> {
  const normalized = normalizePin(pin);
  if (!isValidPinFormat(normalized)) return { status: "not-found" };
  try {
    const response = await fetch(
      `https://api.postalpincode.in/pincode/${normalized}`,
      { headers: { Accept: "application/json" } },
    );
    if (!response.ok) return { status: "unavailable" };
    const body = await response.json();
    const result = Array.isArray(body) ? body[0] : null;
    if (
      !result ||
      result.Status !== "Success" ||
      !Array.isArray(result.PostOffice) ||
      result.PostOffice.length === 0
    ) {
      return { status: "not-found" };
    }

    const postOffices = result.PostOffice as PostalOffice[];
    const locality = normalizeText(city);
    const enteredStateRaw = normalizeText(state);
    const enteredState =
      enteredStateRaw === "ap" || enteredStateRaw === "a p"
        ? "andhra pradesh"
        : enteredStateRaw;
    const stateMatches =
      !enteredState ||
      postOffices.some((office) => {
        const postalState = normalizeText(office.State);
        return (
          postalState.includes(enteredState) ||
          enteredState.includes(postalState)
        );
      });
    if (!stateMatches) return { status: "mismatch" };

    if (locality) {
      const knownVillageMatch = pinMatchesVillage(normalized, city);
      const localityMatches =
        knownVillageMatch ||
        postOffices.some((office) =>
          [office.Name, office.Block, office.District, office.Region]
            .map(normalizeText)
            .filter(Boolean)
            .some(
              (field) => field.includes(locality) || locality.includes(field),
            ),
        );
      if (!localityMatches) return { status: "mismatch" };
    }
    return { status: "valid" };
  } catch {
    return { status: "unavailable" };
  }
}
