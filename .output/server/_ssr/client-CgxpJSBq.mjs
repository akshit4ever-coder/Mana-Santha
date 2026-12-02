import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/client-CgxpJSBq.js
var MISSING_SUPABASE_MESSAGE = "Supabase is not connected yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in Lovable Cloud or your local .env file.";
var REMEMBER_ME_STORAGE_KEY = "mana_santha_remember_me";
function isNewSupabaseApiKey(value) {
	return value.startsWith("sb_publishable_") || value.startsWith("sb_secret_");
}
function createSupabaseFetch(supabaseKey) {
	return (input, init) => {
		const headers = new Headers(typeof Request !== "undefined" && input instanceof Request ? input.headers : void 0);
		if (init?.headers) new Headers(init.headers).forEach((value, key) => headers.set(key, value));
		if (isNewSupabaseApiKey(supabaseKey) && headers.get("Authorization") === `Bearer ${supabaseKey}`) headers.delete("Authorization");
		headers.set("apikey", supabaseKey);
		return fetch(input, {
			...init,
			headers
		});
	};
}
function getSupabaseConfig() {
	return {
		url: "https://jbdfcqycvmekkuaedtug.supabase.co",
		key: "sb_publishable_4JlM59DH9ljI0yJiayfjDQ_Z2KRFhWl"
	};
}
function getRememberMePreference() {
	if (typeof window === "undefined") return true;
	const saved = window.localStorage.getItem(REMEMBER_ME_STORAGE_KEY);
	return saved === null ? true : saved === "true";
}
function setRememberMePreference(rememberMe) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(REMEMBER_ME_STORAGE_KEY, String(rememberMe));
}
function clearSupabaseAuthStorage() {
	if (typeof window === "undefined") return;
	const storageTargets = [window.localStorage, window.sessionStorage];
	for (const storage of storageTargets) {
		const keysToRemove = [];
		for (let i = 0; i < storage.length; i += 1) {
			const key = storage.key(i);
			if (key && (key.startsWith("sb-") || key.includes("supabase") || key.includes("auth-token"))) keysToRemove.push(key);
		}
		keysToRemove.forEach((key) => storage.removeItem(key));
	}
}
function createFallbackError() {
	return /* @__PURE__ */ new Error(MISSING_SUPABASE_MESSAGE);
}
function createFallbackQueryBuilder() {
	const fail = async () => ({
		data: null,
		error: createFallbackError()
	});
	const chain = {
		select: fail,
		insert: fail,
		update: fail,
		upsert: fail,
		delete: fail,
		eq: () => chain,
		order: () => chain,
		match: () => chain,
		limit: () => chain,
		maybeSingle: fail,
		single: fail
	};
	return chain;
}
function createFallbackClient() {
	const auth = {
		async getSession() {
			return {
				data: { session: null },
				error: null
			};
		},
		onAuthStateChange() {
			return { data: { subscription: { unsubscribe() {} } } };
		},
		async signInWithPassword() {
			return {
				data: {
					user: null,
					session: null
				},
				error: createFallbackError()
			};
		},
		async signUp() {
			return {
				data: {
					user: null,
					session: null
				},
				error: createFallbackError()
			};
		},
		async signInWithOtp() {
			return {
				data: {},
				error: createFallbackError()
			};
		},
		async verifyOtp() {
			return {
				data: {
					user: null,
					session: null
				},
				error: createFallbackError()
			};
		},
		async signOut() {
			clearSupabaseAuthStorage();
			return { error: null };
		}
	};
	const storage = { from() {
		return { getPublicUrl: () => ({
			data: { publicUrl: "" },
			error: null
		}) };
	} };
	const from = () => createFallbackQueryBuilder();
	return {
		auth,
		storage,
		from
	};
}
function createSupabaseClient(rememberMe = getRememberMePreference()) {
	const { url, key } = getSupabaseConfig();
	if (!url || !key) {
		console.warn(`[Supabase] ${MISSING_SUPABASE_MESSAGE}`);
		return createFallbackClient();
	}
	console.log("🚀 Supabase Client Initialized with URL:", url, "rememberMe=", rememberMe);
	return createClient(url, key, {
		global: { fetch: createSupabaseFetch(key) },
		auth: {
			storage: typeof window !== "undefined" ? rememberMe ? window.localStorage : window.sessionStorage : void 0,
			persistSession: true,
			autoRefreshToken: true
		}
	});
}
var _supabase;
function resetSupabaseClient(rememberMe = getRememberMePreference()) {
	setRememberMePreference(rememberMe);
	_supabase = createSupabaseClient(rememberMe);
	return _supabase;
}
var supabase = new Proxy({}, { get(_, prop, receiver) {
	if (!_supabase) _supabase = createSupabaseClient();
	return Reflect.get(_supabase, prop, receiver);
} });
//#endregion
export { supabase as a, setRememberMePreference as i, getRememberMePreference as n, resetSupabaseClient as r, clearSupabaseAuthStorage as t };
